from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from fastapi import APIRouter, Depends, HTTPException, File, UploadFile, Form, status
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import uuid
import os
from datetime import datetime
from dotenv import load_dotenv
import openai
from sqlalchemy.ext.asyncio import AsyncSession
import logging

from apps.api.db.database import async_session_maker
from apps.api.models.document import Document, Chunk # Import your new models

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

from apps.api.main import qdrant_client, QDRANT_URL
from qdrant_client import models

from transformers import AutoTokenizer, AutoModel
import torch

from utils.document_parser import PARSER_MAP
from utils.text_splitter import RecursiveCharacterTextSplitter

# Initialize tokenizer and model globally to avoid re-loading on each request
tokenizer = AutoTokenizer.from_pretrained("sentence-transformers/all-MiniLM-L6-v2")
model = AutoModel.from_pretrained("sentence-transformers/all-MiniLM-L6-v2")

def get_embedding(text: str) -> List[float]:
    inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True, max_length=512)
    with torch.no_grad():
        model_output = model(**inputs)
    # Mean pooling to get a single vector for the sentence
    sentence_embeddings = model_output.last_hidden_state.mean(dim=1).squeeze()
    return sentence_embeddings.tolist()

# Dependency to get an async database session
async def get_async_session():
    async with async_session_maker() as session:
        yield session

router = APIRouter()

class TextContent(BaseModel):
    content: str
    metadata: dict = {}

class RAGQuery(BaseModel):
    user_query: str
    selected_text: Optional[str] = None
    collection_name: str = "textbook_content"
    limit: int = 3
    document_filter_ids: Optional[List[uuid.UUID]] = None # New: Optional list of document IDs to filter

# Temporary directory for uploaded files
UPLOAD_DIR = "./uploaded_files"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Initialize text splitter
text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)

