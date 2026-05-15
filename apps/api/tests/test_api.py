import os
import pytest
from httpx import AsyncClient
from fastapi import FastAPI

import asyncio

from app.main import app


@pytest.mark.asyncio
async def test_health():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        r = await ac.get("/health")
        assert r.status_code == 200
        assert r.json()["status"] == "ok"


@pytest.mark.asyncio
async def test_auth_flow():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        # login via mock aadhaar
        r = await ac.post("/auth/aadhaar", json={"name": "Test", "aadhaar": "123456789012", "role": "citizen"})
        assert r.status_code == 200
        # cookies should be set
        assert "access_token" in r.cookies
        assert "refresh_token" in r.cookies

        # call me with cookie
        cookies = r.cookies
        r2 = await ac.get("/auth/me", cookies=cookies)
        assert r2.status_code == 200
        assert r2.json()["name"] == "Test"

        # refresh should issue new access cookie
        r3 = await ac.post("/auth/refresh", cookies=cookies)
        assert r3.status_code == 200
