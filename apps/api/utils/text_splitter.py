# Text splitter utility

from typing import List

class RecursiveCharacterTextSplitter:
    """Splits text into chunks recursively using a list of separators."""

    def __init__(self, separators: List[str] = None, chunk_size: int = 1000, chunk_overlap: int = 0):
        """Initialize the splitter.

        Args:
            separators: A list of strings to split by, in order of priority.
                        Defaults to ["\n\n", "\n", ". ", " ", ""]
            chunk_size: The maximum size of each chunk.
            chunk_overlap: The number of characters to overlap between chunks.
        """
        self.separators = separators if separators is not None else ["\n\n", "\n", ". ", " ", ""]
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap

    from typing import List, Tuple

    # ... (rest of the class remains the same)

    def split_text(self, text: str) -> List[Tuple[str, int]]:
        """Splits the given text into chunks and returns them with their index."""
        chunks = self._split_text(text, self.separators)
        return [(chunk, i) for i, chunk in enumerate(chunks)]

    def _split_text(self, text: str, separators: List[str]) -> List[str]:
        """Recursively splits text by separators."""
        final_chunks = []
        for separator in separators:
            chunks = []
            for chunk in text.split(separator):
                if chunk:
                    chunks.extend(self._split_chunk(chunk, separator))
            text = separator.join(chunks)
            if len(text.split(separator)) <= 1:
                break # Avoid splitting by less important separators if already split

        # If no separators were effective, split by chunk size
        if not final_chunks and text:
            final_chunks.extend(self._split_chunk(text))

        return final_chunks

    def _split_chunk(self, text: str, current_separator: str = "") -> List[str]:
        """Splits a single chunk if it exceeds chunk_size."""
        if len(text) <= self.chunk_size:
            return [text]

        # Try to split at the most effective separator within the chunk size
        split_index = -1
        for sep in self.separators:
            potential_index = text.rfind(sep, 0, self.chunk_size)
            if potential_index != -1:
                split_index = potential_index + len(sep)
                break

        # If no suitable separator found, split at chunk_size
        if split_index == -1:
            split_index = self.chunk_size

        chunk1 = text[:split_index]
        chunk2 = text[split_index:]

        # Handle overlap for the next chunk
        overlap_chunk2 = chunk2
        if self.chunk_overlap > 0 and len(chunk2) > self.chunk_overlap:
            overlap_chunk2 = chunk2[:self.chunk_overlap]

        return [chunk1] + self._split_chunk(chunk2, current_separator)
