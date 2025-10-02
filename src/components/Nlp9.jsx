import React from 'react';

const Nlp9 = () => {
  return (
    <div className="flex justify-center items-center py-20 px-4 bg-gray-50 font-sans">
      <div
        className="w-full max-w-4xl p-12 md:p-16 rounded-xl shadow-2xl text-center"
        style={{ backgroundColor: 'rgb(23, 50, 77)' }} // Dark blue background
      >
        {/* Headline */}
        <h2 className="text-2xl md:text-3xl font-semibold text-orange-300 mb-4">
          Keep your data safe with fine-tuned LLMs
        </h2>

        {/* Subtext */}
        <p className="text-base text-gray-300 max-w-2xl mx-auto mb-8">
          Accelerate sales and ROIs and ensure your data security with large language models trained for your business needs.
        </p>

        {/* CTA Button */}
        <button
          className="px-8 py-3 text-base font-bold rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-[1.03]"
          style={{ backgroundColor: '#00BFFF', color: 'rgb(23, 50, 77)' }} // Bright light blue button
          onClick={() => console.log('Explore LLM development clicked')}
        >
          Explore LLM development
        </button>
      </div>
    </div>
  );
};

export default Nlp9;
