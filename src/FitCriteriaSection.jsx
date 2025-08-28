import React from 'react';
import warningCircle from '../src/assets/warning-circle.png';
import Loadgif from '../src/assets/loading.gif';

const listItemStyle = `relative pl-6 text-sm sm:text-base md:text-lg leading-snug`;
const listBullet = `before:content-['•'] before:absolute before:left-0 before:top-1 before:text-base before:text-current`;

const FitCriteriaSection = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 md:px-12 lg:px-80 relative overflow-hidden">
      {/* Heading */}
      <div className="text-center relative mb-10 px-2">
        <h2 className="text-[30px] sm:text-4xl md:text-[80px] font-medium leading-[40px] md:leading-[1.2] text-black inline-block relative uppercase z-10">
          <span className="relative inline-block">
            <span className="text-black">WARNING:</span>
            <img
              src={warningCircle}
              alt="Warning circle"
              className="absolute top-[-35%] left-[-5%] w-[160%] sm:w-[130%] md:w-[90%] z-0 pointer-events-none"
            />
          </span>{' '}
          <span className="text-black">THIS IS</span>
          <br />
          <span className="text-[#e91c2d]">NOT FOR EVERYONE.</span>
        </h2>
      </div>

      {/* Subtitle */}
      <p className="text-center text-base sm:text-lg md:text-2xl text-gray-900 max-w-3xl mx-auto mb-16 font-helvetica px-2">
        This session is for doers,{' '}
        <span className="bg-[#F2DA97] px-1 font-semibold">dreamers, and</span>{' '}
        <br className="hidden sm:block" />
        <span className="bg-[#F2DA97] px-1 font-semibold">decision-makers</span> who are done
        playing small.
      </p>

      {/* Columns */}
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 font-helvetica px-4 sm:px-6">
        {/* Left box */}
        <div className="bg-[#e91c2d] text-white rounded-xl p-5 sm:p-6 md:p-8 max-w-xl w-full mx-auto flex flex-col">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 font-helvetica">
            Perfect for you if you’re:
          </h3>
          <ul className="space-y-4">
            {[
              "An SME founder stuck at the same turnover for years",
              "A business owner who wants to 3X profits, build systems, and become investible",
              "Serious about listing on BSE SME or planning a 1000 Cr+ valuation journey",
              "Tired of “gyan” — and want execution frameworks (OKRs, Sales Maths, IPO math)",
            ].map((text, index) => (
              <li
                key={index}
                className="relative pl-6 text-sm sm:text-base md:text-lg leading-relaxed before:content-['•'] before:absolute before:left-0 before:top-1 before:text-base before:text-current"
              >
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* Right box */}
        <div className="bg-gray-100 text-black rounded-xl p-5 sm:p-6 md:p-8 max-w-xl w-full mx-auto flex flex-col">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 font-helvetica">
            Not for you if you:
          </h3>
          <ul className="space-y-4">
            {[
              "Want “motivation only” but won’t implement",
              "Think you already know everything",
              "Aren’t ready to think bigger or act faster",
            ].map((text, index) => (
              <li
                key={index}
                className="relative pl-6 text-sm sm:text-base md:text-lg leading-relaxed before:content-['•'] before:absolute before:left-0 before:top-1 before:text-base before:text-current"
              >
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>


      {/* CTA Box */}
      <a
        href="https://imjo.in/XMcBzg"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="group relative overflow-hidden bg-[#E31837] text-white bg-opacity-90 rounded-lg py-6 px-4 max-w-3xl mx-auto mt-10 text-center cursor-pointer hover:bg-opacity-100 transition-all duration-300 shadow-[0_10px_30px_-5px_rgba(227,24,55,0.9)] hover:shadow-[0_15px_40px_-5px_rgba(227,24,55,0.7)]">
          {/* Text content with higher z-index */}
          <div className="relative z-10">
            <h2 className="text-[15px] sm:text-[28px] md:text-[20px] uppercase tracking-wider  leading-snug">
              I'm ready to build an investible business → Register Now!
            </h2>
            <p className="text-[13px] sm:text-base md:text-xl text-white font-normal font-helvetica mt-2">
              <span className="line-through text-[#FFC107]">₹4,999</span>
              <span className="text-[#FFC107] font-bold">
                &nbsp;₹99<span className="text-[9px] lg:text-[15px] font-bold">  </span> Only
              </span>
              | Offer valid for the next 5 minutes only
            </p>
          </div>

          {/* Animation span - fixed className and positioning */}
           <span className="
    absolute top-0 -left-[45%] w-[45%] h-full 
    bg-white/50 z-0 
    transition-all duration-[1000ms] ease-[cubic-bezier(0.4,0,0.2,1)]
    [clip-path:polygon(0%_0%,55%_0%,100%_100%,25%_100%)]
    group-hover:left-full
    group-hover:opacity-0
  "></span>
  
  {/* Soft glow overlay */}
  <span className="
    absolute inset-0 bg-white/5
    opacity-0 group-hover:opacity-100
    transition-opacity duration-500
  "></span>
        </div>
      </a>


      {/* Loading GIF */}
      <div className="mt-6 mb-6">
        <img
          src={Loadgif}
          alt="Loading animation"
          className="mx-auto w-[90%] sm:w-[500px] max-w-full"
        />
      </div>
    </div>
  );
};

export default FitCriteriaSection;
