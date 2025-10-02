import React from "react";

const technologies = [
  "https://mindsmapai.com/images/logo-pytorch.svg",
  "https://mindsmapai.com/images/logo-tensorflow.svg",
  "https://mindsmapai.com/images/logo-gpt-4.svg",
  "https://mindsmapai.com/images/logo-claude-ai.svg",
  "https://mindsmapai.com/images/logo-langchain.png",
  "https://mindsmapai.com/images/logo-open-ai.svg",
  "https://mindsmapai.com/images/logo-BERT.svg",
  "https://mindsmapai.com/images/logo-spacy.svg",
  "https://mindsmapai.com/images/logo-nltk.svg",
  "https://mindsmapai.com/images/logo-stanza.jpg",
  "https://mindsmapai.com/images/logo-corenlp.jpg",
  "https://mindsmapai.com/images/logo-aws.svg",
  "https://mindsmapai.com/images/logo-azure.svg",
];

const Nlp11 = () => {
  return (
    <div className="bg-white py-12 px-4 font-sans">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold mb-2">NLP Technologies</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          We work with the latest tech to make your business successful and
          future-proof.
        </p>
      </div>

      {/* Technology Logos */}
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-6 p-5">
        {technologies.map((tech, index) => (
          <div key={index} className="flex justify-center items-center">
            <img
              src={tech}
              alt={`tech-${index}`}
              className="h-10 w-auto object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Nlp11;
