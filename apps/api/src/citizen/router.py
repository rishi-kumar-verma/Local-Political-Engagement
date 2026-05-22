from fastapi import APIRouter
from citizen.service import generate_otp, verify_otp

citizen_router = APIRouter(
    prefix="/citizens",
    tags=["Citizens"]
)

@citizen_router.post("/login")
async def login(mobile_number: str):
    otp_message = await generate_otp(mobile_number);
    return {"message": otp_message}

@citizen_router.post("/verify")
async def verify(OTP: int):
    verify_otp_message = await verify_otp(OTP);
    return {"message": verify_otp_message}


# @citizen_router.get("/getUserList")
# async def read_citizens():
#     usersList = await fetch_citizen_list()
#     return usersList