import { useState } from "react";
import { FiRefreshCw } from "react-icons/fi";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

const ResumeAnalyzer = () => {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [industry, setIndustry] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFileUpload = (event) => {
    setResume(event.target.files[0] || null);
    setAnalysisResult(null);
    setErrorMessage("");
  };

  const handleAnalyze = async () => {
    if (!resume) {
      alert("Please upload a resume to analyze.");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please paste the target job description for a job-specific ATS score.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    setAnalysisResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("job_description", jobDescription);

      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        throw new Error(errorPayload.detail || "Failed to analyze the resume.");
      }

      const result = await response.json();
      setAnalysisResult({
        ...result,
        industry: industry || "Job-specific",
      });
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong while contacting the ATS API.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    setResume(null);
    setJobDescription("");
    setIndustry("");
    setAnalysisResult(null);
    setErrorMessage("");
    setIsLoading(false);

    const fileInput = document.getElementById("resumeInput");
    if (fileInput) {
      fileInput.value = "";
    }
  };

  return (
    <div className="mt-20 flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-blue-300 to-indigo-600 p-6">
      <h1 className="mb-6 text-3xl font-bold text-white">Analyze Your Resume</h1>

      <div className="relative w-full max-w-lg rounded-lg bg-white p-8 shadow-xl">
        <button
          onClick={handleRefresh}
          className="absolute top-4 right-4 text-xl text-gray-600 hover:text-blue-600"
          title="Refresh"
        >
          <FiRefreshCw />
        </button>

        <label className="mb-2 block font-semibold text-black">Upload Resume (PDF only)</label>
        <div className="flex items-center space-x-4">
          <label className="cursor-pointer rounded-full bg-blue-500 px-4 py-2 font-medium text-white transition hover:bg-blue-600">
            Choose File
            <input
              type="file"
              id="resumeInput"
              accept=".pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          <span className="text-gray-600">{resume ? resume.name : "No file chosen"}</span>
        </div>

        <label className="mt-4 mb-2 block font-semibold text-black">Select Industry</label>
        <select
          className="w-full rounded-md border p-2 text-black"
          value={industry}
          onChange={(event) => setIndustry(event.target.value)}
        >
          <option value="">Select an Industry</option>
          <option value="Technology">Technology</option>
          <option value="Finance">Finance</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Marketing">Marketing</option>
          <option value="Education">Education</option>
          <option value="Others">Others</option>
        </select>

        <label className="mt-4 mb-2 block font-semibold text-black">Job Description</label>
        <textarea
          placeholder="Paste the job description here..."
          className="h-32 w-full rounded-md border p-2 text-black"
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
        />

        <button
          className="mt-6 w-full rounded-md bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
          onClick={handleAnalyze}
          disabled={isLoading}
        >
          {isLoading ? "Analyzing Resume..." : "Analyze Resume"}
        </button>

        {errorMessage && (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {analysisResult && (
          <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-5">
            <h2 className="text-xl font-bold text-blue-900">Analysis Summary</h2>
            <p className="mt-3 text-sm text-gray-700">
              File: <span className="font-semibold">{analysisResult.file_name}</span>
            </p>
            <p className="mt-1 text-sm text-gray-700">
              Industry: <span className="font-semibold">{analysisResult.industry}</span>
            </p>
            <p className="mt-1 text-sm text-gray-700">
              Review Mode: <span className="font-semibold">{analysisResult.role_match_label}</span>
            </p>
            <p className="mt-1 text-sm text-gray-700">
              Category: <span className="font-semibold">{analysisResult.category}</span>
            </p>
            <div className="mt-4">
              <p className="text-sm font-semibold text-gray-800">Resume Strength Score</p>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-blue-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${analysisResult.score}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-blue-900">{analysisResult.score}%</p>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold text-gray-800">Strengths</p>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-gray-700">
                {analysisResult.strengths.map((strength) => (
                  <li key={strength}>{strength}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold text-gray-800">Improvement Suggestions</p>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-gray-700">
                {analysisResult.improvements.map((suggestion) => (
                  <li key={suggestion}>{suggestion}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <div className="rounded-md bg-white p-4">
                <p className="text-sm font-semibold text-gray-800">Matched Skills</p>
                <p className="mt-2 text-sm text-gray-700">
                  {analysisResult.matched_skills.length > 0
                    ? analysisResult.matched_skills.join(", ")
                    : "No direct skill matches found yet."}
                </p>
              </div>

              <div className="rounded-md bg-white p-4">
                <p className="text-sm font-semibold text-gray-800">Missing Skills</p>
                <p className="mt-2 text-sm text-gray-700">
                  {analysisResult.missing_skills.length > 0
                    ? analysisResult.missing_skills.join(", ")
                    : "No major keyword gaps detected."}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold text-gray-800">Visual Marking</p>
              <div className="mt-2 space-y-2">
                {analysisResult.highlights.map((highlight) => {
                  const colorClass =
                    highlight.status === "strong"
                      ? "border-green-200 bg-green-50 text-green-800"
                      : highlight.status === "needs_improvement"
                        ? "border-yellow-200 bg-yellow-50 text-yellow-800"
                        : "border-red-200 bg-red-50 text-red-800";

                  return (
                    <div key={highlight.label} className={`rounded-md border px-4 py-3 text-sm ${colorClass}`}>
                      <p className="font-semibold">{highlight.label}</p>
                      <p className="mt-1">{highlight.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {analysisResult.llm_feedback && (
              <div className="mt-4 rounded-md bg-white p-4">
                <p className="text-sm font-semibold text-gray-800">LLM Feedback</p>
                <p className="mt-2 text-sm leading-loose text-gray-700">{analysisResult.llm_feedback}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
