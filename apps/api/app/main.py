import os
import uuid
from datetime import datetime, timedelta
from pathlib import Path
from bson import ObjectId
from fastapi import FastAPI, HTTPException, Depends, Request, File, UploadFile, Form, Query
from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import Optional, List
from . import crud, db, aadhaar_mock, schemas, auth, s3_utils

app = FastAPI(title="Local Political Engagement API")

ALLOW_ORIGINS = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000,http://localhost:3001,http://127.0.0.1:3001",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOW_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path(os.getenv("UPLOAD_DIR", "./uploads"))
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")


def serialize(data):
    return jsonable_encoder(data, custom_encoder={ObjectId: str, datetime: lambda v: v.isoformat()})


async def seed_demo_data():
    database = db.connect_db()

    if await database.wards.count_documents({}) == 0:
        await database.wards.insert_many([
            {"ward_number": 1, "name": "North Central", "description": "Community-focused ward"},
            {"ward_number": 8, "name": "East Valley", "description": "Residential and civic services"},
            {"ward_number": 12, "name": "South Market", "description": "High-traffic civic zone"},
        ])

    if await database.users.count_documents({}) == 0:
        leader_docs = [
            {"name": "Rajesh Kumar", "role": "politician", "ward_number": 12, "aadhaar": "123456789012", "approved": True, "rating_avg": 92, "rating_count": 145, "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
            {"name": "Priya Sharma", "role": "politician", "ward_number": 5, "aadhaar": "123456789013", "approved": True, "rating_avg": 88, "rating_count": 110, "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
            {"name": "Amit Singh", "role": "politician", "ward_number": 8, "aadhaar": "123456789014", "approved": True, "rating_avg": 80, "rating_count": 98, "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()},
        ]
        await database.users.insert_many(leader_docs)
        await database.users.insert_one({"name": "Sanya Patel", "role": "citizen", "ward_number": 12, "phone": "+919876543210", "approved": True, "created_at": datetime.utcnow(), "updated_at": datetime.utcnow()})

    if await database.posts.count_documents({}) == 0:
        await database.posts.insert_many([
            {
                "creator_id": None,
                "title": "Street Light Installation",
                "description": "New LED street lights installed on Main Street to improve safety at night.",
                "category": "Infrastructure",
                "location": "Main Street",
                "coordinates": {"latitude": 28.6139, "longitude": 77.2090},
                "status": "completed",
                "completed": True,
                "upvotes": 234,
                "votes": 234,
                "downvotes": 10,
                "media": ["https://images.unsplash.com/photo-1549887534-7b77f3dcccce?w=400&h=250&fit=crop"],
                "comments": [],
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow(),
                "ward_number": 12,
            },
            {
                "creator_id": None,
                "title": "Road Repair Project",
                "description": "Highway 5 undergoes major repair work to fix potholes and improve traffic flow.",
                "category": "Infrastructure",
                "location": "Highway 5",
                "coordinates": {"latitude": 28.6200, "longitude": 77.2200},
                "status": "pending",
                "completed": False,
                "upvotes": 156,
                "votes": 156,
                "downvotes": 6,
                "media": ["https://images.unsplash.com/photo-1486152862003-f0770c7e05af?w=400&h=250&fit=crop"],
                "comments": [],
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow(),
                "ward_number": 8,
            },
            {
                "creator_id": None,
                "title": "Community Park Renovation",
                "description": "Central park renovation completed ahead of schedule with new playground equipment.",
                "category": "General",
                "location": "Central Park",
                "coordinates": {"latitude": 28.6290, "longitude": 77.2260},
                "status": "completed",
                "completed": True,
                "upvotes": 445,
                "votes": 445,
                "downvotes": 14,
                "media": ["https://images.unsplash.com/photo-1549926786-44b102d3e89c?w=400&h=250&fit=crop"],
                "comments": [],
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow(),
                "ward_number": 5,
            },
        ])


@app.on_event("startup")
async def startup_event():
    db.connect_db()
    await seed_demo_data()


@app.on_event("shutdown")
async def shutdown_event():
    db.close_db()


@app.get("/health")
async def health():
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}


class PhoneAuthRequest(BaseModel):
    phone_number: str


class OTPVerifyRequest(BaseModel):
    phone_number: str
    otp: str


class AadhaarAuthRequest(BaseModel):
    aadhaar: str
    name: str
    phone_number: Optional[str] = None
    role: str = "citizen"


class AadhaarVerifyRequest(BaseModel):
    aadhaar: str
    phone_number: Optional[str] = None
    name: Optional[str] = None


class ProfileUpdateRequest(BaseModel):
    name: Optional[str] = None
    bio: Optional[str] = None
    ward_number: Optional[int] = None


class WardSelectRequest(BaseModel):
    ward_number: int


class CreatePostRequest(BaseModel):
    title: str
    description: str
    category: str
    location: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    ward_number: Optional[int] = None


class UpdatePostRequest(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    status: Optional[str] = None


class NotificationPreferences(BaseModel):
    upvotes: bool = True
    post_updates: bool = True
    comments: bool = True


class PushSubscriptionRequest(BaseModel):
    subscription: dict


class PoliticianIn(BaseModel):
    name: str
    aadhaar: str
    leader_id: Optional[str] = None


@app.post("/auth/send-otp")
async def send_otp(request: PhoneAuthRequest):
    otp = str(__import__("random").randint(100000, 999999))
    await crud.store_otp(request.phone_number, otp)
    return {"status": "success", "message": "OTP sent successfully", "demo_otp": otp}


@app.post("/auth/verify-otp")
async def verify_otp(request: OTPVerifyRequest):
    is_valid = await crud.verify_otp(request.phone_number, request.otp)
    if not is_valid:
        raise HTTPException(status_code=400, detail="Invalid OTP")

    user = await crud.get_user_by_phone(request.phone_number)
    if not user:
        user = await crud.create_user({"phone": request.phone_number, "role": "citizen", "verified": True})

    access = auth.create_access_token({"sub": str(user["_id"]), "role": user.get("role", "citizen")})
    jti = str(uuid.uuid4())
    refresh = auth.create_refresh_token({"sub": str(user["_id"]), "jti": jti})
    expires_at = datetime.utcnow() + timedelta(days=auth.REFRESH_TOKEN_EXPIRE_DAYS)
    await crud.create_refresh_token_record(jti, str(user["_id"]), expires_at)

    user["_id"] = str(user.get("_id"))
    resp = JSONResponse(content={"status": "success", "user": user, "access_token": access, "refresh_token": refresh, "token_type": "bearer"})
    resp.set_cookie("access_token", access, httponly=True, samesite="lax", max_age=auth.ACCESS_TOKEN_EXPIRE_MINUTES * 60)
    resp.set_cookie("refresh_token", refresh, httponly=True, samesite="lax", max_age=auth.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 3600)
    return resp


@app.post("/auth/aadhaar")
async def aadhaar_auth(request: AadhaarAuthRequest):
    result = aadhaar_mock.mock_verify(request.aadhaar)
    if result.get("status") != "verified":
        raise HTTPException(status_code=400, detail="Aadhaar verification failed")

    data = {
        "aadhaar": request.aadhaar,
        "name": request.name,
        "phone": request.phone_number,
        "role": request.role,
        "ward_number": int(result.get("ward_number", 1)),
        "verified": True,
    }
    user = await crud.create_user(data)
    user["_id"] = str(user.get("_id"))
    access = auth.create_access_token({"sub": str(user["_id"]), "role": user.get("role", "citizen")})
    jti = str(uuid.uuid4())
    refresh = auth.create_refresh_token({"sub": str(user["_id"]), "jti": jti})
    expires_at = datetime.utcnow() + timedelta(days=auth.REFRESH_TOKEN_EXPIRE_DAYS)
    await crud.create_refresh_token_record(jti, str(user["_id"]), expires_at)
    resp = JSONResponse(content={"status": "success", "user": user, "access_token": access, "refresh_token": refresh, "token_type": "bearer"})
    resp.set_cookie("access_token", access, httponly=True, samesite="lax", max_age=auth.ACCESS_TOKEN_EXPIRE_MINUTES * 60)
    resp.set_cookie("refresh_token", refresh, httponly=True, samesite="lax", max_age=auth.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 3600)
    return resp


@app.post("/auth/verify-aadhaar")
async def verify_aadhaar(request: AadhaarVerifyRequest, user=Depends(auth.get_current_user)):
    result = aadhaar_mock.mock_verify(request.aadhaar)
    if result.get("status") != "verified":
        raise HTTPException(status_code=400, detail="Aadhaar verification failed")

    uid = user.get("sub")
    ward_number = int(result.get("ward_number", 1))
    update_data = {"aadhaar": request.aadhaar, "ward_number": ward_number, "verified": True, "updated_at": datetime.utcnow()}
    if request.name:
        update_data["name"] = request.name
    if request.phone_number:
        update_data["phone"] = request.phone_number

    updated_user = await crud.update_user(uid, update_data)
    if updated_user:
        updated_user["_id"] = str(updated_user.get("_id"))
    return {"status": "success", "user": updated_user}


@app.get("/auth/me")
async def auth_me(user=Depends(auth.get_current_user)):
    uid = user.get("sub")
    if not uid:
        raise HTTPException(status_code=401, detail="No user")
    u = await crud.get_user_by_id(uid)
    if not u:
        raise HTTPException(status_code=404, detail="User not found")
    u["_id"] = str(u.get("_id"))
    return {"status": "success", "user": u}


@app.post("/auth/refresh")
async def auth_refresh(request: Request):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(status_code=401, detail="No refresh token")
    payload = auth._decode_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    jti = payload.get("jti")
    uid = payload.get("sub")
    if not jti or not uid:
        raise HTTPException(status_code=401, detail="Invalid refresh token payload")

    rec = await crud.get_refresh_token_record(jti)
    if not rec or rec.get("revoked"):
        raise HTTPException(status_code=401, detail="Refresh token revoked or expired")

    await crud.revoke_refresh_token_record(jti)
    new_jti = str(uuid.uuid4())
    new_refresh = auth.create_refresh_token({"sub": str(uid), "jti": new_jti})
    expires_at = datetime.utcnow() + timedelta(days=auth.REFRESH_TOKEN_EXPIRE_DAYS)
    await crud.create_refresh_token_record(new_jti, str(uid), expires_at)
    user = await crud.get_user_by_id(uid)
    access = auth.create_access_token({"sub": str(user["_id"]), "role": user.get("role", "citizen")})
    resp = JSONResponse(content={"status": "success", "access_token": access, "token_type": "bearer"})
    resp.set_cookie("access_token", access, httponly=True, samesite="lax", max_age=auth.ACCESS_TOKEN_EXPIRE_MINUTES * 60)
    resp.set_cookie("refresh_token", new_refresh, httponly=True, samesite="lax", max_age=auth.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 3600)
    return resp


@app.post("/auth/logout")
async def auth_logout(request: Request, user=Depends(auth.get_current_user)):
    token = request.cookies.get("refresh_token")
    if token:
        payload = auth._decode_token(token)
        if payload and payload.get("jti"):
            await crud.revoke_refresh_token_record(payload.get("jti"))
    resp = JSONResponse(content={"status": "success", "message": "Logged out"})
    resp.delete_cookie("access_token")
    resp.delete_cookie("refresh_token")
    return resp


@app.put("/auth/profile")
async def update_auth_profile(payload: ProfileUpdateRequest, user=Depends(auth.get_current_user)):
    update_data = payload.dict(exclude_unset=True)
    if update_data:
        update_data["updated_at"] = datetime.utcnow()
    updated = await crud.update_user(user.get("sub"), update_data)
    if not updated:
        raise HTTPException(status_code=404, detail="User not found")
    updated["_id"] = str(updated.get("_id"))
    return {"status": "success", "user": updated}


@app.post("/posts")
async def create_post(request: CreatePostRequest, user=Depends(auth.get_current_user)):
    uid = user.get("sub")
    post_data = {
        "creator_id": uid,
        "title": request.title,
        "description": request.description,
        "category": request.category,
        "location": request.location,
        "coordinates": {"latitude": request.latitude or 0, "longitude": request.longitude or 0},
        "status": "pending",
        "upvotes": 0,
        "downvotes": 0,
        "votes": 0,
        "media": [],
        "comments": [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
        "ward_number": request.ward_number,
    }
    created = await crud.create_post(post_data)
    created["_id"] = str(created.get("_id"))
    return {"status": "success", "post": created}


@app.post("/posts/{post_id}/upload-media")
async def upload_post_media(post_id: str, file: UploadFile = File(...), user=Depends(auth.get_current_user)):
    post = await crud.get_post(post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if str(post.get("creator_id")) != user.get("sub"):
        raise HTTPException(status_code=403, detail="Not authorized to upload media for this post")
    file_key = f"posts/{post_id}/{uuid.uuid4()}_{file.filename}"
    content = await file.read()
    url = await s3_utils.upload_file(content, file_key)
    post = await crud.update_post(post_id, {"media": post.get("media", []) + [url], "updated_at": datetime.utcnow()})
    post["_id"] = str(post.get("_id"))
    return {"status": "success", "post": post, "media_url": url}


@app.get("/posts")
async def list_posts(ward_number: Optional[int] = Query(None), category: Optional[str] = Query(None), status: Optional[str] = Query(None), limit: int = Query(50, le=100), skip: int = Query(0)):
    filters = {}
    if ward_number is not None:
        filters["ward_number"] = ward_number
    if category:
        filters["category"] = category
    if status:
        filters["status"] = status
    posts = await crud.list_posts(filters=filters, limit=limit, skip=skip)
    return {"status": "success", "posts": serialize(posts), "count": len(posts)}


@app.get("/posts/{post_id}")
async def get_post(post_id: str):
    post = await crud.get_post(post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"status": "success", "post": serialize(post)}


@app.patch("/posts/{post_id}")
async def update_post(post_id: str, request: UpdatePostRequest, user=Depends(auth.get_current_user)):
    post = await crud.get_post(post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if str(post.get("creator_id")) != user.get("sub"):
        raise HTTPException(status_code=403, detail="Not authorized to update this post")
    update_data = request.dict(exclude_unset=True)
    if update_data:
        update_data["updated_at"] = datetime.utcnow()
    updated = await crud.update_post(post_id, update_data)
    updated["_id"] = str(updated.get("_id"))
    return {"status": "success", "post": updated}


@app.delete("/posts/{post_id}")
async def delete_post(post_id: str, user=Depends(auth.get_current_user)):
    post = await crud.get_post(post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if str(post.get("creator_id")) != user.get("sub"):
        raise HTTPException(status_code=403, detail="Not authorized to delete this post")
    success = await crud.delete_post(post_id)
    return {"status": "success" if success else "error", "deleted": success}


@app.post("/posts/{post_id}/vote")
async def vote(post_id: str, user=Depends(auth.get_current_user)):
    post = await crud.get_post(post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if await crud.has_user_voted(post_id, user.get("sub")):
        raise HTTPException(status_code=400, detail="Already voted")
    await crud.record_vote(post_id, user.get("sub"), "upvote")
    updated = await crud.increment_votes(post_id, 1)
    return {"votes": updated.get("votes", 0)}


@app.delete("/posts/{post_id}/vote")
async def unvote(post_id: str, user=Depends(auth.get_current_user)):
    post = await crud.get_post(post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    removed = await crud.remove_vote(post_id, user.get("sub"))
    if not removed:
        raise HTTPException(status_code=400, detail="No vote to remove")
    updated = await crud.decrement_votes(post_id, 1)
    return {"votes": updated.get("votes", 0)}


@app.post("/posts/{post_id}/upvote")
async def upvote_post(post_id: str, user=Depends(auth.get_current_user)):
    if await crud.has_user_voted(post_id, user.get("sub")):
        raise HTTPException(status_code=400, detail="Already voted on this post")
    await crud.record_vote(post_id, user.get("sub"), "upvote")
    post = await crud.increment_counter(post_id, "upvotes", 1)
    post["_id"] = str(post.get("_id"))
    return {"status": "success", "post": post}


@app.post("/posts/{post_id}/downvote")
async def downvote_post(post_id: str, user=Depends(auth.get_current_user)):
    if await crud.has_user_voted(post_id, user.get("sub")):
        raise HTTPException(status_code=400, detail="Already voted on this post")
    await crud.record_vote(post_id, user.get("sub"), "downvote")
    post = await crud.increment_counter(post_id, "downvotes", 1)
    post["_id"] = str(post.get("_id"))
    return {"status": "success", "post": post}


@app.post("/posts/{post_id}/comments")
async def add_comment(post_id: str, comment: dict, user=Depends(auth.get_current_user)):
    comment_data = {"user_id": user.get("sub"), "text": comment.get("text"), "created_at": datetime.utcnow()}
    post = await crud.add_comment(post_id, comment_data)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"status": "success", "post": serialize(post)}


@app.get("/posts/{post_id}/comments")
async def get_comments(post_id: str, limit: int = 50, skip: int = 0):
    comments = await crud.get_comments(post_id, limit=limit, skip=skip)
    return {"status": "success", "comments": serialize(comments)}


@app.post("/upload")
async def upload_file(file: UploadFile = File(...), user=Depends(auth.get_current_user)):
    if os.getenv("S3_BUCKET"):
        content = await file.read()
        url = await s3_utils.upload_file(content, file.filename)
        return {"url": url}
    dest = UPLOAD_DIR / file.filename
    with open(dest, "wb") as f:
        f.write(await file.read())
    return {"url": f"/uploads/{file.filename}"}


@app.post("/sync")
async def sync_posts(posts: list[schemas.PostCreate], user=Depends(auth.get_current_user)):
    created = []
    for p in posts:
        data = p.dict()
        data["observer_id"] = user.get("sub")
        created.append(await crud.create_post(data))
    return {"created": serialize(created)}


@app.post("/politicians/register")
async def register_politician(payload: PoliticianIn, user=Depends(auth.require_role("admin"))):
    data = {"name": payload.name, "aadhaar": payload.aadhaar, "role": "politician", "leader_id": payload.leader_id}
    p = await crud.register_politician(data)
    return serialize(p)


@app.post("/politicians/{politician_id}/rate")
async def rate_politician(politician_id: str, rating: schemas.RatingCreate, user=Depends(auth.get_current_user)):
    rdata = {"politician_id": politician_id, "score": rating.score, "comment": rating.comment, "voter_id": user.get("sub")}
    created = await crud.create_rating(rdata)
    return serialize(created)


@app.get("/politicians/{politician_id}/ratings")
async def get_politician_ratings(politician_id: str):
    return serialize(await crud.get_ratings_for_politician(politician_id))


@app.get("/admin/pending-politicians")
async def list_pending(user=Depends(auth.require_role("admin"))):
    users_col = db.connect_db().users
    pending = await users_col.find({"role": "politician", "approved": {"$ne": True}}).to_list(100)
    return serialize(pending)


@app.post("/admin/approve-politician/{user_id}")
async def approve_politician(user_id: str, user=Depends(auth.require_role("admin"))):
    users_col = db.connect_db().users
    await users_col.update_one({"_id": ObjectId(user_id)}, {"$set": {"approved": True}})
    return {"approved": True}


@app.get("/users/{user_id}")
async def get_user_profile_by_id(user_id: str):
    u = await crud.get_user_by_id(user_id)
    if not u:
        raise HTTPException(status_code=404, detail="User not found")
    u.pop("aadhaar", None)
    u.pop("phone", None)
    u["_id"] = str(u.get("_id"))
    return {"status": "success", "user": u}


@app.post("/users/{user_id}/rate")
async def rate_user(user_id: str, rating: schemas.RatingCreate, user=Depends(auth.get_current_user)):
    rdata = {"politician_id": user_id, "score": rating.score, "comment": rating.comment, "voter_id": user.get("sub")}
    created = await crud.create_rating(rdata)
    return serialize(created)


@app.get("/users/{user_id}/ratings")
async def get_user_ratings(user_id: str):
    return serialize(await crud.get_ratings_for_politician(user_id))


@app.put("/users/select-ward")
async def select_ward(request: WardSelectRequest, user=Depends(auth.get_current_user)):
    updated = await crud.update_user(user.get("sub"), {"ward_number": request.ward_number, "updated_at": datetime.utcnow()})
    if not updated:
        raise HTTPException(status_code=404, detail="User not found")
    updated["_id"] = str(updated.get("_id"))
    return {"status": "success", "user": updated}


@app.put("/profile")
async def update_profile(name: str = Form(...), bio: Optional[str] = Form(None), ward_number: Optional[int] = Form(None), user=Depends(auth.get_current_user)):
    uid = user.get("sub")
    update_data = {"name": name, "updated_at": datetime.utcnow()}
    if bio:
        update_data["bio"] = bio
    if ward_number is not None:
        update_data["ward_number"] = ward_number
    user_obj = await crud.update_user(uid, update_data)
    user_obj["_id"] = str(user_obj.get("_id"))
    return {"status": "success", "user": user_obj}


@app.get("/profile/{user_id}")
async def get_user_profile(user_id: str):
    user = await crud.get_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user.pop("aadhaar", None)
    user.pop("phone", None)
    user["_id"] = str(user.get("_id"))
    return {"status": "success", "user": user}


@app.get("/leaders")
async def list_leaders(ward_number: Optional[int] = Query(None)):
    filters = {"role": "politician"}
    if ward_number is not None:
        filters["ward_number"] = ward_number
    leaders = await crud.list_users(filters=filters)
    return {
        "status": "success",
        "leaders": [{"_id": str(l.get("_id")), "name": l.get("name"), "role": l.get("role"), "ward_number": l.get("ward_number"), "rating": l.get("rating_avg", 0)} for l in leaders],
        "count": len(leaders),
    }


@app.get("/leaders/{leader_id}")
async def get_leader_details(leader_id: str):
    leader = await crud.get_user_by_id(leader_id)
    if not leader or leader.get("role") != "politician":
        raise HTTPException(status_code=404, detail="Leader not found")
    stats = await crud.get_leader_stats(leader_id)
    leader["_id"] = str(leader.get("_id"))
    return {"status": "success", "leader": leader, "stats": stats}


@app.post("/notifications/subscribe")
async def subscribe_notifications(payload: PushSubscriptionRequest, user=Depends(auth.get_current_user)):
    uid = user.get("sub")
    await crud.store_push_subscription(uid, payload.subscription)
    return {"status": "success", "message": "Subscribed to notifications"}


@app.get("/notifications/preferences")
async def get_notification_preferences(user=Depends(auth.get_current_user)):
    uid = user.get("sub")
    prefs = await crud.get_notification_preferences(uid)
    return {"status": "success", "preferences": prefs or {}}


@app.put("/notifications/preferences")
async def update_notification_preferences(preferences: NotificationPreferences, user=Depends(auth.get_current_user)):
    uid = user.get("sub")
    await crud.store_notification_preferences(uid, preferences.dict())
    return {"status": "success", "preferences": preferences.dict()}


@app.get("/wards")
async def list_wards():
    wards = await crud.list_wards()
    return {"status": "success", "wards": serialize(wards)}


@app.get("/wards/{ward_id}")
async def get_ward_details(ward_id: int):
    ward = await crud.get_ward(ward_id)
    if not ward:
        raise HTTPException(status_code=404, detail="Ward not found")
    stats = await crud.get_ward_stats(ward_id)
    ward["_id"] = str(ward.get("_id"))
    return {"status": "success", "ward": ward, "stats": stats}


@app.get("/wards/{ward_id}/posts")
async def get_ward_posts(ward_id: int, limit: int = 50, skip: int = 0):
    posts = await crud.list_posts(filters={"ward_number": ward_id}, limit=limit, skip=skip)
    return {"status": "success", "posts": serialize(posts), "count": len(posts)}


@app.get("/wards/find-by-location")
async def find_ward_by_location(latitude: float, longitude: float):
    ward = await crud.find_ward_by_location(latitude, longitude)
    if not ward:
        raise HTTPException(status_code=404, detail="Ward not found")
    return {"status": "success", "ward": serialize(ward)}
