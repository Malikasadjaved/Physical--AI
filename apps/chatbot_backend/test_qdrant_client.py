import os
from dotenv import load_dotenv
from qdrant_client import QdrantClient
from qdrant_client.models import PointStruct, Distance, VectorParams

load_dotenv()

QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")

COLLECTION_NAME = "book_content"

def test_qdrant_client():
    print("Starting Qdrant client test...")
    print(f"QDRANT_URL: {QDRANT_URL}")
    print(f"QDRANT_API_KEY: {'*' * len(QDRANT_API_KEY) if QDRANT_API_KEY else 'None'}")

    try:
        qdrant_client = QdrantClient(
            url=QDRANT_URL,
            api_key=QDRANT_API_KEY,
        )
        print(f"QdrantClient object created: {qdrant_client}")
        print(f"Type of qdrant_client: {type(qdrant_client)}")
        print(f"Methods available on qdrant_client (first 20): {dir(qdrant_client)[:20]}")

        # Test get_collections (a basic method that should always exist)
        collections = qdrant_client.get_collections()
        print(f"Successfully retrieved collections: {[c.name for c in collections.collections]}")

        # Try to call search (this is where the error occurs in FastAPI)
        print(f"Attempting to call 'search' on QdrantClient...")
        # To call search, we need a dummy vector and a collection to exist
        # We'll use the 'book_content' collection as it should have been created by ingestion.py

        # First, ensure collection exists and get vector size
        try:
            collection_info = qdrant_client.get_collection(collection_name=COLLECTION_NAME)
            vector_size = collection_info.config.params.vectors.size
            print(f"Collection '{COLLECTION_NAME}' exists with vector size: {vector_size}")
        except Exception as e:
            print(f"Collection '{COLLECTION_NAME}' does not exist or error getting info: {e}")
            print("Please run ingestion.py first to create the collection.")
            return

        dummy_query_vector = [0.1] * vector_size # Create a dummy vector of the correct size

        # Perform a dummy search
        search_result = qdrant_client.search(
            collection_name=COLLECTION_NAME,
            query_vector=dummy_query_vector,
            limit=1,
            with_payload=True,
            with_vectors=False
        )
        print(f"Successfully called 'search'. Found {len(search_result)} results.")
        if search_result:
            print(f"First search result payload: {search_result[0].payload}")

    except Exception as e:
        print(f"An error occurred during Qdrant client test: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_qdrant_client()
