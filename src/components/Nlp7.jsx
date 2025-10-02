import React from 'react';

// Custom component to render a single step in the chevron pipeline
const ChevronStep = ({ title, isLast }) => {
  // Use Tailwind CSS to create the chevron/arrow shape
  // The 'before' pseudo-element creates the right-side point,
  // and the 'after' pseudo-element creates the left-side cut-in (for all but the first)
  const baseClasses = "relative flex items-center justify-center h-12 text-sm font-semibold text-white uppercase tracking-wider";
  const colorClasses = "bg-blue-300";

  return (
    <div className={`flex-1 ${title === 'Support' ? '' : 'min-w-[150px]'}`}>
      <div className={`${baseClasses} ${colorClasses} px-4`}>
        {title}
        {/* Chevron point on the right (for all steps) */}
        {!isLast && (
          <div className="absolute right-0 top-0 w-0 h-0 border-t-[24px] border-t-transparent border-b-[24px] border-b-transparent border-l-[24px] border-l-white transform translate-x-full z-10"></div>
        )}
        {/* Cut-in on the left (for all steps except the first) */}
        {title !== 'Discovery' && (
          <div className="absolute left-0 top-0 w-0 h-0 border-t-[24px] border-t-white border-b-[24px] border-b-white border-l-[24px] border-l-transparent transform -translate-x-full z-10"></div>
        )}
      </div>
    </div>
  );
};


const Nlp7 = () => {
  const steps = [
    {
      title: 'Discovery',
      description: 'Requirements analysis and project estimation',
    },
    {
      title: 'Project Setup',
      description: 'Roadmap development and team setup',
    },
    {
      title: 'Development',
      description: 'Iterative project delivery',
    },
    {
      title: 'Live Release',
      description: 'Testing and feedback collecting',
    },
    {
      title: 'Support',
      description: 'Post project support',
    },
  ];

  return (
    <div className="py-12 bg-white font-sans">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-normal text-gray-800 mb-2">How we work</h2>
        <p className="text-gray-600">This is how we turn your idea into a reality.</p>
      </div>

      {/* Timeline Container */}
      <div className="relative max-w-6xl mx-auto px-4">

        {/* --- Top Description and Dots/Lines --- */}
        <div className="flex justify-between relative z-10">
          {steps.map((step, index) => (
            <div
              key={index}
              // Width calculation to position the text over the center of the main steps
              className={`flex flex-col items-center text-center ${index === 0 ? 'ml-[3%]' : index === steps.length - 1 ? 'mr-[2%]' : 'mx-1'}`}
              style={{ width: `${100 / steps.length}%` }}
            >
              {/* Description Text */}
              <p className="text-sm text-gray-700 min-h-[4rem] flex items-end justify-center px-2 pb-2">
                {step.description}
              </p>

              {/* Vertical Line */}
              <div className="w-px h-6 bg-gray-400"></div>

              {/* Circle Marker */}
              <div className="w-3 h-3 rounded-full bg-blue-300 border-2 border-white shadow-md relative -bottom-1"></div>
            </div>
          ))}
        </div>

        {/* --- Main Chevron Pipeline --- */}
        <div className="flex mt-2 relative">
          {/* Blue Line connecting the vertical lines (optional, but looks good) */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-400 -mt-px"></div>

          {steps.map((step, index) => (
            <ChevronStep
              key={index}
              title={step.title}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Nlp7;