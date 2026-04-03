# ResumeGenie ATS Backend

## What this demo includes

- Job-specific ATS scoring for PDF resumes
- Public-data training pipeline with a local seed dataset
- Recruiter-feedback ingestion path through `backend/data/recruiter_feedback.csv`
- Flask backend with `/analyze` and `/health`
- Rule-based feedback plus optional LLM feedback if `OPENAI_API_KEY` is set

## Public datasets used by the training pipeline

- `ranaatef/Resume-Screening-Dataset` on Hugging Face

## Add recruiter-labeled data

Create `backend/data/recruiter_feedback.csv` using the same columns as:

`resume_text,job_description,label,recruiter_notes,role`

Use `label=1` for shortlisted matches and `label=0` for rejected matches.

## Run locally

1. `python -m venv .venv`
2. `.venv\Scripts\activate`
3. `pip install -r requirements.txt`
4. `pip install -r requirements-train.txt`
5. `pip install datasets`
6. `python -m backend.training.train_model`
7. `python -m backend.app.main`

## Optional LLM feedback

Set `OPENAI_API_KEY` and `ATS_LLM_ENABLED=true`. If you use a non-default compatible endpoint, also set `ATS_LLM_BASE_URL`.

## Notes

- The API can run without a trained artifact and will fall back to heuristic scoring.
- Public Hugging Face dataset loading is optional. If `datasets` is not installed or the network is unavailable, training still works with the local seed dataset and any recruiter feedback CSV you add.
