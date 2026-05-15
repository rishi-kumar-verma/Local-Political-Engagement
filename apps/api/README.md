# Local Political Engagement — FastAPI service

Prereqs: Python 3.10+, MongoDB, pip.

Environment:
- `MONGO_URL` — MongoDB connection string (defaults to local below in `.env.example`).
- `PORT` — port to run uvicorn on (default 8000).

Run locally:
```bash
python -m venv .venv
source .venv/Scripts/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

This service includes a mocked Aadhaar endpoint and basic users/posts CRUD to get started.