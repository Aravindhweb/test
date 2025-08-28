import React from 'react';

const RibbonBanner = () => {
  const text = (
  <>
    ₹99<span className="text-[15px] font-bold"> </span> ONLY | 3-HOUR LIVE POWER WORKSHOP ★
  </>
);


  const ribbons = [
    {
      top: 'top-12',
      rotate: 'rotate-[5deg]',
      bg: 'bg-[#e91c2d]',
      textColor: 'text-white',
      z: 'z-30',
    },
    {
      top: 'top-24',
      rotate: '-rotate-[3deg]',
      bg: 'bg-black',
      textColor: 'text-[#e91c2d]',
      z: 'z-20',
    },
  ];

  return (
    <div className="relative w-full h-[12rem] md:h-72 overflow-hidden bg-white">
      {ribbons.map((ribbon, index) => (
        <div
          key={index}
          className={`absolute ${ribbon.top} -left-1/2 w-[160%] ${ribbon.rotate} ${ribbon.bg} ${ribbon.z} py-4 md:py-6`}
        >
          <div className="overflow-hidden w-full">
            <div
              className={`flex animate-marquee whitespace-nowrap ${ribbon.textColor} font-bold text-xl uppercase`}
            >
              {[...Array(20)].map((_, i) => (
                <span key={i} className="mr-4 flex items-center gap-1">
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RibbonBanner;
