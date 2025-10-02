import React from "react";

const Nlp2 = () => {
  return (
    <div className="px-6 py-12 bg-gray-50">
      {/* Content Section */}
      <div className="flex items-center justify-center gap-10">
        {/* Right - Text */}
        <div className="max-w-xl text-left">
          <h2 className="text-2xl font-bold mb-4">
            Customer Feedback Analysis
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Overwhelmed with masses of data? Can’t translate it into meaningful
            insights about your business’ strengths and weaknesses? Make use of
            bespoke NLP models for customer feedback analysis. By integrating
            them into your app or infrastructure, you enable automated data
            collection and analysis of unstructured data. Detect and extract
            topics, analyze sentiments, and then alter your business plan.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Use the uncovered insights to make sure your products or services
            line with the customer’s expectations and solves their business
            problems with NLP consulting.
          </p>
        </div>

        {/* Left - Image */}
        <div>
          <img
            src="https://mindsmapai.com/images/nlp-cpc-1.jpg"
            alt="NLP Services"
            className="w-72 h-auto rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Nlp2;
