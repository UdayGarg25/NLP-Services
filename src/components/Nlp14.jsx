import React, { useState } from 'react';

// Data for the FAQ items, matching the questions in the image
const faqItems = [
  {
    question: "What is NLP used for?",
    answer: "Natural Language Processing (NLP) is used to help computers understand, interpret, and generate human language. Common applications include sentiment analysis, machine translation, chatbots, text summarization, and data extraction from unstructured text."
  },
  {
    question: "What is a good NLP company?",
    answer: "A good NLP company should have proven expertise in machine learning and deep learning, a strong portfolio of successful projects (like custom LLMs or sentiment analysis tools), and experience integrating solutions into existing business workflows."
  },
  {
    question: "How can I benefit from using NLP?",
    answer: "NLP benefits businesses by automating customer service (chatbots), analyzing large volumes of customer feedback (sentiment analysis) to gain market insights, improving content searchability, and increasing overall data processing efficiency."
  },
  {
    question: "How much does NLP cost?",
    answer: "The cost of an NLP solution varies widely based on complexity, the required level of customization (e.g., training a custom Large Language Model vs. using an off-the-shelf API), the scope of data, and ongoing maintenance. A typical project starts in the thousands of dollars and can range higher."
  },
  {
    question: "Why do I need to use NLP in my business?",
    answer: "You need NLP to unlock value from unstructured data (emails, reviews, social media). It allows you to automate tasks that require language understanding, reduce manual labor, and make data-driven decisions based on genuine customer and market sentiment."
  },
  {
    question: "What are some examples of Natural Language Processing?",
    answer: "Examples include Google Translate (machine translation), spam filters in email (text classification), Amazon Alexa or Siri (voice-to-text and command understanding), and tools that automatically tag topics in news articles (topic modeling)."
  },
  {
    question: "What are NLP tools?",
    answer: "NLP tools are software frameworks and libraries that help developers build NLP applications. Examples include Python libraries like NLTK and SpaCy, cloud services from Google (Vertex AI), and open-source pre-trained models like BERT or Llama."
  },
];

// Reusable component for a single FAQ item
const FaqItem = ({ question, answer, isOpen, toggleOpen }) => {
  const blueColor = '#36A2EB'; // Light blue for the line and icon

  return (
    <div className="border-b border-gray-200">
      <button
        className="flex justify-between items-center w-full py-4 text-left font-semibold text-gray-800 focus:outline-none transition-colors duration-200"
        onClick={toggleOpen}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        {/* Plus/Minus Icon */}
        <div className="p-1 rounded-full flex items-center justify-center transition-transform duration-300" style={{ color: blueColor }}>
          <svg 
            className="w-6 h-6 transform transition-transform duration-300" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </div>
      </button>

      {/* Answer Content - Uses max-h transition for smooth opening/closing */}
      <div 
        className={`overflow-hidden transition-max-height duration-500 ease-in-out`}
        style={{ maxHeight: isOpen ? '300px' : '0' }}
      >
        <div className="pb-4 text-gray-600 pr-10 text-sm">
          {answer}
        </div>
      </div>
      
      {/* Blue Separator Line - This is the key visual element matching the image */}
      <div 
        className="h-px w-full transition-all duration-300"
        style={{ backgroundColor: blueColor }}
      ></div>
    </div>
  );
};

const Nlp14 = () => {
  // State to track which item is open (stores the index)
  const [openIndex, setOpenIndex] = useState(null);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white py-16 px-4 font-sans">
      <div className="max-w-3xl mx-auto">
        
        {/* Header Section */}
        <h2 className="text-3xl font-normal text-center text-gray-800 mb-12">
          Frequently Asked Questions
        </h2>

        {/* Accordion List */}
        <div className="w-full">
          {faqItems.map((item, index) => (
            <FaqItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              toggleOpen={() => toggleOpen(index)}
            />
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default Nlp14;
