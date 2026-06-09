from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import blueprints, chat

app = FastAPI(title="VibeCode API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register route layers ──────────────────────────────────────────────────
app.include_router(blueprints.router)
app.include_router(chat.router)


@app.get("/api/status")
def status():
    return {"status": "VibeCode backend running"}
