import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 mt-20">
      <h1 className="text-4xl font-bold text-black mb-6">Terms and Conditions</h1>

      <div className="max-w-3xl text-gray-700">
        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
        <p className="mb-4">
          Welcome to <span className="font-bold text-blue-600">ResumeGenie</span>. These terms and conditions outline the rules and regulations for using our platform. By accessing this website, you agree to comply with these terms.
        </p>

        <h2 className="text-2xl font-semibold mb-4">2. User Responsibilities</h2>
        <p className="mb-4">
          - You must provide accurate information when using our services.  
          - You are responsible for maintaining the confidentiality of your account.  
          - You must not use our platform for any unlawful purposes.
        </p>

        <h2 className="text-2xl font-semibold mb-4">3. Service Usage</h2>
        <p className="mb-4">
          - We provide AI-powered resume analysis and job-matching services.  
          - We reserve the right to modify or discontinue any service at any time.
        </p>

        <h2 className="text-2xl font-semibold mb-4">4. Limitation of Liability</h2>
        <p className="mb-4">
          - We do not guarantee job placements or employment outcomes.  
          - We are not responsible for any data loss or third-party actions.
        </p>

        <h2 className="text-2xl font-semibold mb-4">5. Changes to Terms</h2>
        <p className="mb-4">
          We reserve the right to update these terms at any time. Any changes will be communicated via our platform.
        </p>

        <p className="text-gray-700 mt-6 text-center">
          By using ResumeGenie, you agree to these terms. If you have any concerns, please contact us.
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditions;
