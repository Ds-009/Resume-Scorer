from __future__ import annotations

import pandas as pd

from ..app.services.extractors import (
    count_quantified_achievements,
    detect_degrees,
    detect_sections,
    estimate_experience_years,
    extract_skills,
    normalize_text,
)


def prepare_training_frame(frame: pd.DataFrame) -> pd.DataFrame:
    dataset = frame.copy()
    dataset["resume_text"] = dataset["resume_text"].map(normalize_text)
    dataset["job_description"] = dataset["job_description"].map(normalize_text)
    dataset["combined_text"] = dataset.apply(
        lambda row: f"resume: {row['resume_text']}\njob: {row['job_description']}",
        axis=1,
    )
    dataset["resume_skills"] = dataset["resume_text"].map(extract_skills)
    dataset["jd_skills"] = dataset["job_description"].map(extract_skills)
    dataset["skill_overlap"] = dataset.apply(
        lambda row: len(set(row["resume_skills"]) & set(row["jd_skills"])),
        axis=1,
    )
    dataset["missing_skill_count"] = dataset.apply(
        lambda row: len(set(row["jd_skills"]) - set(row["resume_skills"])),
        axis=1,
    )
    dataset["experience_years"] = dataset["resume_text"].map(estimate_experience_years)
    dataset["quantified_achievements"] = dataset["resume_text"].map(count_quantified_achievements)
    dataset["degree_count"] = dataset["resume_text"].map(lambda text: len(detect_degrees(text)))
    dataset["section_count"] = dataset["resume_text"].map(lambda text: sum(detect_sections(text).values()))
    return dataset
