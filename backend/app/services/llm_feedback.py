from __future__ import annotations

import json
import os
from urllib.error import URLError
from urllib.request import Request, urlopen

from ..config import settings


def generate_llm_feedback(*, score: int, category: str, matched_skills: list[str], missing_skills: list[str], improvements: list[str]) -> str | None:
    api_key = os.getenv("OPENAI_API_KEY")
    if not settings.llm_enabled or not api_key:
        return None

    prompt = (
        "You are an ATS resume coach. Provide concise, practical feedback in 4 to 6 sentences. "
        f"Score: {score}. Category: {category}. "
        f"Matched skills: {', '.join(matched_skills) or 'none'}. "
        f"Missing skills: {', '.join(missing_skills) or 'none'}. "
        f"Current improvement ideas: {'; '.join(improvements)}."
    )
    payload = {
        "model": settings.llm_model,
        "input": prompt,
    }
    request = Request(
        settings.llm_base_url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=20) as response:
            body = json.loads(response.read().decode("utf-8"))
    except URLError:
        return None

    if isinstance(body, dict) and body.get("output_text"):
        return str(body["output_text"]).strip()
    return None
