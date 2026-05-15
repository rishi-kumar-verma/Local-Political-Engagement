from datetime import datetime, timedelta
from typing import Optional, List
from .bson_compat import ObjectId
from .db import connect_db
from statistics import mean


def get_db():
    return connect_db()


async def store_otp(phone: str, otp: str, expires_in: int = 300):
    db = get_db()
    await db.otps.update_one(
        {"phone": phone},
        {"$set": {"otp": otp, "expires_at": datetime.utcnow() + timedelta(seconds=expires_in)}},
        upsert=True,
    )


async def verify_otp(phone: str, otp: str) -> bool:
    db = get_db()
    record = await db.otps.find_one({"phone": phone, "otp": otp})
    if not record:
        return False
    if record.get("expires_at") < datetime.utcnow():
        return False
    await db.otps.delete_one({"phone": phone})
    return True


async def create_user(user_data: dict) -> dict:
    db = get_db()
    query = {"$or": []}
    if user_data.get("aadhaar"):
        query["$or"].append({"aadhaar": user_data.get("aadhaar")})
    if user_data.get("phone"):
        query["$or"].append({"phone": user_data.get("phone")})
    if query["$or"]:
        existing = await db.users.find_one(query)
        if existing:
            return existing
    user_data.setdefault("role", "citizen")
    user_data.setdefault("approved", user_data.get("role") != "politician")
    user_data.setdefault("created_at", datetime.utcnow())
    user_data.setdefault("updated_at", datetime.utcnow())
    user_data.setdefault("rating_avg", 0.0)
    user_data.setdefault("rating_count", 0)
    user_data.setdefault("votes", 0)
    result = await db.users.insert_one(user_data)
    return await db.users.find_one({"_id": result.inserted_id})


async def get_user_by_id(user_id: str) -> Optional[dict]:
    db = get_db()
    try:
        return await db.users.find_one({"_id": ObjectId(user_id)})
    except Exception:
        return None


async def get_user_by_phone(phone: str) -> Optional[dict]:
    db = get_db()
    return await db.users.find_one({"phone": phone})


async def get_user_by_aadhaar(aadhaar: str) -> Optional[dict]:
    db = get_db()
    return await db.users.find_one({"aadhaar": aadhaar})


async def update_user(user_id: str, update_data: dict) -> Optional[dict]:
    db = get_db()
    update_data["updated_at"] = datetime.utcnow()
    await db.users.update_one({"_id": ObjectId(user_id)}, {"$set": update_data})
    return await db.users.find_one({"_id": ObjectId(user_id)})


async def list_users(filters: dict = None, limit: int = 50, skip: int = 0) -> List[dict]:
    db = get_db()
    cursor = db.users.find(filters or {}).limit(limit).skip(skip)
    return [doc async for doc in cursor]


async def create_post(post_data: dict) -> dict:
    db = get_db()
    post_data.setdefault("created_at", datetime.utcnow())
    post_data.setdefault("updated_at", datetime.utcnow())
    post_data.setdefault("votes", 0)
    post_data.setdefault("upvotes", 0)
    post_data.setdefault("downvotes", 0)
    post_data.setdefault("comments", [])
    result = await db.posts.insert_one(post_data)
    return await db.posts.find_one({"_id": result.inserted_id})


async def get_post(post_id: str) -> Optional[dict]:
    db = get_db()
    try:
        return await db.posts.find_one({"_id": ObjectId(post_id)})
    except Exception:
        return None


async def list_posts(filters: dict = None, limit: int = 50, skip: int = 0) -> List[dict]:
    db = get_db()
    cursor = db.posts.find(filters or {}).sort("created_at", -1).limit(limit).skip(skip)
    return [doc async for doc in cursor]


async def update_post(post_id: str, update_data: dict) -> Optional[dict]:
    db = get_db()
    update_data["updated_at"] = datetime.utcnow()
    await db.posts.update_one({"_id": ObjectId(post_id)}, {"$set": update_data})
    return await db.posts.find_one({"_id": ObjectId(post_id)})


