import React from "react";
import headingImg from "../src/assets/owner-name.png"; // SURESH MANSHARAMANI
import mentorImg from "../src/assets/mentor.png"; // mentor image
import Loadgif from '../src/assets/loading.gif';

const MentorSection = () => {
  return (
    <section className="bg-white pt-0 lg:pt-0 px-4 sm:px-6 md:px-12 lg:px-24 text-center">
    

      {/* Real Results Section */}
      <div className="bg-white py-12 px-0 sm:px-6 md:px-12 lg:px-72 text-left font-helvetica">
        {/* Heading */}
       <h2 className="text-center text-[30px]  lg:text-[60px] font-bold uppercase mb-12 tracking-tight leading-[20px] md:leading-[50px] whitespace-normal">
  <span className="text-black">REAL BUSINESS.</span> <br />
  <br className="block lg:hidden" />
  <span className="text-[#E31837]">REAL RESULTS.</span>
</h2>



        {/* Case Studies */}
        <div className="text-left max-w-xl mx-auto text-black space-y-8 text-sm sm:text-base md:text-lg font-helvetica">
          <div>
            <h3 className="text-[#E31837] font-bold text-base sm:text-lg md:text-xl font-helvetica">
              Dr. Vardhan, Hyderabad
            </h3>
            <p className="font-helvetica">From ₹5 Lakhs to ₹29 Lakhs revenue in just 90 days</p>
          </div>

          <div>
            <h3 className="text-[#E31837] font-bold text-base sm:text-lg md:text-xl font-helvetica">
              Paras Buildtech
            </h3>
            <p className="font-helvetica">
              Cleared ₹500 Cr+ unsold inventory → 80% sold
              <br />
              Launched 3 new real estate projects post workshop
            </p>
          </div>

          <div>
            <h3 className="text-[#E31837] font-bold text-base sm:text-lg md:text-xl font-helvetica">
              Bangalore Real Estate Team
            </h3>
            <p className="font-helvetica">Sales doubled: 25 → 50 apartments/month in 90 days</p>
          </div>

          <div>
            <h3 className="text-[#E31837] font-bold text-base sm:text-lg md:text-xl font-helvetica">
              Vikram Bansal, Nirvay Solutions
            </h3>
            <p className="font-helvetica">
              Hit last year’s revenue in 3 months
              <br />
              Now a ₹15 Cr company, prepping for IPO in Oct 2024
            </p>
          </div>

          <div>
            <h3 className="text-[#E31837] font-bold text-base sm:text-lg md:text-xl font-helvetica">
              Suraj Bode
            </h3>
            <p className="font-helvetica">
              Went from near suicide →<br />
              100+ member team, multiple branches, debt cleared
            </p>
          </div>
        </div>

        {/* CTA Box */}
<a
  href="https://imjo.in/XMcBzg"
  target="_blank"
  rel="noopener noreferrer"
>
  <div className="group relative overflow-hidden bg-[#E31837] text-white bg-opacity-90 rounded-lg py-6 px-2 md:px-4 max-w-3xl mx-auto mb-6 text-center mt-10 cursor-pointer transition-all duration-500 hover:bg-opacity-100 shadow-[0_10px_40px_rgba(227,24,55,0.4)] hover:shadow-[0_15px_50px_rgba(227,24,55,0.6)]">
  {/* Text content with subtle scale */}
  <div className="transform transition-transform duration-500 group-hover:scale-[1.015]">
    <h2 className="text-[15px] sm:text-[28px] md:text-[20px] uppercase tracking-wider leading-snug">
      YES, I WANT TO SCALE TO SAMRAT LEVEL – RESERVE MY SEAT
    </h2>
    <p className="text-sm md:text-xl text-white font-normal font-helvetica mt-2">
      This might be the single biggest shift your business ever makes.
    </p>
  </div>

  {/* Gentle white overlay */}
  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 ease-in-out"></span>
  
  {/* Smooth swipe animation */}
  
  
  {/* Subtle inner glow */}
  <span className="
    absolute top-0 -left-[45%] w-[45%] h-full 
    bg-white/50 z-0 
    transition-all duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)]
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
            className="mx-auto w-[300px] sm:w-[400px] md:w-[500px] max-w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default MentorSection;
