from fastapi import APIRouter
from models.blueprint import ChatRequest, ChatResponse

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("/", response_model=ChatResponse)
def chat(request: ChatRequest):
    """
    Handle a vibe coding chat message.
    Stub — replace with real AI call (OpenAI / Claude) when ready.
    """
    reply = (
        f"Got it! Working on: \"{request.prompt}\". "
        "AI integration coming soon."
    )
    return ChatResponse(reply=reply)
