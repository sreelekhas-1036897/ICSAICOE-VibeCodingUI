from pydantic import BaseModel
from typing import Optional

class Blueprint(BaseModel):
    id: str
    name: str
    blueprint: str
    headline: str
    body: str
    primaryCta: str
    secondaryCta: str

class ChatRequest(BaseModel):
    prompt: str
    blueprintId: Optional[str] = None

class ChatResponse(BaseModel):
    reply: str
