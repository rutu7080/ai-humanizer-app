from fastapi import APIRouter
from pydantic import BaseModel
from app.services.openai_service import humanize_text
router = APIRouter()

class HumanizeRequest(BaseModel):
    text: str

@router.post("/humanize")
def humanize(data: HumanizeRequest):
    result = humanize_text(data.text)

    return {
        "humanized_text": result
    }