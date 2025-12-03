import asyncio
import os

import asyncio
import os
from typing import Optional

from fastapi import FastAPI, Depends
from qdrant_client import QdrantClient, models

from apps.api.db.database import create_db_and_tables, DATABASE_URL as DB_URL
from apps.api.routers.auth import auth_router, register_router, reset_password_router, verify_router, fastapi_users
from apps.api.routers.rag import router as rag_router # Import RAG router
from apps.api.routers.translation import router as translation_router # Import translation router
from apps.api.routers.personalization import router as personalization_router # Import personalization router
from apps.api.routers.cognitive_planning import router as cognitive_planning_router # Import cognitive planning router
from apps.api.routers.ros_control import router as ros_control_router # Import ROS control router
from apps.api.routers.manipulation import router as manipulation_router # Import manipulation router
from apps.api.models.user import User
from apps.api.models.document import Document, Chunk # Import Document and Chunk for model discovery

# Configure database URL from environment variable
QDRANT_URL = os.getenv("QDRANT_URL", "http://localhost:6333")  # Default to local Qdrant

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost",
    "http://localhost:3000", # Frontend URL
    "http://localhost:3000/Hackathone_Book/", # Frontend URL with base path
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Qdrant Client
qdrant_client: Optional[QdrantClient] = None

app.include_router(auth_router, prefix="/auth/jwt", tags=["auth"])
app.include_router(register_router, prefix="/auth", tags=["auth"])
app.include_router(reset_password_router, prefix="/auth", tags=["auth"])
app.include_router(verify_router, prefix="/auth", tags=["auth"])
app.include_router(rag_router, prefix="/rag", tags=["rag"]) # Include RAG router
app.include_router(translation_router, prefix="/translation", tags=["translation"]) # Include translation router
app.include_router(personalization_router, prefix="/personalization", tags=["personalization"]) # Include personalization router
app.include_router(cognitive_planning_router, prefix="/cognitive-planning", tags=["cognitive-planning"]) # Include cognitive planning router
app.include_router(ros_control_router, prefix="/ros-control", tags=["ros-control"]) # Include ROS control router
app.include_router(manipulation_router, prefix="/manipulation", tags=["manipulation"]) # Include manipulation router

@app.on_event("startup")
async def on_startup():
    await create_db_and_tables()
    global qdrant_client
    qdrant_client = QdrantClient(url=QDRANT_URL)

@app.on_event("shutdown")
async def on_shutdown():
    if qdrant_client:
        qdrant_client.close()

# Health check endpoint for Qdrant
@app.get("/qdrant-health")
async def qdrant_health_check():
    if qdrant_client:
        try:
            health = qdrant_client.health_check()
            return {"status": "ok", "service": "qdrant", "message": health}
        except Exception as e:
            return {"status": "error", "service": "qdrant", "message": str(e)}
    return {"status": "error", "service": "qdrant", "message": "Qdrant client not initialized"}

# Endpoint to create a Qdrant collection (placeholder)
@app.post("/qdrant-collection/{collection_name}")
async def create_qdrant_collection(collection_name: str, size: int = 128):
    if not qdrant_client:
        return {"status": "error", "message": "Qdrant client not initialized"}
    try:
        qdrant_client.recreate_collection(
            collection_name=collection_name,
            vectors_config=models.VectorParams(size=size, distance=models.Distance.COSINE),
        )
        return {"status": "ok", "message": f"Collection '{collection_name}' created successfully"}
    except Exception as e:
        return {"status": "error", "message": str(e)}

# Latency test endpoint for serverless function monitoring
@app.get("/latency-test")
async def latency_test(delay_ms: int = 100):
    await asyncio.sleep(delay_ms / 1000)  # Simulate network/processing delay
    return {"status": "ok", "delay_ms": delay_ms, "message": "Simulated latency test completed"}

@app.get("/authenticated-route")
async def authenticated_route(user: User = Depends(fastapi_users.current_user(active=True))):
    return {"message": f"Hello {user.email}!"}
