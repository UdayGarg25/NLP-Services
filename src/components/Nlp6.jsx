import React from "react";

const Nlp6 = () => {
  return (
    <div className="px-6 py-12 bg-gray-50">
      {/* Content Section */}
      <div className="flex items-center justify-center gap-10">
        {/* Right - Text */}
        <div className="max-w-xl text-left">
          <h2 className="text-2xl font-bold mb-4">Audience Analysis</h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Looking for ways to get to know your audience better and see eye to
            eye with them? Use NLP-based audience analysis solutions to earn who
            your target audience is – their age, gender, location, nationality,
            language, and interests. Monitor your social media brand awareness
            and reputation. Work on your brand’s weaknesses to get it on top of
            your industry.
          </p>
        </div>

        {/* Left - Image */}
        <div>
          <img
            src="https://mindsmapai.com/images/nlp-cpc-6.jpg"
            alt="NLP Services"
            className="w-72 h-auto rounded-xl shadow-lg"
          />
        </div>
      </div>
      <div className="flex flex-col justify-center items-center mt-16">
        <p>Need consultation on our NLP services?</p>
        <div className="mt-5">
            <button className="border border-blue-500 p-3 rounded hover:bg-blue-400 hover:text-white transition duration-300">Lets Connect</button>
        </div>
      </div>
    </div>
  );
};

export default Nlp6;
