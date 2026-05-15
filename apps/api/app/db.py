import os
from motor.motor_asyncio import AsyncIOMotorClient

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017/local_political_engagement")
client: AsyncIOMotorClient | None = None
db = None

def connect_db():
    global client, db
    if client is None:
        client = AsyncIOMotorClient(MONGO_URL)
        db = client.get_default_database()
    return db

def close_db():
    global client
    if client:
        client.close()
        client = None