# Modified embed_and_store_content to handle file uploads and processing
@router.post("/ingest-documents/{collection_name}", status_code=status.HTTP_201_CREATED)
async def ingest_documents(
    collection_name: str,
    files: List[UploadFile] = File(..., description="List of documents to ingest"),
    session: AsyncSession = Depends(get_async_session) # Inject async session
):
    logging.info(f"Starting document ingestion for collection: {collection_name} with {len(files)} files")
    if not qdrant_client:
        logging.error("Qdrant client not initialized")
        raise HTTPException(status_code=500, detail="Qdrant client not initialized")

    all_qdrant_points = []
    ingested_document_ids = []

    for uploaded_file in files:
        file_path_on_disk = os.path.join(UPLOAD_DIR, uploaded_file.filename)
        try:
            logging.info(f"Processing file: {uploaded_file.filename}")
            with open(file_path_on_disk, "wb") as buffer:
                buffer.write(await uploaded_file.read())

            file_extension = os.path.splitext(uploaded_file.filename)[1].lower()
            parser = PARSER_MAP.get(file_extension)

            if not parser:
                logging.warning(f"Skipping unsupported file type: {uploaded_file.filename} with extension {file_extension}")
                raise HTTPException(
                    status_code=400,
                    detail=f"Unsupported file type: {file_extension} for {uploaded_file.filename}"
                )

            document_content = parser(file_path_on_disk)
            logging.info(f"Parsed content from {uploaded_file.filename}")

            new_document = Document(
                file_path=uploaded_file.filename, # Store original filename or a more permanent path
                title=uploaded_file.filename, # Use filename as title for now
                document_type=file_extension
            )
            session.add(new_document)
            await session.flush() # Flush to get the document ID

            document_id = new_document.id
            ingested_document_ids.append(str(document_id))
            logging.info(f"Created new document in Postgres with ID: {document_id} for file {uploaded_file.filename}")

            chunk_with_indices = text_splitter.split_text(document_content)
            logging.info(f"Split {uploaded_file.filename} into {len(chunk_with_indices)} chunks")

            points_for_qdrant = []
            for chunk_content, chunk_index, start_offset, end_offset in chunk_with_indices:
                embedding = get_embedding(chunk_content)
                qdrant_point_id = str(uuid.uuid4())

                new_chunk = Chunk(
                    document_id=document_id,
                    chunk_text=chunk_content,
                    start_offset=start_offset,
                    end_offset=end_offset,
                    qdrant_vector_id=qdrant_point_id,
                    chunk_index=chunk_index
                )
                session.add(new_chunk)

                points_for_qdrant.append(
                    models.PointStruct(
                        id=qdrant_point_id,
                        vector=embedding,
                        payload={
                            "content": chunk_content,
                            "source": uploaded_file.filename,
                            "document_type": file_extension,
                            "processing_date": datetime.now().isoformat(),
                            "chunk_index": chunk_index,
                            "document_id": str(document_id),  # Link to Postgres Document
                            "chunk_id": str(new_chunk.id)      # Link to Postgres Chunk
                        }
                    )
                )
            all_qdrant_points.extend(points_for_qdrant)
            await session.commit() # Commit after successfully processing all chunks for a document
            logging.info(f"Committed document {document_id} and its chunks to Postgres and prepared {len(points_for_qdrant)} Qdrant points.")

        except HTTPException as he:
            await session.rollback() # Rollback document creation if chunk processing fails
            logging.error(f"HTTPException during processing file {uploaded_file.filename}: {he.detail}")
            raise # Re-raise the HTTPException
        except Exception as e:
            await session.rollback() # Rollback on any other exception
            logging.error(f"Error processing file {uploaded_file.filename}: {e}", exc_info=True)
            raise HTTPException(status_code=500, detail=f"Error processing file {uploaded_file.filename}: {e}")
        finally:
            if os.path.exists(file_path_on_disk):
                os.remove(file_path_on_disk)
                logging.info(f"Cleaned up temporary file: {file_path_on_disk}")

    if not all_qdrant_points:
        logging.warning("No valid documents processed or chunks generated for Qdrant upsert.")
        raise HTTPException(
            status_code=400,
            detail="No valid documents were processed or chunks generated. Please ensure you upload supported file types (txt, md, html, docx, pdf)."
        )

    try:
        logging.info(f"Upserting {len(all_qdrant_points)} points to Qdrant collection: {collection_name}")
        qdrant_client.upsert(
            collection_name=collection_name,
            points=all_qdrant_points,
            wait=True
        )
        logging.info(f"Successfully upserted {len(all_qdrant_points)} chunks to Qdrant.")
        return {
            "status": "ok",
            "message": f"{len(all_qdrant_points)} chunks embedded and stored in '{collection_name}'",
            "document_ids": ingested_document_ids
        }
    except Exception as e:
        await session.rollback() # Rollback if Qdrant upsert fails
        logging.error(f"Failed to store embeddings in Qdrant for collection {collection_name}: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Failed to store embeddings in Qdrant: {e}")

