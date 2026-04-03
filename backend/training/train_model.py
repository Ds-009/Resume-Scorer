from __future__ import annotations

from pathlib import Path

import joblib
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, f1_score
from sklearn.model_selection import train_test_split

from ..app.config import MODEL_DIR, settings
from .datasets import build_training_frame
from .preprocess import prepare_training_frame


def train() -> Path:
    data = prepare_training_frame(build_training_frame(include_public=True))
    if len(data) < 4:
        raise RuntimeError("Training dataset is too small. Add public data or recruiter_feedback.csv.")

    train_df, valid_df = train_test_split(
        data,
        test_size=0.3,
        random_state=42,
        stratify=data["label"],
    )

    text_vectorizer = TfidfVectorizer(ngram_range=(1, 2), max_features=4000, min_df=1)
    skill_vectorizer = TfidfVectorizer(token_pattern=r"[^,]+")

    train_text = text_vectorizer.fit_transform(train_df["combined_text"])
    valid_text = text_vectorizer.transform(valid_df["combined_text"])

    train_skill = skill_vectorizer.fit_transform(train_df["jd_skills"].map(",".join))
    valid_skill = skill_vectorizer.transform(valid_df["jd_skills"].map(",".join))

    x_train = np.hstack([train_text.toarray(), train_skill.toarray()])
    x_valid = np.hstack([valid_text.toarray(), valid_skill.toarray()])
    y_train = train_df["label"].to_numpy()
    y_valid = valid_df["label"].to_numpy()

    classifier = LogisticRegression(max_iter=2000, class_weight="balanced")
    classifier.fit(x_train, y_train)

    predictions = classifier.predict(x_valid)
    accuracy = float(accuracy_score(y_valid, predictions))
    f1 = float(f1_score(y_valid, predictions))

    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    model_path = settings.model_path
    joblib.dump(
        {
            "classifier": classifier,
            "vectorizer": text_vectorizer,
            "skill_vectorizer": skill_vectorizer,
            "metadata": {
                "dataset_name": "public+higher-trust-local-seed+recruiter",
                "train_samples": int(len(train_df)),
                "validation_samples": int(len(valid_df)),
                "validation_accuracy": accuracy,
                "validation_f1": f1,
            },
        },
        model_path,
    )

    report_path = MODEL_DIR / "training_report.txt"
    report_path.write_text(
        "\n".join(
            [
                f"Accuracy: {accuracy:.4f}",
                f"F1: {f1:.4f}",
                "",
                classification_report(y_valid, predictions, zero_division=0),
            ]
        ),
        encoding="utf-8",
    )

    print(f"Model saved to {model_path}")
    print(f"Accuracy: {accuracy:.4f}")
    print(f"F1: {f1:.4f}")
    return model_path


if __name__ == "__main__":
    train()
