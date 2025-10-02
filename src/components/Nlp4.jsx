import React from "react";

const Nlp4 = () => {
  return (
    <div className="px-6 py-12 bg-gray-50">
      {/* Content Section */}
      <div className="flex items-center justify-center gap-10">
        {/* Right - Text */}
        <div className="max-w-xl text-left">
          <h2 className="text-2xl font-bold mb-4">
            Data Collection and Analysis, Categorization and Clasterization
          </h2>
          <p className="mb-4 text-gray-700 leading-relaxed">
            With Mindsmap AI data collection and analysis custom solutions, you
            save the trouble of collecting and extracting value from data
            manually. If you still process and label customer reviews manually,
            it’s time you automated it. Smart data analysis, automated review
            categorization, customer base clustering, saved time, and error
            elimination – are the benefits you’ll get. Soothe the burden of
            working with customer reviews and save time for more intelligent
            tasks.
          </p>
        </div>

        {/* Left - Image */}
        <div>
          <img
            src="https://mindsmapai.com/images/nlp-cpc-3.jpg"
            alt="NLP Services"
            className="w-72 h-auto rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Nlp4;
