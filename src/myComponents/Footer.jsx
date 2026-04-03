import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-black px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between md:flex-row">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">ResumeGenie</h2>
          <p className="mt-2 text-gray-300">AI-powered resume optimization for better job success.</p>
        </div>

        <ul className="mt-4 flex space-x-6 text-sm text-gray-300 md:mt-0">
          <li>
            <Link to="/" className="text-blue-500 hover:text-white">
              Home
            </Link>
          </li>
          <li>
            <Link to="/terms" className="text-blue-500 hover:underline">
              Terms and Conditions
            </Link>
          </li>
          <li>
            <Link to="/privacy" className="text-blue-500 hover:underline">
              Privacy Policy
            </Link>
          </li>
        </ul>

        <div className="mt-4 flex space-x-4 md:mt-0">
          <a href="#" className="text-gray-300 hover:text-white" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
          <a href="#" className="text-gray-300 hover:text-white" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href="#" className="text-gray-300 hover:text-white" aria-label="Twitter">
            <FaTwitter size={20} />
          </a>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} ResumeGenie. All rights reserved.
      </div>
    </footer>
  );
};
