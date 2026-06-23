from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

class Database:
    client: AsyncIOMotorClient = None
    db = None

database = Database()

async def connect_to_mongo():
    database.client = AsyncIOMotorClient(settings.MONGO_URI)
    database.db = database.client[settings.MONGO_DB_NAME]
    print(f"Connected to MongoDB database: {settings.MONGO_DB_NAME}")

async def close_mongo_connection():
    if database.client:
        database.client.close()
        print("MongoDB connection closed")

def get_collection(name: str):
    return database.db[name]
