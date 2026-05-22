from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException
from contextlib import asynccontextmanager
from citizen.router import citizen_router
from helpers.db_manager import db
import uvicorn
from dotenv import load_dotenv
import os
from helpers.exception_manager import http_exception_handler, validation_exception_handler

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    print('dda:', os.getenv('MONGO_URL'))
    await db.connect_to_database(path=os.getenv('MONGO_URL'))
    yield
    # Shutdown
    await db.close_database_connection()

app = FastAPI(
    title="Local Political Engagement APIs",
    description="API backend for Local-Political-Engagement",
    version="1.0.0",
    docs_url="/docs",
    redoc_url=None,   
    contact={"name": "Rishi Kr. Verma", "email": "rishianand001@gmail.com"},
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(StarletteHTTPException, http_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)

@app.get("/")
async def root():
    return {"message": "API's server is healthy!"}

app.include_router(citizen_router)
# app.include_router(leader_router)

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)