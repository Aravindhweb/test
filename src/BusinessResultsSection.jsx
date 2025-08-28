import React from "react";
import Loadgif from '../src/assets/loading.gif';

const RealBusinessSection = () => {
  return (
    <section className="mt-0 md:mt-0 text-center px-4 py-8 lg:py-2 bg-white text-black font-sans">
      {/* Heading */}
      {/* <h2 className="text-[35px] sm:text-[100px] font-extrabold">
        <span className="text-black">REAL BUSINESS.</span>{" "}
        <span className="text-red-600">REAL RESULTS.</span>
      </h2> */}

      {/* Bullet List */}
      {/* <ul className="mt-8 md:mt-14 space-y-4 text-base sm:text-lg text-left max-w-2xl mx-auto font-medium">
        <li className="flex items-start">
          <span className="text-red-600 mr-3 text-xl leading-none">●</span>
          <span>Not Just Gyaan.</span>
        </li>
        <li className="flex items-start">
          <span className="text-red-600 mr-3 text-xl leading-none">●</span>
          <span>No Motivation Hype.</span>
        </li>
        <li className="flex items-start">
          <span className="text-red-600 mr-3 text-xl leading-none">●</span>
          <span>
            Just pure{" "}
            <span className="bg-[#49ADF4] text-black font-semibold px-1">
              execution that gets you investor-ready.
            </span>
          </span>
        </li>
      </ul> */}

      {/* CTA Box */}
    <a
        href="https://imjo.in/XMcBzg"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className=" group relative bg-[#E31837] text-white bg-opacity-90 rounded-lg py-4 px-4 max-w-3xl mx-auto mt-10 mb-6 text-center cursor-pointer hover:bg-opacity-100 transition-all duration-300 shadow-[0_10px_30px_-5px_rgba(227,24,55,0.5)] hover:shadow-[0_15px_40px_-5px_rgba(227,24,55,0.7)]">
          <h2 className="text-[15px] sm:text-[28px] md:text-[20px] uppercase tracking-wider  leading-snug">
            Live on Zoom | Limited Seats | Register Now Before It's Gone
          </h2>
          <p className="text-xs sm:text-sm md:text-lg text-[#fff] font-normal font-helvetica mt-2">
            <span className="line-through text-[#FFC107]">₹1,999</span>{' '}
            <span className="text-[#FFC107] font-bold">
              🡢 ₹99
              <span className="text-[9px] lg:text-[17px]  ml-0.5 font-bold mr-1"></span>
              Only
            </span>
            | 3-Hour Business Growth Workshop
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
      <div className="mt-6 mb-6">
        <img src={Loadgif} alt="Loading animation" className="mx-auto w-[500px] max-w-full" />
      </div>

    </section>
  );
};

export default RealBusinessSection;
