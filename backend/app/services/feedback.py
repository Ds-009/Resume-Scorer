from __future__ import annotations

from .extractors import count_quantified_achievements, detect_sections


def score_to_category(score: int) -> str:
    if score >= 85:
        return "Excellent"
    if score >= 70:
        return "Good"
    if score >= 55:
        return "Average"
    if score >= 40:
        return "Bad"
    return "Very Bad"


def build_feedback(*, resume_text: str, job_description: str, matched_skills: list[str], missing_skills: list[str], score: int) -> tuple[list[str], list[str], list[dict[str, str]]]:
    sections = detect_sections(resume_text)
    quantified_count = count_quantified_achievements(resume_text)

    strengths = []
    improvements = []
    highlights = []

    if matched_skills:
        strengths.append(f"Matched {len(matched_skills)} relevant job skills: {', '.join(matched_skills[:6])}.")
        highlights.append(
            {
                "label": "Skill Alignment",
                "status": "strong" if len(matched_skills) >= 5 else "needs_improvement",
                "detail": f"Found {len(matched_skills)} overlapping skills with the job description.",
            }
        )

    if sections.get("experience"):
        strengths.append("Work experience section was detected, which helps ATS parsers understand your background.")
        highlights.append(
            {
                "label": "Experience Section",
                "status": "strong",
                "detail": "The resume includes an experience section.",
            }
        )
    else:
        improvements.append("Add a clearly labeled Experience section so ATS parsers can map your background faster.")
        highlights.append(
            {
                "label": "Experience Section",
                "status": "weak",
                "detail": "No explicit experience heading was detected.",
            }
        )

    if quantified_count > 0:
        strengths.append("Quantified achievements were detected, which improves recruiter confidence.")
        highlights.append(
            {
                "label": "Impact Metrics",
                "status": "strong",
                "detail": f"Detected {quantified_count} quantified achievements.",
            }
        )
    else:
        improvements.append("Add quantified achievements such as percentages, savings, or project impact.")
        highlights.append(
            {
                "label": "Impact Metrics",
                "status": "weak",
                "detail": "No quantified achievement patterns were detected.",
            }
        )

    if missing_skills:
        improvements.append(f"Add evidence for these JD keywords where applicable: {', '.join(missing_skills[:8])}.")
        highlights.append(
            {
                "label": "Keyword Gaps",
                "status": "weak" if len(missing_skills) > 5 else "needs_improvement",
                "detail": f"Missing {len(missing_skills)} notable job-description skills.",
            }
        )
    else:
        strengths.append("No major skill gaps were detected against the current job description.")
        highlights.append(
            {
                "label": "Keyword Gaps",
                "status": "strong",
                "detail": "Core job-description skills were covered.",
            }
        )

    if job_description.strip():
        strengths.append("The score was generated job-specifically against the provided description.")
    else:
        improvements.append("Paste the target job description to convert this into a role-specific ATS score.")

    if score < 70:
        improvements.append("Tighten bullet points around role-specific tools, outcomes, and action verbs.")

    return strengths[:4], improvements[:5], highlights
