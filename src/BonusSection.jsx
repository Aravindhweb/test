import React from 'react';

// Assets
import plusBadge from '../src/assets/plus-badge.png';
import headingImage from '../src/assets/bonuses-heading.png';
import commonBookImage from '../src/assets/common-book.png';
import Loadgif from '../src/assets/loading.gif';

const bonuses = [
  {
    title: 'The SME to IPO Checklist™',
    worth: '₹4,999',
    description:
      'The step-by-step guide to plug every gap stopping you from becoming IPO-ready.',
  },
  {
    title: 'Growth Scorecard & Business Valuation Tool',
    worth: '₹6,999',
    description:
      'Get clarity on where you stand and what your business is truly worth.',
  },
  {
    title: '7 Mistakes That Kill IPO Dreams',
    worth: '₹3,999',
    description: 'This alone can save you crores in lost investor opportunities.',
  },
];

const BonusSection = () => {
  return (
    <div className="bg-white text-black px-4 sm:px-6 pt-28 pb-5 max-w-6xl mx-auto text-center font-helvetica">
      {/* Heading section */}
      <div className="relative mb-16">
        <div className="flex flex-col items-center relative">
          <img
            src={plusBadge}
            alt="Plus badge"
            className="absolute left-[-10px] sm:left-[16%] top-[-0px] lg:top-6 w-16 sm:w-[6rem]"
          />
          <h2 className="text-[30px] md:text-[80px] mb-3 leading-[10px] md:leading-[30px] font-bold uppercase">
            You’ll Get These
          </h2>
          <img src={headingImage} alt="Free Bonuses Heading" className="w-[45rem] max-w-full"/>
          
          <h3 className="text-[25px] md:text-[80px] leading-[0px] md:leading-[40px] font-semibold uppercase mt-6">
            When You Attend LIVE
          </h3>
        </div>
      </div>

      {/* Common Book Image */}
      <div className="flex justify-center mb-16">
        <img
          src={commonBookImage}
          alt="All bonus books"
          className="max-w-sm md:max-w-5xl"
        />
      </div>

      {/* Bonus Descriptions */}
      <div className="text-left max-w-xl mx-auto space-y-12 px-2 sm:px-0">
        {bonuses.map((bonus, index) => (
          <div key={index} className="space-y-3">
            <h3 className="text-2xl md:text-4xl text-[#E31837] uppercase font-bold font-helvetica ">
              BONUS #{index + 1}:
            </h3>

            <h4 className="text-[18px] md:text-xl capitalize leading-snug font-helvetica">
              {bonus.title}{' '}
              <span className="inline-block bg-[#49ADF4] text-white text-[18px] md:text-base  px-2 py-[2px] ml-2 rounded">
                (worth {bonus.worth})
              </span>
            </h4>

            <p className="text-gray-800 text-sm sm:text-lg font-helvetica">{bonus.description}</p>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <a
        href="https://imjo.in/XMcBzg"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="group relative bg-[#E31837] text-white bg-opacity-90 rounded-lg py-4 px-4 max-w-3xl mx-auto mt-14 mb-10 text-center cursor-pointer hover:bg-opacity-100 transition-all duration-300 shadow-[0_10px_30px_-5px_rgba(227,24,55,0.5)] hover:shadow-[0_15px_40px_-5px_rgba(227,24,55,0.7)]">
          <h2 className="text-[15px] sm:text-[20px] uppercase tracking-wider  leading-tight">
            I’m ready to build an investible business → Register Now!
          </h2>
          <p className="text-sm md:text-xl text-[#fff] font-normal font-helvetica mt-2">
            <span className="line-through text-[#FFC107]">₹4,999</span>{' '}
            <span className="text-[#FFC107] font-bold">
              ₹99<span className="text-[9px] lg:text-[15px] font-bold">  </span> Only
            </span>
            | Offer valid for the next 5 minutes only
          </p>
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
      <div className="mb-6">
        <img
          src={Loadgif}
          alt="Loading animation"
          className="mx-auto w-[280px] sm:w-[400px] md:w-[500px] max-w-full"
        />
      </div>
    </div>
  );
};

export default BonusSection;
