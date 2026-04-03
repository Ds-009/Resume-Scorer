from __future__ import annotations

from io import BytesIO

from pypdf import PdfReader

from .extractors import normalize_text


def extract_pdf_text(file_bytes: bytes) -> str:
    reader = PdfReader(BytesIO(file_bytes))
    pages = [page.extract_text() or "" for page in reader.pages]
    return normalize_text("\n".join(pages))
