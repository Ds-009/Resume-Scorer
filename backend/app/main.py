from __future__ import annotations

from flask import Flask, jsonify, request
from flask_cors import CORS

from .config import settings
from .services.parsers import extract_pdf_text
from .services.scoring import ATSScorer


app = Flask(settings.app_name)
CORS(app, origins=["http://localhost:5173", "http://127.0.0.1:5173"])

scorer = ATSScorer()


@app.get("/health")
def health():
    return jsonify({"status": "ok"})


@app.post("/analyze")
def analyze_resume():
    resume = request.files.get("resume")
    job_description = request.form.get("job_description", "")

    if resume is None:
        return jsonify({"detail": "Resume upload is required."}), 400

    if resume.mimetype not in {"application/pdf", "application/octet-stream"}:
        return jsonify({"detail": "Only PDF resumes are supported in this demo."}), 400

    contents = resume.read()
    resume_text = extract_pdf_text(contents)
    if not resume_text.strip():
        return jsonify({"detail": "Could not extract text from the uploaded PDF."}), 400

    result = scorer.analyze(
        file_name=resume.filename or "resume.pdf",
        resume_text=resume_text,
        job_description=job_description,
    )
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True, port=8000)
