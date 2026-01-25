from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional
import logging

from ..auth.dependencies import get_current_active_user, get_optional_user
from ..auth.models import UserInDB
from ..services import get_rag_service

logger = logging.getLogger(__name__)

chatbot_router = APIRouter(prefix="/chatbot", tags=["chatbot"])


class ChatbotInteraction(BaseModel):
    # Support both 'message' and 'query' field names for compatibility
    message: Optional[str] = None
    query: Optional[str] = None
    conversationId: Optional[str] = None
    selectedText: Optional[str] = None  # camelCase format
    selected_text: Optional[str] = None  # snake_case format from frontend
    language: str = "en"

    @property
    def user_query(self) -> str:
        """Get the query text, supporting both field names"""
        return self.query or self.message or ""

    @property
    def user_selected_text(self) -> Optional[str]:
        """Get selected text, supporting both field names"""
        return self.selected_text or self.selectedText


@chatbot_router.post("/interact")
async def interact_with_chatbot(
    interaction: ChatbotInteraction,
    current_user: UserInDB = Depends(get_current_active_user),
):
    """Authenticated chatbot endpoint with RAG"""
    query_text = interaction.user_query
    selected_text = interaction.user_selected_text

    logger.info(f"Chatbot interaction by {current_user.email} (ID: {current_user.betterAuthId})")
    logger.info(f"Query: {query_text}")
    if selected_text:
        logger.info(f"Selected text: {selected_text[:100]}...")

    try:
        # Get RAG service
        rag_service = get_rag_service()

        # Answer the query using RAG
        result = rag_service.answer_query(
            user_query=query_text,
            selected_text=selected_text,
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
    query_text = interaction.user_query
    selected_text = interaction.user_selected_text

    logger.info(f"Public chatbot interaction: {query_text}")
    if selected_text:
        logger.info(f"Selected text: {selected_text[:100]}...")

    try:
        # Get RAG service
        rag_service = get_rag_service()

        # Answer the query using RAG
        result = rag_service.answer_query(
            user_query=query_text,
            selected_text=selected_text,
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
