import random
from helpers.sms_manager import send_message
from dotenv import load_dotenv
from helpers.db_manager import db 
import os

load_dotenv()
citizen_collection = db["citizen"]

async def generate_otp(contact_detail: str):
    
    # coll = db["citizen"]
    data = citizen_collection.find({})
    for user in data:
        print('test:', user)
    return user
    otp = str(random.randint(100000, 999999))
    message_str = f"{otp} is your verification code for login into citizen voice app. Do not share it with anyone. Valid for {os.getenv("OTP_VALID_DURATION")} minutes."
    response = await send_message(message_str, contact_detail)
    if response['status'] == 'success':
        data = await db.citizen.count_documents({})
        print('test:', data)
        # save the OTP in the database with an expiration time
        return {"status": 200, "message": response.message}
    return {"status": 500, "message": "contact administrator"}

async def verify_otp(OTP):
    # check if the OTP is valid and not expired
    # if valid, return a success message
    # if invalid, return an error message
    if OTP == "123456":
        return "OTP Verified Successfully"
    return "Invalid OTP"