from pydantic import BaseModel 

class VerifyOTP(BaseModel):
    mobile: str
    otp: str

class Citizen(BaseModel):
    id: int
    name: str
    mobile: str
    otp: str
    expiry_time: str
    updated_at: str
    created_at: str