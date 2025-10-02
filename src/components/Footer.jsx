import React from "react";

const Footer = () => {
  const columns = [
    { title: "Expertise & Services", links: ["Data Science & AI","Machine Learning","AI Software Development","AI Mobile Apps Development","Natural Language Processing","Data Capture & OCR"] },
    { title: "Big Data Solutions", links: ["Big Data Development","Data Architecture Engineering","Data Warehouse Engineering","BI & Data Visualizations","Predictive Analytics","Cloud Services"] },
    { title: "About Us", links: ["Blog","About"] },
  ];

  const addresses = [
    "41B, MRG, Mahalarmi Nagar, Indore, Madhya Pradesh, India.",
    "25 Old Broad street, London E2N 1Q, United Kingdom.",
    "99 Hudson St 5th floor, Manhattan, NY 10013, United States.",
  ];

  const linkColor = "text-gray-400 hover:text-white transition duration-300";

  return (
    <footer className="w-full bg-[#132A39] text-gray-300 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">

          {columns.map((col, i) => (
            <div key={i} className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4 border-b-2 border-transparent pb-1">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className={`text-sm ${linkColor}`}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-8">
            <div className="flex">
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700 hover:bg-blue-600 transition duration-300">
                {/* Simple LinkedIn SVG */}
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.762 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.785-1.75-1.75s.784-1.75 1.75-1.75 1.75.785 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.338-.026-3.063-1.868-3.063-1.869 0-2.155 1.459-2.155 2.968v5.699h-3v-10h2.885v1.367h.041c.402-.762 1.381-1.566 2.841-1.566 3.036 0 3.598 2 3.598 4.598v5.601z"/>
                </svg>
              </a>
            </div>

            <div className="space-y-6 text-sm">
              {addresses.map((address, i) => (
                <p key={i} className="leading-relaxed">{address}</p>
              ))}
            </div>
          </div>

        </div>

        <hr className="my-12 border-gray-700" />

        <div className="flex flex-col sm:flex-row justify-between items-center text-sm">
          <p className="text-gray-400 mb-4 sm:mb-0">© Mindmap AI 2024 - All Rights Reserved</p>
          <div className="flex space-x-6">
            <a href="#" className={linkColor}>Privacy Policy</a>
            <a href="#" className={linkColor}>Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
