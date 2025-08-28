import React from 'react';
import flashIcon from '../src/assets/flash-icon.png'; // ⚡ icon
import headingBanner from '../src/assets/heading-banner.png'; // full image banner
import Loadgif from '../src/assets/loading.gif';

const workshopItems = [
  {
    title: 'Make Your',
    highlight: 'Business IPO-Ready',
    description:
      'Learn when and how to list on BSE SME - even if you’ve never raised funds',
  },
  {
    title: 'Systemise & Scale Without Chaos',
    description:
      'Dashboards, SOPs & checklists that run the business without you',
  },
  {
    title: '90-Day OKRs That Drive Execution',
    description:
      'Turn vision into results with a performance-driven team',
  },
  {
    title: 'Attract Investors Without Pitching',
    description:
      'Use profitability math & positioning to make investors chase you',
  },
  {
    title: 'Think Like an Empire-Builder',
    description:
      'Shift from operator to visionary founder with 10X clarity',
  },
  {
    title: 'Q&A WITH SURESH SIR',
    description:
      'Ask your business questions and get direct answers',
  },
];

const HighVoltageWorkshop = () => {
  return (
    <div className="bg-black text-white px-4 sm:px-6 pt-20 pb-10 md:pb-24">
      {/* Heading */}
      <h2 className="text-2xl sm:text-4xl md:text-[80px] text-center uppercase leading-tight sm:leading-[88px] mb-6 sm:mb-10">
        What You’ll <br className="hidden sm:block" /> Discover Inside This
      </h2>

      {/* Banner */}
      <div className="w-full flex justify-center -mt-6 sm:-mt-14 mb-12">
        <img
          src={headingBanner}
          alt="High Voltage Workshop Banner"
          className="w-full max-w-[500px] sm:max-w-[600px] md:max-w-[780px]"
        />
      </div>

      {/* Workshop Items */}
      <div className="space-y-8 max-w-2xl md:max-w-3xl mx-auto">
        {workshopItems.map((item, index) => (
          <div key={index} className="flex flex-col space-y-3">
            <div className="flex items-start gap-3 sm:gap-4">
              <img
                src={flashIcon}
                alt="Flash icon"
                className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
              />
              <div>
                <h3 className="text-base sm:text-xl md:text-2xl leading-snug capitalize font-helvetica font-bold">
                  {item.title}{' '}
                  {item.highlight && (
                    <span className="bg-[#49ADF4] text-white px-1 inline capitalize">
                      {item.highlight}
                    </span>
                  )}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 mt-1 capitalize font-helvetica">
                  {item.description}
                </p>
              </div>
            </div>
            <hr className="border-t border-gray-600 mt-2" />
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <p className="text-sm sm:text-base md:text-lg text-gray-400 mt-12 text-center font-helvetica px-2">
        This is not another gyaan session. It's a 3-hour blueprint to make your
        business IPO-ready, scalable, and self-running, even if you're starting small.
      </p>

      {/* CTA Box */}
      <a
  href="https://imjo.in/XMcBzg"
  target="_blank"
  rel="noopener noreferrer"
  className="block" // Added block display
>
  <div className="relative overflow-hidden group bg-[#E31837] text-white bg-opacity-90 rounded-lg py-4 px-4 max-w-3xl mx-auto mt-10 mb-6 text-center cursor-pointer hover:bg-opacity-100 transition-all duration-300 shadow-lg hover:shadow-xl shadow-[0_10px_30px_-5px_rgba(227,24,55,0.9)]">
    {/* Text content with higher z-index */}
    <div className="relative z-10">
      <h2 className="text-[15px] sm:text-3xl md:text-[20px] uppercase tracking-wider leading-tight">
        I'm ready to build an investible business → Register Now!
      </h2>
      <p className="text-xs sm:text-sm md:text-xl text-white font-normal font-helvetica mt-1">
        <span className="line-through text-[#FFC107]">₹4,999</span>{' '}
        <span className="text-[#FFC107] font-bold">
          ₹99<span className="text-[9px] lg:text-[15px] mr-0 font-bold">  </span>Only
        </span>
        | Offer valid for the next 5 minutes only
      </p>
    </div>

    {/* Animation element - fixed className and positioning */}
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
        <img src={Loadgif} alt="Loading animation" className="mx-auto w-[300px] sm:w-[400px] md:w-[500px] max-w-full" />
      </div>
    </div>
  );
};

export default HighVoltageWorkshop;
