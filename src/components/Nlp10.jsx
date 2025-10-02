import React from 'react';

const quickFacts = [
  { value: '150+', label: 'projects delivered' },
  { value: '80+', label: 'senior-level engineers' },
  { value: '10', label: 'years of experience in AI' },
  { value: '4.9', label: 'rated on Clutch' },
  { value: '3', label: 'offices: Cyprus, Lithuania, USA' },
];

const industries = [
  { name: 'Marketing & Advertising', image: 'https://mindsmapai.com/images/icon-marketing-h.svg' }, // add image URL here
  { name: 'E-commerce', image: 'https://mindsmapai.com/images/icon-ecommerce-alt.svg' },
  { name: 'Finance', image: 'https://mindsmapai.com/images/icon-finance-banking-alt.svg' },
  { name: 'Supply Chain & Logistics', image: 'https://mindsmapai.com/images/icon-car.svg' },
  { name: 'Game & Entertainment', image: 'https://mindsmapai.com/images/icon-video-images-alt.svg' },
];

const mainBlue = '#36A2EB';

const FactItem = ({ value, label }) => (
  <div className="flex flex-col items-center text-center p-2">
    <div className="text-5xl font-bold mb-1" style={{ color: mainBlue }}>
      {value}
    </div>
    <p className="text-sm text-gray-700 max-w-[120px]">{label}</p>
  </div>
);

const IndustryItem = ({ name, image }) => (
  <div className="flex flex-col items-center text-center p-4">
    {/* Image placeholder */}
    <div className="mb-3 w-24 h-24 flex items-center justify-center rounded-lg">
      {image ? (
        <img src={image} alt={name} className="w-16 h-16 object-contain" />
      ) : (
        <span className="text-gray-400 text-sm">Image</span>
      )}
    </div>
    <p style={{ color: 'rgb(11, 135, 215)' }} className="text-sm font-semibold hover:text-gray-900 transition duration-150">
      {name}
    </p>
  </div>
);

const Nlp10 = () => (
  <div className="bg-white py-16 px-4 font-sans">
    {/* Quick Facts Section */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-normal text-gray-800 mb-4">Quick Facts</h2>
      <p className="text-base text-gray-500 max-w-2xl mx-auto">
        Mindsmap AI has been at the forefront of technology since 2018. Here are some facts about us:
      </p>
      <div className="flex justify-center flex-wrap gap-x-8 gap-y-6 mt-10">
        {quickFacts.map((fact, i) => (
          <FactItem key={i} value={fact.value} label={fact.label} />
        ))}
      </div>
    </div>

    {/* Industries Section */}
    <div className="text-center pt-16">
      <h2 className="text-3xl font-normal text-gray-800 mb-12">Industries</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-8">
        {industries.map((industry, i) => (
          <IndustryItem key={i} name={industry.name} image={industry.image} />
        ))}
      </div>
    </div>
  </div>
);

export default Nlp10;
