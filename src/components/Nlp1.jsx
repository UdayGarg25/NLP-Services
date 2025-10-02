import React from "react";

const Nlp1 = () => {
  return (
    <div className="px-6 py-12 bg-gray-50">
      {/* Top Section */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-xl md:text-3xl font-bold mb-4">
          We Offer NLP Software Development Services
        </h1>
        <p className="text-gray-700 text-sm">
          We’re Pioneers in NLP Software Service Development. Whatever your
          business problem is, we’re part of the solution.
        </p>
      </div>

      {/* Content Section */}
      <div className="flex items-center justify-center gap-10">
        {/* Left - Image */}
        <div>
          <img
            src="https://mindsmapai.com/images/nlp-cpc-0.jpg"
            alt="NLP Services"
            className="w-72 h-auto rounded-xl shadow-lg"
          />
        </div>

        {/* Right - Text */}
        <div className="max-w-xl text-left">
          <h2 className="text-2xl font-bold mb-4">
            ChatGPT Implementation
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Emerge new business capabilities with custom ChatGPT-based solutions
            that use masses of data and machine learning algorithms to serve
            your business needs. Implementing ChatGPT, you can automate data
            management, improve customer service, reduce costs, and save time.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Enable fast and accurate data search, extraction, and analysis with
            ChatGPT. Allow for more automated and efficient business processes
            and future-proof your business with the latest technology. Get more
            done in less time with ChatGPT.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Nlp1;
