import React, { useState } from "react";

const testimonials = [
  {
    name: "Pavel Numinskiy",
    title: "Head of Machine Learning at Creative Research, Wargaming",
    text: "If you want to have a stable and efficient product, I recommend working with Mindsmap AI. They created an anti-fraud solution for our company, implemented and improved algorithms, and collaborated to deliver a working product.",
    imageUrl: "https://placehold.co/60x60/9F9F9F/FFFFFF?text=PN",
  },
  {
    name: "Jane Doe",
    title: "CTO at Tech Innovations, Inc.",
    text: "The competitive edge we gained when we partnered with Mindsmap AI was invaluable. Their team's deep knowledge and ability to integrate complex models became our competitive difference.",
    imageUrl: "https://placehold.co/60x60/9F9F9F/FFFFFF?text=JD",
  },
  {
    name: "Alex Smith",
    title: "Lead Product Manager at Global Corp",
    text: "We needed a tailored LLM solution, and Mindsmap AI delivered it faster than expected. The fine-tuning process was seamless and security guarantees were top-notch.",
    imageUrl: "https://placehold.co/60x60/9F9F9F/FFFFFF?text=AS",
  },
  {
    name: "Alex Smith",
    title: "Lead Product Manager at Global Corp",
    text: "We needed a tailored LLM solution, and Mindsmap AI delivered it faster than expected. The fine-tuning process was seamless and security guarantees were top-notch.",
    imageUrl: "https://placehold.co/60x60/9F9F9F/FFFFFF?text=AS",
  },
  {
    name: "Alex Smith",
    title: "Lead Product Manager at Global Corp",
    text: "We needed a tailored LLM solution, and Mindsmap AI delivered it faster than expected. The fine-tuning process was seamless and security guarantees were top-notch.",
    imageUrl: "https://placehold.co/60x60/9F9F9F/FFFFFF?text=AS",
  },
  {
    name: "Alex Smith",
    title: "Lead Product Manager at Global Corp",
    text: "We needed a tailored LLM solution, and Mindsmap AI delivered it faster than expected. The fine-tuning process was seamless and security guarantees were top-notch.",
    imageUrl: "https://placehold.co/60x60/9F9F9F/FFFFFF?text=AS",
  },
  {
    name: "Alex Smith",
    title: "Lead Product Manager at Global Corp",
    text: "We needed a tailored LLM solution, and Mindsmap AI delivered it faster than expected. The fine-tuning process was seamless and security guarantees were top-notch.",
    imageUrl: "https://placehold.co/60x60/9F9F9F/FFFFFF?text=AS",
  },
];

const Nlp12 = () => {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const mainBlue = "#36A2EB";

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  return (
    <div className="bg-gray-50 py-16 px-4 font-sans text-center">
      {/* Header */}
      <h2 className="text-3xl font-semibold text-gray-800">Testimonials</h2>
      <p className="text-gray-500 mb-12">What Our Clients Say About Us</p>

      {/* Carousel */}
      <div className="relative max-w-3xl mx-auto overflow-hidden">
        {/* Slides */}
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="w-full flex-shrink-0 px-6">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="flex items-center mb-6">
                  <img
                    src={t.imageUrl}
                    alt={t.name}
                    className="w-14 h-14 rounded-full mr-4"
                  />
                  <div className="text-left">
                    <h3 className="font-bold text-gray-800">{t.name}</h3>
                    <p className="text-sm text-gray-500">{t.title}</p>
                  </div>
                </div>
                <p className="text-gray-700">{t.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-blue-500" : "bg-blue-300"
            }`}
          />
        ))}
      </div>

      {/* CTA Button */}
      <div className="mt-10">
        <button className="px-6 py-3 border border-gray-400 rounded-lg hover:bg-blue-400">
          More reviews on Clutch
        </button>
      </div>
    </div>
  );
};

export default Nlp12;
