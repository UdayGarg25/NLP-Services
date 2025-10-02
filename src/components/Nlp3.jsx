import React from "react";

const Nlp3 = () => {
  return (
    <div className="px-6 py-12 bg-gray-50">
      {/* Content Section */}
      <div className="flex items-center justify-center gap-10">
        {/* Left - Image */}
        <div>
          <img
            src="https://mindsmapai.com/images/nlp-cpc-2.jpg"
            alt="NLP Services"
            className="w-72 h-auto rounded-xl shadow-lg"
          />
        </div>

        {/* Right - Text */}
        <div className="max-w-xl text-left">
          <h2 className="text-2xl font-bold mb-4">Sentiment Analysis</h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            Tried different marketing strategies but not getting the profit you
            want? Switch to a data-based strategy for more brand insights.
            Custom sentiment analysis software and natural language processing
            solutions allow you to mine socials, review platforms, and other
            important sources. Automatically interpreting hidden meanings behind
            tons of texts you’ll easily detect your audience’s moods and benefit
            from it. Use the technology to glean insights about your brand
            health and ongoing marketing campaigns for a stronger brand.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Nlp3;
