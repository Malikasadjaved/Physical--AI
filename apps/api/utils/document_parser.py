# Utility functions for document parsing

from typing import List, Dict, Any
import markdown
from bs4 import BeautifulSoup
import docx
import pypdf

def parse_txt(file_path: str) -> str:
    """Parses a .txt file and returns its content."""
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def parse_md(file_path: str) -> str:
    """Parses a .md file and returns its content."""
    # Markdown files are essentially text, but we can use markdown library for consistency
    return parse_txt(file_path)

def parse_html(file_path: str) -> str:
    """Parses an .html file and returns its text content."""
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f, 'lxml')
        return soup.get_text()

def parse_docx(file_path: str) -> str:
    """Parses a .docx file and returns its text content."""
    doc = docx.Document(file_path)
    full_text = []
    for para in doc.paragraphs:
        full_text.append(para.text)
    return '\n'.join(full_text)

def parse_pdf(file_path: str) -> str:
    """Parses a .pdf file and returns its text content."""
    reader = pypdf.PdfReader(file_path)
    full_text = []
    for page in reader.pages:
        full_text.append(page.extract_text())
    return '\n'.join(full_text)

# Mapping of file extensions to parsing functions
PARSER_MAP = {
    '.txt': parse_txt,
    '.md': parse_md,
    '.html': parse_html,
    '.docx': parse_docx,
    '.pdf': parse_pdf,
}
