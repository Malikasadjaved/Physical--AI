import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel
from qdrant_client import QdrantClient

load_dotenv()

QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = OpenAI(api_key=OPENAI_API_KEY)
qdrant_client = QdrantClient(
    url=QDRANT_URL,
    api_key=QDRANT_API_KEY,
)

COLLECTION_NAME = "book_content"
EMBEDDING_MODEL = "text-embedding-ada-002"
LLM_MODEL = "gpt-3.5-turbo"


class ChatRequest(BaseModel):
    query: str


class ChatResponse(BaseModel):
    response: str
    source_files: list[str] = []


def generate_embeddings(text):
    """
    Generates embeddings for a given text using OpenAI.
    """
    try:
        response = client.embeddings.create(input=text, model=EMBEDDING_MODEL)
        return response.data[0].embedding
    except Exception as e:
        print(f"Error generating embeddings: {e}")
        raise


class QuerySelectionRequest(BaseModel):
    selected_text: str
    query: str


@app.get("/")
async def root():
    """Health check endpoint"""
    return {"status": "API is running", "collection": COLLECTION_NAME}


@app.get("/test_qdrant")
async def test_qdrant():
    """Test Qdrant connection"""
    try:
        # Check available methods
        methods = [
            m
            for m in dir(qdrant_client)
            if "search" in m.lower() or "query" in m.lower()
        ]

        collections = qdrant_client.get_collections()
        collection_info = qdrant_client.get_collection(collection_name=COLLECTION_NAME)

        return {
            "status": "Qdrant connected",
            "collections": [c.name for c in collections.collections],
            "collection_points": collection_info.points_count,
            "vector_size": collection_info.config.params.vectors.size,
            "available_search_methods": methods,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Qdrant error: {str(e)}")


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # Validate query
        if not request.query or not request.query.strip():
            raise HTTPException(status_code=400, detail="Query cannot be empty")

        # Generate embeddings
        query_embedding = generate_embeddings(request.query)

        # Debug logging
        print(f"Query: {request.query}")
        print(f"Embedding length: {len(query_embedding)}")

        # Use query_points method (available in your Qdrant version)
        search_result = qdrant_client.query_points(
            collection_name=COLLECTION_NAME,
            query=query_embedding,
            limit=5,
            with_payload=True,
        )

        print(f"Search results count: {len(search_result.points)}")

        # Check if we got results
        if not search_result.points:
            return ChatResponse(
                response="I couldn't find any relevant information in the book content to answer your question.",
                source_files=[],
            )

        # Build context from search results
        context = ""
        source_files = []
        for hit in search_result.points:
            # Access payload from the point
            if hit.payload:
                content = hit.payload.get("content", "")
                source = hit.payload.get("source", "Unknown")

                context += content + "\n\n"
                source_files.append(source)

                # Score is available in the point object
                if hasattr(hit, "score"):
                    print(f"Hit score: {hit.score}, Source: {source}")

        # Remove duplicates from source_files while preserving order
        source_files = list(dict.fromkeys(source_files))

        if not context.strip():
            return ChatResponse(
                response="I found some results but couldn't extract meaningful content. Please try rephrasing your question.",
                source_files=[],
            )

        # Generate response using GPT
        messages = [
            {
                "role": "system",
                "content": "You are a helpful assistant that answers questions about the book content. Use the provided context to answer the questions accurately. If the answer is not in the context, state that you don't know.",
            },
            {
                "role": "user",
                "content": f"Context: {context}\n\nQuestion: {request.query}",
            },
        ]

        chat_completion = client.chat.completions.create(
            model=LLM_MODEL, messages=messages, temperature=0.7, max_tokens=500
        )

        response_content = chat_completion.choices[0].message.content

        return ChatResponse(response=response_content, source_files=source_files)

    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in /chat endpoint: {str(e)}")
        import traceback

        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@app.post("/query_selection", response_model=ChatResponse)
async def query_selection(request: QuerySelectionRequest):
    try:
        # Validate inputs
        if not request.query or not request.query.strip():
            raise HTTPException(status_code=400, detail="Query cannot be empty")

        if not request.selected_text or not request.selected_text.strip():
            raise HTTPException(status_code=400, detail="Selected text cannot be empty")

        # Combine selected text and query for a more focused embedding
        combined_input = (
            f"Selected Text: {request.selected_text}\n\nQuestion: {request.query}"
        )
        query_embedding = generate_embeddings(combined_input)

        # Use query_points method
        search_result = qdrant_client.query_points(
            collection_name=COLLECTION_NAME,
            query=query_embedding,
            limit=5,
            with_payload=True,
        )

        # Check if we got results
        if not search_result.points:
            return ChatResponse(
                response="I couldn't find any relevant information related to your selection and question.",
                source_files=[],
            )

        # Build context
        context = f"User selected text: {request.selected_text}\n\n"
        source_files = []

        for hit in search_result.points:
            if hit.payload:
                content = hit.payload.get("content", "")
                source = hit.payload.get("source", "Unknown")

                context += content + "\n\n"
                source_files.append(source)

        # Remove duplicates from source_files while preserving order
        source_files = list(dict.fromkeys(source_files))

        if (
            not context.strip()
            or context == f"User selected text: {request.selected_text}\n\n"
        ):
            return ChatResponse(
                response="I found some results but couldn't extract meaningful content. Please try a different selection or question.",
                source_files=[],
            )

        # Generate response
        messages = [
            {
                "role": "system",
                "content": "You are a helpful assistant that answers questions about the book content, specifically focusing on the provided selected text and relevant context. If the answer is not in the context, state that you don't know.",
            },
            {
                "role": "user",
                "content": f"Context: {context}\n\nQuestion: {request.query}",
            },
        ]

        chat_completion = client.chat.completions.create(
            model=LLM_MODEL, messages=messages, temperature=0.7, max_tokens=500
        )

        response_content = chat_completion.choices[0].message.content

        return ChatResponse(response=response_content, source_files=source_files)

    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in /query_selection endpoint: {str(e)}")
        import traceback

        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8001)
