import React from "react";

const features = [
  { 
    title: "Smart Resume Analysis", 
    description: "Get instant feedback on keyword optimization and industry-specific improvements. Identify missing key terms that recruiters and AI screening tools look for." 
  },
  { 
    title: "Detailed Insights", 
    description: "Readability score, impact of achievements, and industry benchmark comparisons. Understand how your resume stacks up against top candidates in your field." 
  },
  { 
    title: "Actionable Recommendations", 
    description: "Word choice suggestions and formatting tips for stronger impact. AI-driven feedback ensures your resume is clear, concise, and compelling." 
  },
  { 
    title: "ATS Optimization", 
    description: "Ensures your resume is optimized for Applicant Tracking Systems. Avoid formatting errors and keyword gaps that could lower your chances of passing initial screenings." 
  },
  { 
    title: "Skill Matching", 
    description: "Matches your resume with job descriptions to highlight key skills. Receive tailored suggestions on which skills to emphasize based on job roles." 
  },
  { 
    title: "Personalized Suggestions", 
    description: "AI-powered tailored suggestions based on industry standards. Get customized feedback based on your experience level and career aspirations." 
  }
];

export const Features = () => {
  return (
    <section className="w-full bg-white py-16 px-6">
      <h2 className="text-4xl mt-10 font-bold text-center text-blue-600 mb-12">
        Key Features
      </h2>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-15">
        {features.map((feature, index) => (
          <div key={index} className="bg-white text-blue-500 border-1 border-blue-200 p-6 rounded-lg shadow-md hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
            <p className="text-black">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