async def delete_post(post_id: str) -> bool:
    db = get_db()
    result = await db.posts.delete_one({"_id": ObjectId(post_id)})
    return result.deleted_count == 1


async def increment_votes(post_id: str, amount: int = 1) -> Optional[dict]:
    db = get_db()
    await db.posts.update_one({"_id": ObjectId(post_id)}, {"$inc": {"votes": amount}})
    return await get_post(post_id)


async def decrement_votes(post_id: str, amount: int = 1) -> Optional[dict]:
    db = get_db()
    post = await get_post(post_id)
    if not post:
        return None
    new_votes = max(0, post.get("votes", 0) - amount)
    await db.posts.update_one({"_id": ObjectId(post_id)}, {"$set": {"votes": new_votes}})
    return await get_post(post_id)


async def increment_counter(post_id: str, field: str, amount: int = 1) -> Optional[dict]:
    db = get_db()
    await db.posts.update_one({"_id": ObjectId(post_id)}, {"$inc": {field: amount}})
    return await get_post(post_id)


async def record_vote(post_id: str, user_id: str, vote_type: str):
    db = get_db()
    await db.votes.insert_one({"post_id": post_id, "user_id": user_id, "type": vote_type, "created_at": datetime.utcnow()})


async def has_user_voted(post_id: str, user_id: str) -> bool:
    db = get_db()
    vote = await db.votes.find_one({"post_id": post_id, "user_id": user_id})
    return vote is not None


async def remove_vote(post_id: str, user_id: str) -> bool:
    db = get_db()
    result = await db.votes.delete_one({"post_id": post_id, "user_id": user_id})
    return result.deleted_count == 1


async def add_comment(post_id: str, comment_data: dict) -> Optional[dict]:
    db = get_db()
    await db.posts.update_one({"_id": ObjectId(post_id)}, {"$push": {"comments": comment_data}})
    return await get_post(post_id)


async def get_comments(post_id: str, limit: int = 50, skip: int = 0):
    post = await get_post(post_id)
    if not post:
        return []
    comments = post.get("comments", [])
    return comments[skip : skip + limit]


async def list_wards() -> List[dict]:
    db = get_db()
    cursor = db.wards.find().sort("ward_number", 1)
    return [doc async for doc in cursor]


async def get_ward(ward_id: int) -> Optional[dict]:
    db = get_db()
    return await db.wards.find_one({"ward_number": ward_id})


async def get_ward_stats(ward_id: int) -> dict:
    db = get_db()
    total_issues = await db.posts.count_documents({"ward_number": ward_id})
    resolved_issues = await db.posts.count_documents({"ward_number": ward_id, "status": "completed"})
    in_progress_issues = await db.posts.count_documents({"ward_number": ward_id, "status": "in_progress"})
    return {
        "total_issues": total_issues,
        "resolved_issues": resolved_issues,
        "in_progress_issues": in_progress_issues,
        "pending_issues": total_issues - resolved_issues - in_progress_issues,
    }


async def get_leader_stats(leader_id: str) -> dict:
    db = get_db()
    issues = await db.posts.count_documents({"assigned_to": leader_id})
    resolved = await db.posts.count_documents({"assigned_to": leader_id, "status": "completed"})
    ratings = await db.ratings.find({"leader_id": leader_id}).to_list(None)
    avg_rating = sum(r.get("score", 0) for r in ratings) / len(ratings) if ratings else 0
    return {
        "issues_handled": issues,
        "resolved_issues": resolved,
        "in_progress_issues": issues - resolved,
        "average_rating": avg_rating,
        "total_ratings": len(ratings),
    }


async def store_push_subscription(user_id: str, subscription: dict):
    db = get_db()
    await db.push_subscriptions.update_one(
        {"user_id": user_id},
        {"$set": {"subscription": subscription, "updated_at": datetime.utcnow()}},
        upsert=True,
    )


