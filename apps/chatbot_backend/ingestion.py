import os
import glob
from dotenv import load_dotenv
from qdrant_client import QdrantClient, models
from openai import OpenAI
import tiktoken
import markdown
import re

load_dotenv()

QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

client = OpenAI(api_key=OPENAI_API_KEY)
qdrant_client = QdrantClient(
    url=QDRANT_URL,
    api_key=QDRANT_API_KEY,
)

COLLECTION_NAME = "book_content"
EMBEDDING_MODEL = "text-embedding-ada-002"
MAX_TOKENS = 1000

def get_text_chunks(text, max_tokens=MAX_TOKENS):
    """
    Splits text into chunks of a maximum number of tokens.
    """
    tokenizer = tiktoken.encoding_for_model("gpt-3.5-turbo")
    tokens = tokenizer.encode(text)
    chunks = []
    for i in range(0, len(tokens), max_tokens):
        chunk = tokens[i:i + max_tokens]
        chunks.append(tokenizer.decode(chunk))
    return chunks

def read_and_process_markdown(file_path):
    """
    Reads a Markdown file, converts it to plain text, and extracts chunks.
    """
    with open(file_path, "r", encoding="utf-8") as f:
        md_content = f.read()

    # Convert markdown to plain text
    html = markdown.markdown(md_content)
    plain_text = re.sub(r'<[^>]+>', '', html) # Remove HTML tags

    # Clean up extra newlines and spaces
    plain_text = re.sub(r'\n+', '\n', plain_text).strip()
    plain_text = re.sub(r' +', ' ', plain_text).strip()

    chunks = get_text_chunks(plain_text)
    return [{"content": chunk, "source": file_path} for chunk in chunks]

def generate_embeddings(text):
    """
    Generates embeddings for a given text using OpenAI.
    """
    response = client.embeddings.create(
        input=text,
        model=EMBEDDING_MODEL
    )
    return response.data[0].embedding

def upload_to_qdrant(chunks_with_metadata):
    """
    Uploads text chunks and their embeddings to Qdrant.
    """
    points = []
    for i, chunk_data in enumerate(chunks_with_metadata):
        content = chunk_data["content"]
        source = chunk_data["source"]
        embedding = generate_embeddings(content)
        points.append(
            models.PointStruct(
                id=i, # Qdrant automatically assigns if not provided, but here we'll use a simple index
                vector=embedding,
                payload={"content": content, "source": source}
            )
        )

    qdrant_client.recreate_collection(
        collection_name=COLLECTION_NAME,
        vectors_config=models.VectorParams(size=len(points[0].vector), distance=models.Distance.COSINE),
    )

    qdrant_client.upload_points(
        collection_name=COLLECTION_NAME,
        points=points
    )
    print(f"Uploaded {len(points)} points to Qdrant collection '{COLLECTION_NAME}'")

def main():
    docs_path = "apps/textbook/docs/**/*.md*"
    blog_path = "apps/textbook/blog/**/*.md*"

    all_chunks_with_metadata = []

    print("Processing Docusaurus documentation files...")
    for file_path in glob.glob(docs_path, recursive=True):
        print(f"Reading {file_path}")
        all_chunks_with_metadata.extend(read_and_process_markdown(file_path))

    print("Processing Docusaurus blog files...")
    for file_path in glob.glob(blog_path, recursive=True):
        print(f"Reading {file_path}")
        all_chunks_with_metadata.extend(read_and_process_markdown(file_path))

    if all_chunks_with_metadata:
        upload_to_qdrant(all_chunks_with_metadata)
    else:
        print("No content found to upload.")

if __name__ == "__main__":
    main()
