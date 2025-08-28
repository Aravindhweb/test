import React from 'react';
import headingImg from '../src/assets/sme-to-samrat.png'; // Red ribbon image
import workshopImg from '../src/assets/workshop-word.png'; // Handwritten "Workshop"

const SamratPitchSection = () => {
  return (
    <section className="text-center px-4 py-10 sm:py-4 bg-white text-black">
      {/* Top Headline */}
      <h2 className="text-5xl sm:text-5xl md:text-[80px] font-normal uppercase leading-[48px] md:leading-[75px] pt-10 sm:pt-0">
        Discover the Hidden <br /> Path From
      </h2>

      {/* Red Ribbon Image */}
      <div className="flex justify-center mt-[-10px] sm:mt-[-25px] mb-6 sm:mb-8">
        <img
          src={headingImg}
          alt="SME to Samrat"
          className="w-full max-w-[90%] sm:max-w-[600px] h-auto object-contain"
        />
      </div>

      {/* "If you're tired of" List */}
      <p className="text-xl sm:text-3xl mb-4 font-helvetica font-medium">If you're tired of:</p>

      <ul className="text-left max-w-3xl mx-auto space-y-3 text-sm sm:text-base md:text-lg leading-relaxed font-helvetica px-2 sm:px-0">
        {[
          "Working 24/7, but still stuck at the same revenue every year...",
          "Watching competitors raise funds while you struggle with cash flow...",
          "Feeling invisible to investors and unsure how to scale without chaos...",
          "Hiring & firing without building a real team...",
          "Operating on gut feeling instead of data, systems & OKRs...",
        ].map((text, idx) => (
          <li key={idx} className="relative pl-7">
            <span className="absolute left-0 top-0">🔥</span>
            {text}
          </li>
        ))}
      </ul>


      {/* Wake-Up Call Banner */}
      <div className="mt-10 sm:mt-12 mb-6 sm:mb-8">
        <div className="flex justify-center items-center flex-wrap gap-2 mt-6 sm:mt-8 mb-2">
          <p className="uppercase text-2xl sm:text-base md:text-3xl font-helvetica">Then this</p>
          <img
            src={workshopImg}
            alt="Workshop"
            className="h-10 sm:h-10 md:h-20 object-contain"
          />
          <span className="uppercase text-2xl sm:text-base md:text-3xl font-helvetica">is your</span>
        </div>

        <h3 className="mt-2 text-4xl sm:text-4xl md:text-[65px] uppercase tracking-tight font-semibold">
          Wake-Up Call
        </h3>
      </div>

      {/* Description */}
      <p className="max-w-4xl mx-auto text-base sm:text-base md:text-xl text-gray-800 mb-10 capitalize font-helvetica leading-relaxed">
        Suresh Mansharamani will personally walk you through the exact framework that turned hundreds
        of businesses into IPO-ready giants. No fluff. No “theory.” Just pure execution.
      </p>

      {/* CTA Banner */}
      <a
        href="https://imjo.in/XMcBzg"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className=" group relative bg-[#E31837] text-white bg-opacity-90 rounded-lg py-4 px-4 max-w-3xl mx-auto mt-10 mb-6 text-center cursor-pointer hover:bg-opacity-100 transition-all duration-300 shadow-[0_10px_30px_-5px_rgba(227,24,55,0.5)] hover:shadow-[0_15px_40px_-5px_rgba(227,24,55,0.7)]">
          <h2 className="text-[15px] sm:text-[28px] md:text-[20px] uppercase tracking-wider leading-snug">
            Live on Zoom | Limited Seats | Register Now Before It's Gone
          </h2>
          <p className="text-xs sm:text-sm md:text-xl text-[#fff] font-normal font-helvetica mt-2">
            <span className="line-through text-[#FFC107]">₹1,999</span>{' '}
            <span className="text-[#FFC107] font-bold">
              🡢 ₹99
              <span className="text-[9px] lg:text-[15px]  ml-0.5 mr-1 font-bold"></span>
              Only
            </span>
            | August 31 (3 Hours) Business Growth Workshop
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

    </section>
  );
};

export default SamratPitchSection;
