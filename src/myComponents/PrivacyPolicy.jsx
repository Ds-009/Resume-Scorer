import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 mt-20">
      <h1 className="text-4xl font-bold text-black mb-6">Privacy Policy</h1>

      <div className="max-w-3xl text-gray-700">
        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
        <p className="mb-4">
          Your privacy is important to us. This policy explains how we collect, use, and protect your personal data when using <span className="font-bold text-blue-600">ResumeGenie</span>.
        </p>

        <h2 className="text-2xl font-semibold mb-4">2. Data Collection</h2>
        <p className="mb-4">
          - We collect personal information such as your name, email, and resume details.  
          - We may also collect usage data to improve our services.
        </p>

        <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Data</h2>
        <p className="mb-4">
          - To provide resume analysis and job-matching services.  
          - To improve our platform based on user behavior and feedback.  
          - To comply with legal obligations and protect against fraud.
        </p>

        <h2 className="text-2xl font-semibold mb-4">4. Data Protection</h2>
        <p className="mb-4">
          - We implement security measures to protect your personal information.  
          - We do not share your data with third parties without your consent, except as required by law.
        </p>

        <h2 className="text-2xl font-semibold mb-4">5. Your Rights</h2>
        <p className="mb-4">
          - You can request access to, correction of, or deletion of your personal data.  
          - You can opt out of marketing communications at any time.
        </p>

        <h2 className="text-2xl font-semibold mb-4">6. Updates to This Policy</h2>
        <p className="mb-4">
          We may update this policy from time to time. Any changes will be reflected on this page.
        </p>

        <p className="text-gray-700 mt-6 text-center">
          If you have any questions about our privacy practices, please contact us.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
