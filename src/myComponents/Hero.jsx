import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import lottieAni from "../myComponents/lottie_ani.json";

export const Hero = () => {
  return (
    <div className="animate-fadeIn flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-r from-indigo-700 to-blue-500 px-4 text-center md:flex-row md:text-left">
      <div className="flex flex-col items-center md:w-1/2 md:items-start">
        <h1 className="animate-slideUp text-5xl font-extrabold text-indigo-100 opacity-0 md:text-6xl">
          Welcome to ResumeGenie
        </h1>
        <p className="mt-4 max-w-2xl animate-slideUp text-lg text-gray-100 opacity-0 delay-200 md:text-xl">
          ResumeGenie is an AI-powered tool that helps you optimize your resume for job applications.
          Upload your resume, add a job description, and get instant feedback.
        </p>

        <div className="mt-6 flex w-full justify-center md:justify-start">
          <Link
            to="/resume-analyzer"
            className="animate-slideUp rounded-full border border-black bg-white px-6 py-3 font-semibold text-black opacity-0 transition-transform delay-400 hover:scale-105"
          >
            Get Started for Free
          </Link>
        </div>
      </div>

      <div className="mt-10 flex justify-center md:mt-0 md:w-1/2">
        <Lottie animationData={lottieAni} loop className="w-full max-w-lg" />
      </div>
    </div>
  );
};
