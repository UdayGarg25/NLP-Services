import React, { useRef } from 'react';

// Data
const blogPosts = [
  { date: "12 OCT 2023", title: "Top LLM use cases", imageUrl: "https://placehold.co/400x250/17324D/F0F8FF?text=LLM", logoText: "MINDSMAP AI/SERVICES" },
  { date: "3 OCT 2023", title: "ChatGPT in business", imageUrl: "https://placehold.co/400x250/17324D/F0F8FF?text=ChatGPT", logoText: "MINDSMAP AI/SERVICES" },
  { date: "26 SEP 2023", title: "NLP benefits & applications", imageUrl: "https://placehold.co/400x250/17324D/F0F8FF?text=NLP", logoText: "MINDSMAP AI/SERVICES" },
  { date: "15 SEP 2023", title: "Generative AI in enterprises", imageUrl: "https://placehold.co/400x250/17324D/F0F8FF?text=GenAI", logoText: "MINDSMAP AI/SERVICES" },
];

// Card
const BlogCard = ({ post }) => (
  <div className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
    <div className="relative h-48 overflow-hidden rounded-t-xl">
      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
      <div className="absolute top-3 left-3 bg-gray-900 bg-opacity-70 text-white text-[8px] font-semibold tracking-wider px-2 py-1 rounded-sm z-10">
        {post.logoText}
      </div>
    </div>
    <div className="p-4 flex flex-col justify-between flex-grow">
      <p className="text-xs font-medium text-gray-500 mb-2">{post.date}</p>
      <h3 className="text-base font-semibold text-gray-800 mb-4 min-h-[3rem]">{post.title}</h3>
      <a href="#" className="flex items-center text-sm font-semibold text-[#36A2EB]">
        Read More
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  </div>
);

const Nlp15 = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white py-16 px-4 font-sans">
      <div className="max-w-6xl mx-auto relative">
        <h2 className="text-3xl font-normal text-center text-gray-800 mb-12">More Insights</h2>

        {/* Arrows */}
        <button onClick={() => scroll("left")} className="absolute left-0 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 z-10">
          ◀
        </button>
        <button onClick={() => scroll("right")} className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 z-10">
          ▶
        </button>

        {/* Scrollable Row */}
        <div ref={scrollRef} className="flex gap-6 overflow-x-auto scroll-smooth flex-nowrap px-10">
          {blogPosts.map((post, index) => (
            <BlogCard key={index} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Nlp15;