@router.post("/query")
async def query_rag(rag_query: RAGQuery, session: AsyncSession = Depends(get_async_session)):
    logging.info(f"Received RAG query: {rag_query.user_query} for collection: {rag_query.collection_name}")
    if not qdrant_client:
        logging.error("Qdrant client not initialized")
        raise HTTPException(status_code=500, detail="Qdrant client not initialized")

    query_text = rag_query.user_query
    if rag_query.selected_text:
        query_text = f"{rag_query.user_query} based on: {rag_query.selected_text}"
        logging.info(f"Query refined with selected text: {rag_query.selected_text}")

    query_vector = get_embedding(query_text)
    logging.info("Generated embedding for the query.")

    qdrant_filter = None
    if rag_query.document_filter_ids:
        qdrant_filter = models.Filter(
            must=[
                models.FieldCondition(
                    key="document_id",
                    range=models.HasIdCondition(has_id=[str(doc_id) for doc_id in rag_query.document_filter_ids])
                )
            ]
        )
        logging.info(f"Applying document ID filter: {rag_query.document_filter_ids}")

    try:
        logging.info(f"Searching Qdrant collection '{rag_query.collection_name}' with limit {rag_query.limit}")
        search_result = qdrant_client.search(
            collection_name=rag_query.collection_name,
            query_vector=query_vector,
            query_filter=qdrant_filter,
            limit=rag_query.limit,
            append_vectors=False
        )
        logging.info(f"Found {len(search_result)} relevant hits from Qdrant.")
    except Exception as e:
        logging.error(f"Failed to query Qdrant: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Failed to query Qdrant: {e}")

    context = ""
    sources = []
    unique_document_ids = set()
    for hit in search_result:
        context += hit.payload.get("content", "") + "\n"
        doc_id = hit.payload.get("document_id")
        if doc_id:
            unique_document_ids.add(uuid.UUID(doc_id))
    logging.info(f"Extracted context from {len(search_result)} Qdrant hits. Unique document IDs: {len(unique_document_ids)}")

    document_metadata = {}
    if unique_document_ids:
        from sqlalchemy import select
        stmt = select(Document).where(Document.id.in_(list(unique_document_ids)))
        logging.info(f"Querying Postgres for metadata of {len(unique_document_ids)} documents.")
        result = await session.execute(stmt)
        docs = result.scalars().all()
        for doc in docs:
            document_metadata[str(doc.id)] = {"file_path": doc.file_path, "title": doc.title}
        logging.info(f"Retrieved metadata for {len(document_metadata)} documents from Postgres.")

    for hit in search_result:
        doc_id_str = hit.payload.get("document_id")
        if doc_id_str and doc_id_str in document_metadata:
            sources.append({
                "document_id": doc_id_str,
                "file_path": document_metadata[doc_id_str]["file_path"],
                "title": document_metadata[doc_id_str]["title"],
                "text_snippet": hit.payload.get("content", "")
            })
        else:
            sources.append({
                "document_id": doc_id_str if doc_id_str else "Unknown",
                "file_path": hit.payload.get("source", "Unknown Source"),
                "title": hit.payload.get("source", "Unknown Source"),
                "text_snippet": hit.payload.get("content", "")
            })
    logging.info(f"Prepared {len(sources)} source attributions.")

    load_dotenv()
    openai_api_key = os.getenv("OPENAI_API_KEY")

    if not openai_api_key:
        logging.error("OpenAI API key not found in environment variables.")
        raise HTTPException(status_code=500, detail="OpenAI API key not found in environment variables.")

    client = openai.OpenAI(api_key=openai_api_key)

    try:
        if context:
            messages = [
                {"role": "system", "content": "You are an intelligent and helpful assistant. Your primary goal is to answer questions accurately and concisely based *only* on the provided context. If the answer is not present in the context, state that you don't have enough information from the provided context. Do not make up answers."},
                {"role": "user", "content": f"Using the following context, answer the user's question. Be thorough but succinct. If the context does not contain the answer, state that you cannot answer based on the provided information. Do not introduce information from outside the context.\n\nContext:\n{context}\n\nQuestion: {rag_query.user_query}\n\nAnswer:"}
            ]
            logging.info("Sending contextual query to OpenAI LLM.")
        else:
            messages = [
                {"role": "system", "content": "You are an intelligent and helpful assistant."},
                {"role": "user", "content": f"I could not find relevant information in the knowledge base for your query: \"{rag_query.user_query}\". Please rephrase your question or try a different query. If you still want an answer, please provide more context or let me know if I should use my general knowledge."}
            ]
            logging.warning("No context found for the query, sending a general message to OpenAI LLM.")

        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=messages,
            max_tokens=500
        )
        llm_response = response.choices[0].message.content
        logging.info("Received response from OpenAI LLM.")
    except Exception as e:
        logging.error(f"OpenAI API call failed: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"OpenAI API call failed: {e}")

    return {
        "response": llm_response,
        "sources": sources,
        "context_snippets": [hit.payload.get("content", "") for hit in search_result]
    }