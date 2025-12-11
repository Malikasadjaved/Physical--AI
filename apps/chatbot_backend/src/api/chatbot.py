from fastapi import APIRouter, Depends
from pydantic import BaseModel
import logging

from ..auth.dependencies import get_current_active_user
from ..auth.models import UserInDB
from ..services import get_rag_service

logger = logging.getLogger(__name__)

chatbot_router = APIRouter(prefix="/chatbot", tags=["chatbot"])


class ChatbotInteraction(BaseModel):
    message: str
    conversationId: str | None = None
    selectedText: str | None = None  # User-selected text from the page
    language: str = "en"  # Language code (en, ur, etc.)


@chatbot_router.post("/interact")
async def interact_with_chatbot(
    interaction: ChatbotInteraction,
    current_user: UserInDB = Depends(get_current_active_user),
):
    """Authenticated chatbot endpoint with RAG"""
    logger.info(f"Chatbot interaction by {current_user.email} (ID: {current_user.betterAuthId})")
    logger.info(f"Query: {interaction.message}")
    if interaction.selectedText:
        logger.info(f"Selected text: {interaction.selectedText[:100]}...")

    try:
        # Get RAG service
        rag_service = get_rag_service()

        # Answer the query using RAG
        result = rag_service.answer_query(
            user_query=interaction.message,
            selected_text=interaction.selectedText,
            language=interaction.language
        )

        return {
            "response": result["response"],
            "conversationId": interaction.conversationId,
            "source_files": result["source_files"],
            "retrieved_docs": result["retrieved_docs"]
        }
    except Exception as e:
        logger.error(f"Error in chatbot interaction: {e}")
        return {
            "response": f"I apologize, but I encountered an error: {str(e)}",
            "conversationId": interaction.conversationId,
            "source_files": [],
            "retrieved_docs": 0
        }


@chatbot_router.post("/interact-public")
async def interact_with_chatbot_public(interaction: ChatbotInteraction):
    """Public endpoint for testing without authentication with RAG"""
    logger.info(f"Public chatbot interaction: {interaction.message}")
    if interaction.selectedText:
        logger.info(f"Selected text: {interaction.selectedText[:100]}...")

    try:
        # Get RAG service
        rag_service = get_rag_service()

        # Answer the query using RAG
        result = rag_service.answer_query(
            user_query=interaction.message,
            selected_text=interaction.selectedText,
            language=interaction.language
        )

        return {
            "response": result["response"],
            "conversationId": interaction.conversationId,
            "source_files": result["source_files"],
            "retrieved_docs": result["retrieved_docs"]
        }
    except Exception as e:
        logger.error(f"Error in public chatbot interaction: {e}")
        return {
            "response": f"I apologize, but I encountered an error: {str(e)}",
            "conversationId": interaction.conversationId,
            "source_files": [],
            "retrieved_docs": 0
        }
