import React from "react";

const Nlp5 = () => {
  return (
    <div className="px-6 py-12 bg-gray-50">
      {/* Content Section */}
      <div className="flex items-center justify-center gap-10">
        {/* Left - Image */}
        <div>
          <img
            src="https://mindsmapai.com/images/nlp-cpc-4.jpg"
            alt="NLP Services"
            className="w-72 h-auto rounded-xl shadow-lg"
          />
        </div>

        {/* Right - Text */}
        <div className="max-w-xl text-left">
          <h2 className="text-2xl font-bold mb-4">
            Context-Aware Search, Summarization
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Whether it’s a web or a mobile app, make content search easy and
            relevant for your customers with language processing as a service.
            We build custom intelligent content search and filtering solutions
            that will allow your clients to get only up-to-date and
            theme-related content. Create customer loyalty by offering them
            user-friendly solutions and saving their time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Nlp5;
