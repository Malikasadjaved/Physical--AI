"""
RAG (Retrieval Augmented Generation) Service for Docusaurus Content
Integrates OpenAI and Qdrant for intelligent chatbot responses
"""
import os
import logging
from typing import List, Dict, Optional
from pathlib import Path

from openai import OpenAI
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)


class RAGService:
    """
    Handles document indexing and retrieval for RAG-based chatbot
    """

    def __init__(self):
        self.openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

        # Initialize Qdrant client
        qdrant_url = os.getenv("QDRANT_URL")
        qdrant_api_key = os.getenv("QDRANT_API_KEY")

        if qdrant_url and qdrant_api_key:
            self.qdrant_client = QdrantClient(
                url=qdrant_url,
                api_key=qdrant_api_key
            )
        else:
            # Fallback to local in-memory mode for development
            logger.warning("Qdrant cloud credentials not found, using in-memory mode")
            self.qdrant_client = QdrantClient(":memory:")

        self.collection_name = "docusaurus_content"
        self.embedding_model = "text-embedding-3-small"
        self.embedding_dimension = 1536

        # Initialize collection
        self._ensure_collection_exists()

    def _ensure_collection_exists(self):
        """Create Qdrant collection if it doesn't exist"""
        try:
            collections = self.qdrant_client.get_collections().collections
            exists = any(c.name == self.collection_name for c in collections)

            if not exists:
                self.qdrant_client.create_collection(
                    collection_name=self.collection_name,
                    vectors_config=VectorParams(
                        size=self.embedding_dimension,
                        distance=Distance.COSINE
                    )
                )
                logger.info(f"Created collection: {self.collection_name}")
        except Exception as e:
            logger.error(f"Error ensuring collection exists: {e}")

    def _create_embedding(self, text: str) -> List[float]:
        """Generate embedding vector for text using OpenAI"""
        try:
            response = self.openai_client.embeddings.create(
                model=self.embedding_model,
                input=text
            )
            return response.data[0].embedding
        except Exception as e:
            logger.error(f"Error creating embedding: {e}")
            raise

    def index_document(self, doc_id: str, content: str, metadata: Dict):
        """Index a single document into Qdrant"""
        try:
            # Create embedding for the content
            embedding = self._create_embedding(content)

            # Create point for Qdrant
            point = PointStruct(
                id=hash(doc_id) & 0x7FFFFFFFFFFFFFFF,  # Convert to positive int
                vector=embedding,
                payload={
                    "doc_id": doc_id,
                    "content": content,
                    **metadata
                }
            )

            # Upsert to Qdrant
            self.qdrant_client.upsert(
                collection_name=self.collection_name,
                points=[point]
            )

            logger.info(f"Indexed document: {doc_id}")
        except Exception as e:
            logger.error(f"Error indexing document {doc_id}: {e}")
            raise

    def search_documents(
        self,
        query: str,
        limit: int = 3,
        filter_dict: Optional[Dict] = None
    ) -> List[Dict]:
        """Search for relevant documents using vector similarity"""
        try:
            # Create query embedding
            query_embedding = self._create_embedding(query)

            # Search in Qdrant
            search_result = self.qdrant_client.search(
                collection_name=self.collection_name,
                query_vector=query_embedding,
                limit=limit,
                query_filter=filter_dict
            )

            # Format results
            results = []
            for hit in search_result:
                results.append({
                    "content": hit.payload.get("content", ""),
                    "metadata": {
                        k: v for k, v in hit.payload.items()
                        if k not in ["content", "doc_id"]
                    },
                    "score": hit.score,
                    "doc_id": hit.payload.get("doc_id", "")
                })

            return results
        except Exception as e:
            logger.error(f"Error searching documents: {e}")
            return []

    def generate_response(
        self,
        user_query: str,
        context_documents: List[Dict],
        selected_text: Optional[str] = None,
        language: str = "en"
    ) -> str:
        """Generate chatbot response using RAG with OpenAI"""
        try:
            # Build context from retrieved documents
            context = "\n\n".join([
                f"Document {i+1} (relevance: {doc['score']:.2f}):\n{doc['content']}"
                for i, doc in enumerate(context_documents)
            ])

            # Build system message based on language
            if language == "ur":
                system_message = """آپ "خودمختار انسان نما روبوٹ" نصابی کتاب کے لیے ایک ذہین معاون ہیں۔
آپ کا کردار صارفین کو فزیکل اے آئی اور ہیومنائیڈ روبوٹکس کے تصورات کو سمجھنے میں مدد کرنا ہے۔
فراہم کردہ سیاق و سباق کا استعمال کرتے ہوئے سوالات کا درست اور جامع جواب دیں۔
اگر سیاق و سباق میں کافی معلومات نہیں ہیں تو شائستگی سے کہہ دیں۔
براہ کرم ہمیشہ اردو میں جواب دیں۔"""
            else:
                system_message = """You are an intelligent assistant for "The Autonomous Humanoid" textbook.
Your role is to help users understand concepts in Physical AI and Humanoid Robotics.
Use the provided context to answer questions accurately and concisely.
If the context doesn't contain enough information, say so politely."""

            # Build user message
            if selected_text:
                user_message = f"""User selected this text from the book:
---
{selected_text}
---

User's question: {user_query}

Context from the textbook:
{context}

Please answer the user's question based on the selected text and relevant context."""
            else:
                user_message = f"""User's question: {user_query}

Context from the textbook:
{context}

Please answer the user's question based on the provided context."""

            # Generate response using OpenAI
            response = self.openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": system_message},
                    {"role": "user", "content": user_message}
                ],
                temperature=0.7,
                max_tokens=500
            )

            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"Error generating response: {e}")
            return f"I apologize, but I encountered an error processing your question: {str(e)}"

    def answer_query(
        self,
        user_query: str,
        selected_text: Optional[str] = None,
        language: str = "en"
    ) -> Dict:
        """Main method to answer user queries using RAG"""
        try:
            # Build filter for language
            from qdrant_client.models import Filter, FieldCondition, MatchValue
            language_filter = Filter(
                must=[
                    FieldCondition(
                        key="language",
                        match=MatchValue(value=language)
                    )
                ]
            ) if language else None

            # If there's selected text, use it as additional context
            if selected_text:
                # Search for documents related to both query and selected text
                search_query = f"{user_query} {selected_text[:200]}"
                context_docs = self.search_documents(search_query, limit=3, filter_dict=language_filter)
            else:
                # Regular search based on query
                context_docs = self.search_documents(user_query, limit=3, filter_dict=language_filter)

            # Generate response
            response = self.generate_response(
                user_query,
                context_docs,
                selected_text,
                language
            )

            # Extract source file names
            source_files = list(set([
                doc['metadata'].get('file_path', 'Unknown')
                for doc in context_docs
            ]))

            return {
                "response": response,
                "source_files": source_files,
                "retrieved_docs": len(context_docs)
            }
        except Exception as e:
            logger.error(f"Error answering query: {e}")
            return {
                "response": f"I apologize, but I encountered an error: {str(e)}",
                "source_files": [],
                "retrieved_docs": 0
            }


# Global instance
_rag_service_instance = None


def get_rag_service() -> RAGService:
    """Get or create RAG service singleton"""
    global _rag_service_instance
    if _rag_service_instance is None:
        _rag_service_instance = RAGService()
    return _rag_service_instance
