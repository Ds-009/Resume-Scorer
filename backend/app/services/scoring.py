from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

from ..config import settings
from .extractors import (
    count_quantified_achievements,
    detect_degrees,
    detect_sections,
    estimate_experience_years,
    extract_skills,
    normalize_text,
)
from .feedback import build_feedback, score_to_category
from .llm_feedback import generate_llm_feedback


@dataclass
class ATSArtifacts:
    classifier: object
    vectorizer: object
    skill_vectorizer: object
    metadata: dict


class ATSScorer:
    def __init__(self, model_path: Path | None = None) -> None:
        self.model_path = model_path or settings.model_path
        self.artifacts = self._load_artifacts()

    def _load_artifacts(self) -> ATSArtifacts | None:
        if not self.model_path.exists():
            return None
        import joblib

        raw = joblib.load(self.model_path)
        return ATSArtifacts(
            classifier=raw["classifier"],
            vectorizer=raw["vectorizer"],
            skill_vectorizer=raw["skill_vectorizer"],
            metadata=raw["metadata"],
        )

    def _heuristic_score(self, *, resume_text: str, job_description: str, matched_skills: list[str], missing_skills: list[str]) -> int:
        sections = detect_sections(resume_text)
        experience_years = estimate_experience_years(resume_text)
        quantified_count = count_quantified_achievements(resume_text)
        degree_bonus = 5 if detect_degrees(resume_text) else 0
        section_bonus = 10 if sections.get("skills") and sections.get("experience") else 4
        keyword_score = min(len(matched_skills) * 6, 32)
        gap_penalty = min(len(missing_skills) * 3, 18)
        experience_bonus = min(int(experience_years * 2), 12)
        quantified_bonus = min(quantified_count * 3, 12)
        jd_bonus = 10 if job_description.strip() else 0
        score = 30 + keyword_score + section_bonus + experience_bonus + quantified_bonus + degree_bonus + jd_bonus - gap_penalty
        return max(0, min(100, score))

    def _model_score(self, *, resume_text: str, job_description: str) -> tuple[int, dict[str, str | float | int | None]]:
        if not self.artifacts:
            return 0, {"mode": "heuristic-fallback", "dataset": None}

        import numpy as np

        combined_text = normalize_text(f"resume: {resume_text}\njob: {job_description}")
        jd_skills = extract_skills(job_description)
        text_vector = self.artifacts.vectorizer.transform([combined_text])
        overlap_vector = self.artifacts.skill_vectorizer.transform([",".join(jd_skills)])
        feature_vector = np.hstack([text_vector.toarray(), overlap_vector.toarray()])
        probability = float(self.artifacts.classifier.predict_proba(feature_vector)[0][1])
        score = int(round(probability * 100))
        metadata = {
            "mode": "trained-model",
            "dataset": self.artifacts.metadata.get("dataset_name"),
            "train_samples": self.artifacts.metadata.get("train_samples"),
            "validation_f1": self.artifacts.metadata.get("validation_f1"),
        }
        return score, metadata

    def analyze(self, *, file_name: str, resume_text: str, job_description: str) -> dict:
        resume_skills = extract_skills(resume_text)
        jd_skills = extract_skills(job_description)
        matched_skills = sorted(set(resume_skills) & set(jd_skills))
        missing_skills = sorted(set(jd_skills) - set(resume_skills))

        model_score, metadata = self._model_score(resume_text=resume_text, job_description=job_description)
        if metadata["mode"] == "trained-model":
            score = int(round((model_score * 0.55) + (self._heuristic_score(
                resume_text=resume_text,
                job_description=job_description,
                matched_skills=matched_skills,
                missing_skills=missing_skills,
            ) * 0.45)))
        else:
            score = self._heuristic_score(
                resume_text=resume_text,
                job_description=job_description,
                matched_skills=matched_skills,
                missing_skills=missing_skills,
            )

        category = score_to_category(score)
        strengths, improvements, highlights = build_feedback(
            resume_text=resume_text,
            job_description=job_description,
            matched_skills=matched_skills,
            missing_skills=missing_skills,
            score=score,
        )
        llm_feedback = generate_llm_feedback(
            score=score,
            category=category,
            matched_skills=matched_skills,
            missing_skills=missing_skills,
            improvements=improvements,
        )

        return {
            "file_name": file_name,
            "score": score,
            "category": category,
            "role_match_label": "Job-specific ATS analysis" if job_description.strip() else "Generic fallback analysis",
            "matched_skills": matched_skills,
            "missing_skills": missing_skills,
            "strengths": strengths,
            "improvements": improvements,
            "highlights": highlights,
            "llm_feedback": llm_feedback,
            "model_metadata": metadata,
        }
