from __future__ import annotations

import re
from collections import Counter


KNOWN_SKILLS = {
    "python",
    "java",
    "javascript",
    "typescript",
    "react",
    "node.js",
    "node",
    "sql",
    "postgresql",
    "mysql",
    "mongodb",
    "aws",
    "azure",
    "gcp",
    "docker",
    "kubernetes",
    "tensorflow",
    "pytorch",
    "machine learning",
    "deep learning",
    "nlp",
    "data analysis",
    "power bi",
    "tableau",
    "excel",
    "git",
    "ci/cd",
    "fastapi",
    "flask",
    "django",
    "html",
    "css",
    "tailwind",
    "rest api",
    "graphql",
    "linux",
}

SECTION_PATTERNS = {
    "summary": re.compile(r"\b(summary|profile|objective)\b", re.IGNORECASE),
    "skills": re.compile(r"\b(skills|technical skills|core competencies)\b", re.IGNORECASE),
    "experience": re.compile(r"\b(experience|employment|work history)\b", re.IGNORECASE),
    "education": re.compile(r"\b(education|academic background)\b", re.IGNORECASE),
    "projects": re.compile(r"\b(projects|project experience)\b", re.IGNORECASE),
    "certifications": re.compile(r"\b(certifications|licenses)\b", re.IGNORECASE),
}

DEGREE_PATTERNS = [
    re.compile(r"\b(b\.?tech|bachelor|b\.?e\.?|bsc|b\.?sc\.?)\b", re.IGNORECASE),
    re.compile(r"\b(m\.?tech|master|msc|m\.?sc\.?|mba)\b", re.IGNORECASE),
    re.compile(r"\b(phd|doctorate)\b", re.IGNORECASE),
]


def normalize_text(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip()


def extract_skills(text: str) -> list[str]:
    lowered = f" {normalize_text(text).lower()} "
    matches = []
    for skill in KNOWN_SKILLS:
        pattern = re.escape(skill.lower())
        if re.search(rf"(?<!\w){pattern}(?!\w)", lowered):
            matches.append(skill)
    return sorted(set(matches))


def detect_sections(text: str) -> dict[str, bool]:
    return {section: bool(pattern.search(text)) for section, pattern in SECTION_PATTERNS.items()}


def estimate_experience_years(text: str) -> float:
    explicit_matches = re.findall(r"(\d+(?:\.\d+)?)\+?\s+years", text, re.IGNORECASE)
    if explicit_matches:
        return max(float(value) for value in explicit_matches)

    year_mentions = re.findall(r"\b(20\d{2}|19\d{2})\b", text)
    if len(year_mentions) >= 2:
        years = sorted(int(year) for year in year_mentions)
        span = years[-1] - years[0]
        return float(max(span, 0))

    return 0.0


def detect_degrees(text: str) -> list[str]:
    found = []
    for pattern in DEGREE_PATTERNS:
        match = pattern.search(text)
        if match:
            found.append(match.group(0))
    return found


def count_quantified_achievements(text: str) -> int:
    matches = re.findall(r"(\d+%|\$\d+|\d+\+|\d+\s+(?:users|clients|projects|engineers|people))", text, re.IGNORECASE)
    return len(matches)


def top_keywords(text: str, limit: int = 12) -> list[str]:
    tokens = re.findall(r"[a-zA-Z][a-zA-Z+\-/#.]{2,}", text.lower())
    stopwords = {
        "with",
        "that",
        "from",
        "have",
        "will",
        "your",
        "this",
        "into",
        "using",
        "years",
        "experience",
        "resume",
        "description",
        "role",
        "work",
        "team",
    }
    counts = Counter(token for token in tokens if token not in stopwords)
    return [token for token, _ in counts.most_common(limit)]
