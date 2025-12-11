import logging
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import JSONResponse
from starlette import status
from fastapi.middleware.cors import CORSMiddleware

from .api.auth import auth_router
from .api.chatbot import chatbot_router

app = FastAPI()

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

origins = [
    "http://localhost:3000",  # Frontend application
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Chatbot Backend is running"}

app.include_router(auth_router)
app.include_router(chatbot_router)

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    if exc.status_code == status.HTTP_401_UNAUTHORIZED:
        logger.warning(f"Unauthorized access attempt: {request.url} - Detail: {exc.detail}")
        return JSONResponse(
            status_code=status.HTTP_401_UNAUTHORIZED,
            content={"detail": exc.detail or "Unauthorized: You need to log in to access this resource."},
        )
    elif exc.status_code == status.HTTP_403_FORBIDDEN:
        logger.warning(f"Forbidden access attempt: {request.url} - Detail: {exc.detail}")
        return JSONResponse(
            status_code=status.HTTP_403_FORBIDDEN,
            content={"detail": exc.detail or "Forbidden: You do not have permission to access this resource."},
        )
    logger.error(f"Unhandled HTTP Exception: {request.url} - Status: {exc.status_code} - Detail: {exc.detail}")
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail},
    )