import React from 'react';

// Generic Input Field with icon
const InputField = ({ icon, placeholder, type = "text", required = true }) => (
  <div className="relative flex items-center w-full">
    <div className="absolute left-4 text-gray-400">{icon}</div>
    <input
      type={type}
      placeholder={placeholder + (required ? '*' : '')}
      required={required}
      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-400 transition duration-150"
    />
  </div>
);

// Icons (SVG)
const UserIcon = <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const CompanyIcon = <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5M9 21h6" /></svg>;
const EmailIcon = <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-10 10l-1.39-1.39M14 18l1.39-1.39M21 12V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m18 0v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2" /></svg>;
const PhoneIcon = <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.5a1.5 1.5 0 010 3H5v14h14v-2.5a1.5 1.5 0 013 0V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM16 3h-2.5l-1 1h2.5l1-1z" /></svg>;
const PencilIcon = <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>;

const Nlp16 = () => {
  const lightBlue = "#00BFFF";

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl font-normal text-center text-gray-800 mb-10">
          Develop your NLP Solution with Mindsmap AI
        </h2>

        <form className="space-y-6">

          {/* Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <InputField icon={UserIcon} placeholder="Name" />
            <InputField icon={CompanyIcon} placeholder="Company Name" required={false} />
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <InputField icon={EmailIcon} placeholder="Business Email" type="email" />
            <InputField icon={PhoneIcon} placeholder="Phone" required={false} />
          </div>

          {/* Message Box */}
          <div className="relative">
            <div className="absolute left-4 top-4 text-gray-400">{PencilIcon}</div>
            <textarea
              placeholder="How can we help you?"
              rows="8"
              required
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-400 transition duration-150 resize-y"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              style={{ backgroundColor: lightBlue }}
              className="text-white font-semibold py-3 px-12 rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Send Message
            </button>
          </div>
        </form>

        {/* Legal Text */}
        <p className="text-center text-xs text-gray-500 mt-6">
          By clicking Send Message, you agree to our{" "}
          <a href="#" className="hover:underline" style={{ color: lightBlue }}>Terms of Use</a> and{" "}
          <a href="#" className="hover:underline" style={{ color: lightBlue }}>Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};

export default Nlp16;
