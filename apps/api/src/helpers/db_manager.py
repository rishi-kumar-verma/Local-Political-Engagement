from helpers.logger_manager import logger
from pymongo import MongoClient
from pymongo.database import Database
import os
from dotenv import load_dotenv

load_dotenv()

class DBManager:
    client: MongoClient = None
    db: Database = None

    async def connect_to_database(self, path: str):
        logger.info("Connecting to MongoDB.")
        self.client = MongoClient(path)
        self.db = self.client[os.getenv("DATABASE_NAME")]
        logger.info("Connected to MongoDB.")

    async def close_database_connection(self):
        logger.info("Closing connection with MongoDB.")
        self.client.close()
        logger.info("Closed connection with MongoDB.")

db = DBManager()