import GPTImage from "../myComponents/GPT_image.png";

export const ResumeSection = () => {
  return (
    <section className="mb-24 mt-18 flex w-full flex-col items-center justify-center gap-15 bg-gradient-to-r from-indigo-700 to-blue-600 px-6 py-32 md:flex-row">
      <div className="h-[350px] w-[500px] overflow-hidden rounded-lg bg-gray-300 shadow-lg max-md:w-full">
        <img src={GPTImage} alt="How ResumeGenie works" className="h-full w-full object-cover" />
      </div>

      <div className="max-w-2xl text-white">
        <h2 className="border-l-8 border-indigo-300 pl-4 text-4xl font-bold">How It Works</h2>
        <p className="mt-4 text-lg leading-loose">
          ResumeGenie makes resume optimization effortless with AI-powered insights. Here&apos;s how
          you can improve your resume in a few simple steps.
        </p>

        <div className="mt-6 space-y-6">
          <div className="flex items-start space-x-3">
            <span className="rounded-full bg-white px-3 py-1 text-lg font-bold text-indigo-700">1</span>
            <p className="text-lg">
              Upload your resume in PDF format and let the analyzer review its structure, keywords,
              and clarity.
            </p>
          </div>

          <div className="flex items-start space-x-3">
            <span className="rounded-full bg-white px-3 py-1 text-lg font-bold text-indigo-700">2</span>
            <p className="text-lg">
              Add a job description to compare your experience against the role and surface missing
              skills or phrasing.
            </p>
          </div>

          <div className="flex items-start space-x-3">
            <span className="rounded-full bg-white px-3 py-1 text-lg font-bold text-indigo-700">3</span>
            <p className="text-lg">
              Get AI-powered feedback with suggestions for keywords, formatting, and stronger
              achievement statements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
