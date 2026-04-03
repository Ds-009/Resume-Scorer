import { useNavigate } from "react-router-dom";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-20 flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="mb-6 text-4xl font-bold text-black">About Us</h1>

      <p className="max-w-2xl text-center text-lg text-gray-700">
        Welcome to <span className="font-bold text-blue-600">ResumeGenie</span>, an AI-powered
        platform designed to improve how resumes and professional profiles are evaluated. Whether
        you&apos;re a student, job seeker, or company, our platform offers practical insights to
        help create stronger applications and better hiring decisions.
      </p>

      <div className="mt-8 max-w-3xl text-center">
        <h2 className="mb-4 text-2xl font-semibold text-black">What We Offer</h2>
        <p className="text-gray-700">
          AI Resume Analyzer: Get instant feedback on your resume based on industry standards and
          job descriptions.
        </p>
        <p className="mt-2 text-gray-700">
          Job Role Optimization: Tailor your resume for specific job roles to improve your chances
          of getting noticed.
        </p>
        <p className="mt-2 text-gray-700">
          LinkedIn Profile Review: Enhance your professional presence and stand out to recruiters.
        </p>
        <p className="mt-2 text-gray-700">
          Company Screening: Employers can efficiently filter and analyze resumes to find strong
          candidates.
        </p>
      </div>

      <div className="mt-10 max-w-3xl text-center">
        <h2 className="mb-4 text-2xl font-semibold text-black">Our Mission</h2>
        <p className="text-lg text-gray-700">
          ResumeGenie aims to bridge the gap between job seekers and recruiters by using artificial
          intelligence to make resume evaluation smarter, faster, and more accurate. We believe
          every candidate deserves a fair chance, and our technology helps highlight real skills
          and achievements.
        </p>
      </div>

      <div className="mt-10 max-w-3xl text-center">
        <h2 className="mb-4 text-2xl font-semibold text-black">Why Choose Us?</h2>
        <p className="text-lg text-gray-700">
          Data-driven insights: We use AI and ML to analyze resume content and provide personalized
          suggestions.
        </p>
        <p className="mt-2 text-lg text-gray-700">
          Industry-specific feedback: Our tool adapts to different industries and job markets.
        </p>
        <p className="mt-2 text-lg text-gray-700">
          Privacy and security: Your resume data stays private and is only accessible to you and
          authorized recruiters.
        </p>
      </div>

      <div className="mt-12 text-center">
        <h2 className="mb-4 text-2xl font-semibold text-black">Get Started Today!</h2>
        <p className="max-w-2xl text-lg text-gray-700">
          Join ResumeGenie today and take the first step toward landing your dream job with a
          stronger, AI-optimized resume.
        </p>

        <button
          className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white shadow-md transition hover:bg-blue-700"
          onClick={() => navigate("/login")}
        >
          Try ResumeGenie Now
        </button>
      </div>
    </div>
  );
};

export default AboutUs;
