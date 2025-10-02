import React, { useRef } from "react";

const caseStudies = [
  {
    title: "Helping a Leading Game Developer Automate Customer Feedback",
    description:
      "We built an NLP tool that automated review collection and sentiment analysis for a famous game developer, helping them better understand and communicate with fans.",
    imageUrl: "https://placehold.co/400x250/F0F8FF/17324D?text=Gaming+Feedback",
  },
  {
    title: "AI Customer Analytics Solution for E-commerce",
    description:
      "AI-powered sentiment analysis software for an e-commerce client to track reviews, satisfaction, and predict churn.",
    imageUrl: "https://placehold.co/400x250/F0F8FF/17324D?text=E-commerce+Analytics",
  },
  {
    title: "Customer Review Analytics for FMCG",
    description:
      "Built NLP models and data pipelines to clean, analyze, and extract insights from customer emails and reviews for a FMCG company.",
    imageUrl: "https://placehold.co/400x250/F0F8FF/17324D?text=Mobile+Review",
  },
  {
    title: "AI-powered Insights",
    description: "Developed NLP-powered dashboards for tracking brand reputation.",
    imageUrl: "https://placehold.co/400x250/F0F8FF/17324D?text=Brand+Insights",
  },
  {
    title: "Another Case Study",
    description: "Some more details here about the project and its success.",
    imageUrl: "https://placehold.co/400x250/F0F8FF/17324D?text=More+Case",
  },
];

const CaseStudyCard = ({ study }) => (
  <div className="flex-shrink-0 w-80 h-[400px] bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
    {/* Image */}
    <div className="h-48 overflow-hidden">
      <img
        src={study.imageUrl}
        alt={study.title}
        className="w-full h-full object-cover"
      />
    </div>

    {/* Content */}
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-2">{study.title}</h3>
      <p className="text-sm text-gray-600">{study.description}</p>
    </div>
  </div>
);

const Nlp13 = () => {
  const scrollRef = useRef(null);

  const slide = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.9; // slide ~90% of container width
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-white py-12 px-4 font-sans">
      <div className="max-w-6xl mx-auto relative"> {/* Centered Container */}
        <h2 className="text-3xl font-bold text-center mb-8">Success Stories</h2>

        {/* Arrows */}
        <button
          onClick={() => slide("left")}
          className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow-md p-2 z-10 hover:bg-gray-100"
        >
          ◀
        </button>
        <button
          onClick={() => slide("right")}
          className="absolute -right-6 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow-md p-2 z-10 hover:bg-gray-100"
        >
          ▶
        </button>

        {/* Scrollable Row */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide px-6"
        >
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={index} study={study} />
          ))}
        </div>

        {/* Button */}
        <div className="text-center mt-8">
          <button className="px-6 py-2 border border-gray-400 text-gray-700 font-medium rounded-lg hover:bg-blue-500 hover:text-white">
            View All Case Studies
          </button>
        </div>
      </div>
    </div>
  );
};

export default Nlp13;
