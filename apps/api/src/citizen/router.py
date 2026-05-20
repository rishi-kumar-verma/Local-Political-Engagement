from fastapi import APIRouter
from citizen.service import fetch_citizen_list

citizen_router = APIRouter(
    prefix="/citizens",
    tags=["Citizens"]
)

@citizen_router.get("/getUserList")
async def read_citizens():
    usersList = await fetch_citizen_list()
    return usersList