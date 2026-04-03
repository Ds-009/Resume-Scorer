import os
from dataclasses import dataclass
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[2]
MODEL_DIR = ROOT_DIR / "backend" / "models"
DATA_DIR = ROOT_DIR / "backend" / "data"
TRAINING_DIR = ROOT_DIR / "backend" / "training"


@dataclass(slots=True)
class Settings:
    app_name: str = "ResumeGenie ATS API"
    model_path: Path = MODEL_DIR / "ats_model.joblib"
    sentence_model_name: str = "sentence-transformers/all-MiniLM-L6-v2"
    llm_enabled: bool = os.getenv("ATS_LLM_ENABLED", "false").lower() == "true"
    llm_provider: str = os.getenv("ATS_LLM_PROVIDER", "openai-compatible")
    llm_model: str = os.getenv("ATS_LLM_MODEL", "gpt-4.1-mini")
    llm_base_url: str = os.getenv("ATS_LLM_BASE_URL", "https://api.openai.com/v1/responses")


settings = Settings()
