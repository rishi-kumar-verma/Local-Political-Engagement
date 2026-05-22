from fastapi import FastAPI, HTTPException
from twilio.rest import Client
from twilio.http.async_http_client import AsyncTwilioHttpClient
import os

TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN")
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER")
TWILIO_MSG_SERVICE_SID = os.getenv("TWILIO_MSG_SERVICE_SID")

async_client = None

async def get_async_client():
    global async_client
    if async_client is None:
        async_client = Client(
            TWILIO_ACCOUNT_SID, 
            TWILIO_AUTH_TOKEN, 
            http_client=AsyncTwilioHttpClient()
        )
    return async_client

async def send_message(message: str, recipient: str):
    try:
        client = await get_async_client()
        res = await client.messages.create_async(
            # messaging_service_sid = TWILIO_MSG_SERVICE_SID,
            body = message,
            to = recipient,
            from_ = TWILIO_PHONE_NUMBER,
        )
        return {"status": "success", "message": "OTP has been sent to your registered mobile number", "message_sid": res.sid}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    