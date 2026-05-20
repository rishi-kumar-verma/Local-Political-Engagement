from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from citizen.router import citizen_router
import uvicorn

app = FastAPI(
    title="Local Political Engagement APIs",
    description="API backend for Local-Political-Engagement",
    version="1.0.0",
    docs_url="/docs",
    redoc_url=None,   
    contact={"name": "Rishi Kr. Verma", "email": "rishianand001@gmail.com"}
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "API's server is healthy!"}

app.include_router(citizen_router)
# app.include_router(leader_router)

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)