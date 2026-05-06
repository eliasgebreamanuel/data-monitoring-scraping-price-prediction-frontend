FastAPI backend for persisting Clerk users

Quick start

1. Create a virtualenv and install deps:

```bash
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

2. Set env vars (example `.env`):

```
DATABASE_URL=postgresql+asyncpg://postgres:password@localhost:5432/mydb
BACKEND_INTERNAL_SECRET=supersecret
```

3. Run the app:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8003 --reload
```

4. Test with curl:

```bash
curl -X POST http://localhost:8003/user/register \
  -H "Content-Type: application/json" \
  -H "x-internal-secret: $BACKEND_INTERNAL_SECRET" \
  -d '{"firstName":"Jane","middleName":"A","lastName":"Doe","email":"jane@example.com","clerk_user_id":"clerk_abc123","token":"tok_123"}'
```
