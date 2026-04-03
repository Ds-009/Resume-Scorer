from __future__ import annotations

import json
from pathlib import Path

import pandas as pd

from ..app.config import DATA_DIR, TRAINING_DIR


PUBLIC_DATASETS = [
    {
        "name": "resume_screening_hf",
        "loader": "ranaatef/Resume-Screening-Dataset",
        "split": "train",
        "description": "Resume, job description, decision, and reason labels for screening.",
    },
]


def load_public_datasets() -> pd.DataFrame:
    from datasets import load_dataset

    records: list[dict] = []
    for dataset_info in PUBLIC_DATASETS:
        dataset = load_dataset(dataset_info["loader"], split=dataset_info["split"])
        for row in dataset:
            records.append(_normalize_row(row, dataset_info["name"]))
    return pd.DataFrame(records).dropna(subset=["resume_text", "job_description", "label"])


def load_local_seed_dataset() -> pd.DataFrame:
    path = TRAINING_DIR / "sample_training_data.jsonl"
    rows = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
    return pd.DataFrame(rows)


def load_recruiter_dataset() -> pd.DataFrame:
    path = DATA_DIR / "recruiter_feedback.csv"
    if not path.exists():
        return pd.DataFrame(columns=["resume_text", "job_description", "label", "source", "role"])
    frame = pd.read_csv(path)
    frame["source"] = "recruiter_feedback"
    return frame


def build_training_frame(include_public: bool = True) -> pd.DataFrame:
    frames = [load_local_seed_dataset(), load_recruiter_dataset()]
    if include_public:
        try:
            frames.insert(0, load_public_datasets())
        except Exception:
            pass

    data = pd.concat(frames, ignore_index=True)
    data["resume_text"] = data["resume_text"].fillna("")
    data["job_description"] = data["job_description"].fillna("")
    data["label"] = data["label"].astype(int)
    return data[(data["resume_text"] != "") & (data["job_description"] != "")]


def _normalize_row(row: dict, source_name: str) -> dict:
    row_lower = {str(key).lower(): value for key, value in row.items()}
    resume_text = row_lower.get("resume") or row_lower.get("resume_text") or row_lower.get("candidate_resume")
    job_description = row_lower.get("job_description") or row_lower.get("job description") or row_lower.get("jd")
    decision = row_lower.get("decision") or row_lower.get("label") or row_lower.get("score")
    role = row_lower.get("role") or row_lower.get("job_role") or row_lower.get("category")

    if isinstance(decision, str):
        decision_normalized = decision.strip().lower()
        label = 1 if decision_normalized in {"select", "selected", "shortlisted", "yes", "match", "good", "accept"} else 0
    elif decision is None:
        label = None
    else:
        label = int(float(decision) >= 0.5)

    return {
        "resume_text": resume_text,
        "job_description": job_description,
        "label": label,
        "role": role,
        "source": source_name,
    }