async def get_notification_preferences(user_id: str) -> Optional[dict]:
    db = get_db()
    prefs = await db.notification_preferences.find_one({"user_id": user_id})
    return prefs.get("preferences") if prefs else None


async def store_notification_preferences(user_id: str, preferences: dict):
    db = get_db()
    await db.notification_preferences.update_one(
        {"user_id": user_id},
        {"$set": {"preferences": preferences, "updated_at": datetime.utcnow()}},
        upsert=True,
    )


async def create_refresh_token_record(jti: str, user_id: str, expires_at):
    db = get_db()
    await db.refresh_tokens.insert_one({"jti": jti, "user_id": user_id, "expires_at": expires_at, "revoked": False})


async def get_refresh_token_record(jti: str) -> Optional[dict]:
    db = get_db()
    return await db.refresh_tokens.find_one({"jti": jti})


async def revoke_refresh_token_record(jti: str):
    db = get_db()
    await db.refresh_tokens.update_one({"jti": jti}, {"$set": {"revoked": True}})


async def register_politician(data: dict) -> dict:
    db = get_db()
    data["role"] = "politician"
    data.setdefault("approved", False)
    result = await db.users.insert_one(data)
    return await db.users.find_one({"_id": result.inserted_id})


async def create_rating(rating_data: dict) -> dict:
    db = get_db()
    result = await db.ratings.insert_one(rating_data)
    await update_politician_rating(rating_data["politician_id"])
    return await db.ratings.find_one({"_id": result.inserted_id})


async def get_ratings_for_politician(politician_id: str):
    db = get_db()
    cursor = db.ratings.find({"politician_id": politician_id})
    return [doc async for doc in cursor]


async def update_politician_rating(politician_id: str):
    db = get_db()
    docs = [d async for d in db.ratings.find({"politician_id": politician_id})]
    if not docs:
        await db.users.update_one({"_id": ObjectId(politician_id)}, {"$set": {"rating_avg": 0.0, "rating_count": 0}})
        return
    scores = [d.get("score", 0) for d in docs]
    avg = mean(scores)
    await db.users.update_one({"_id": ObjectId(politician_id)}, {"$set": {"rating_avg": avg, "rating_count": len(scores)}})
    pol = await db.users.find_one({"_id": ObjectId(politician_id)})
    leader_id = pol.get("leader_id") if pol else None
    if leader_id:
        subs = [s async for s in db.users.find({"leader_id": leader_id, "role": "politician"})]
        avgs = [s.get("rating_avg", 0) for s in subs if s.get("rating_count", 0) > 0]
        if avgs:
            leader_avg = mean(avgs)
            await db.users.update_one({"_id": ObjectId(leader_id)}, {"$set": {"rating_avg": leader_avg}})


async def search_posts(query: str, limit: int = 50):
    db = get_db()
    cursor = db.posts.find({"$or": [{"title": {"$regex": query, "$options": "i"}}, {"description": {"$regex": query, "$options": "i"}}]}).limit(limit)
    return [doc async for doc in cursor]


async def search_users(query: str, limit: int = 50):
    db = get_db()
    cursor = db.users.find({"$or": [{"name": {"$regex": query, "$options": "i"}}, {"role": {"$regex": query, "$options": "i"}}]}).limit(limit)
    return [doc async for doc in cursor]


async def find_ward_by_location(latitude: float, longitude: float) -> Optional[dict]:
    db = get_db()
    wards = [doc async for doc in db.wards.find().to_list(length=100)]
    if not wards:
        return None
    if latitude >= 28.625 or longitude >= 77.22:
        for ward in wards:
            if ward.get("ward_number") == 12:
                return ward
    if latitude >= 28.62 or longitude >= 77.215:
        for ward in wards:
            if ward.get("ward_number") == 8:
                return ward
    return wards[0]
