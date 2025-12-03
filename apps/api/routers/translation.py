from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from apps.api.routers.auth import fastapi_users
from apps.api.models.user import User

router = APIRouter()

class TranslationRequest(BaseModel):
    text: str
    target_language: str = "ur" # Default to Urdu

@router.post("/translate")
async def translate_text(
    request: TranslationRequest,
    user: User = Depends(fastapi_users.current_user(active=True)) # Requires logged-in user
):
    # Placeholder for a real translation API (e.g., Google Translate, DeepL)
    # In a real scenario, you would call the translation service here

    if request.target_language.lower() != "ur":
        raise HTTPException(status_code=400, detail="Only Urdu translation is supported at this time.")

    # Mock translation for demonstration
    translated_text = f"[Translated to {request.target_language} by LLM for '{user.email}'] {request.text}"

    return {"original_text": request.text, "translated_text": translated_text, "target_language": request.target_language}
