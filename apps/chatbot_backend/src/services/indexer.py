"""
Document Indexer for Docusaurus Content
Scans markdown files and indexes them into Qdrant
"""
import os
import logging
import re
from pathlib import Path
from typing import List, Dict

from .rag_service import get_rag_service

logger = logging.getLogger(__name__)


class DocumentIndexer:
    """Indexes Docusaurus markdown files into vector database"""

    def __init__(self, docs_path: str, language: str = "en"):
        self.docs_path = Path(docs_path)
        self.language = language
        self.rag_service = get_rag_service()

    def _extract_frontmatter(self, content: str) -> tuple[Dict, str]:
        """Extract YAML frontmatter and content from markdown"""
        frontmatter = {}
        body = content

        # Check for frontmatter
        if content.startswith("---"):
            parts = content.split("---", 2)
            if len(parts) >= 3:
                # Parse frontmatter (simple key: value parsing)
                fm_text = parts[1].strip()
                for line in fm_text.split("\n"):
                    if ":" in line:
                        key, value = line.split(":", 1)
                        frontmatter[key.strip()] = value.strip()

                body = parts[2].strip()

        return frontmatter, body

    def _chunk_content(self, content: str, chunk_size: int = 1000) -> List[str]:
        """Split content into chunks for indexing"""
        # Split by paragraphs first
        paragraphs = re.split(r'\n\s*\n', content)

        chunks = []
        current_chunk = ""

        for para in paragraphs:
            para = para.strip()
            if not para:
                continue

            # If adding this paragraph exceeds chunk size, save current chunk
            if len(current_chunk) + len(para) > chunk_size and current_chunk:
                chunks.append(current_chunk.strip())
                current_chunk = para
            else:
                if current_chunk:
                    current_chunk += "\n\n" + para
                else:
                    current_chunk = para

        # Add remaining chunk
        if current_chunk:
            chunks.append(current_chunk.strip())

        return chunks

    def index_file(self, file_path: Path):
        """Index a single markdown file"""
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()

            # Extract frontmatter and body
            frontmatter, body = self._extract_frontmatter(content)

            # Get relative path for doc_id
            rel_path = file_path.relative_to(self.docs_path.parent)
            doc_id_base = str(rel_path).replace("\\", "/")

            # Extract title
            title = frontmatter.get('title', file_path.stem)
            module = self._extract_module(rel_path)

            # Chunk the content
            chunks = self._chunk_content(body)

            logger.info(f"Indexing {doc_id_base}: {len(chunks)} chunks")

            # Index each chunk
            for i, chunk in enumerate(chunks):
                doc_id = f"{doc_id_base}#chunk{i}"

                metadata = {
                    "file_path": doc_id_base,
                    "title": title,
                    "module": module,
                    "chunk_index": i,
                    "total_chunks": len(chunks),
                    "language": self.language,
                    **frontmatter
                }

                # Index into Qdrant
                self.rag_service.index_document(doc_id, chunk, metadata)

            logger.info(f"Successfully indexed: {doc_id_base}")
        except Exception as e:
            logger.error(f"Error indexing {file_path}: {e}")

    def _extract_module(self, path: Path) -> str:
        """Extract module name from path"""
        parts = path.parts
        if "module1" in parts:
            return "Module 1: ROS 2"
        elif "module2" in parts:
            return "Module 2: Gazebo & Unity"
        elif "module3" in parts:
            return "Module 3: NVIDIA Isaac"
        elif "module4" in parts:
            return "Module 4: VLA"
        else:
            return "General"

    def index_all_documents(self):
        """Index all markdown files in the docs directory"""
        if not self.docs_path.exists():
            logger.error(f"Docs path does not exist: {self.docs_path}")
            return

        markdown_files = list(self.docs_path.rglob("*.md"))
        logger.info(f"Found {len(markdown_files)} markdown files to index")

        for md_file in markdown_files:
            # Skip certain files
            if any(skip in str(md_file) for skip in ['node_modules', 'build', '.docusaurus']):
                continue

            logger.info(f"Processing: {md_file}")
            self.index_file(md_file)

        logger.info("Indexing complete!")


def index_docusaurus_content():
    """Main function to index all Docusaurus content"""
    # Get the project root (assuming this script is in apps/chatbot_backend/src/services)
    current_dir = Path(__file__).parent
    project_root = current_dir.parent.parent.parent.parent

    # Index English content
    docs_path = project_root / "apps" / "textbook" / "docs"
    logger.info(f"Indexing English documents from: {docs_path}")
    indexer = DocumentIndexer(str(docs_path))
    indexer.index_all_documents()

    # Index Urdu content
    urdu_docs_path = project_root / "apps" / "textbook" / "i18n" / "ur" / "docusaurus-plugin-content-docs" / "current"
    if urdu_docs_path.exists():
        logger.info(f"Indexing Urdu documents from: {urdu_docs_path}")
        urdu_indexer = DocumentIndexer(str(urdu_docs_path), language="ur")
        urdu_indexer.index_all_documents()
    else:
        logger.warning(f"Urdu docs path does not exist: {urdu_docs_path}")


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    index_docusaurus_content()
