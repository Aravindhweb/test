import React from 'react';
import summitLogo from '../src/assets/summit-logo.png';
import bannerTape from '../src/assets/text-1.png';
import bannerTapenew from '../src/assets/red-texture-gray.png';
import Loadgif from '../src/assets/loading.gif';
import Grouplogo from '../src/assets/group-logo.png';
import RedStar from '../src/assets/red-star.png';
import WhiteStar from '../src/assets/white-star.png';

const SamratHero = () => {
  const items = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    star: i % 2 === 0 ? RedStar : WhiteStar,
  }));

  return (
    <div className="relative overflow-visible bg-[#E31837] text-white">
      {/* ✅ Main Section */}
      <section className="relative z-10 pb-20 sm:pb-32">
        {/* Top Banner */}
        <div className="bg-black text-sm sm:text-base py-3 sm:py-4 text-center px-4 font-helvetica">
   🔥 Today Only: Grab Your Summit Pass for Just <span className="text-[#FFC107]"> ₹99 </span>
 <span className='line-through text-[#FFC107]'>(Worth ₹4,999+)</span>🔥</div>


        {/* Summit Logo */}
        <div className="flex justify-center py-6">
          <img src={summitLogo} alt="Business Samrat Summit" className="h-10 sm:h-20 md:h-28 object-contain" />
        </div>

        {/* Announcement */}
   <div className="flex justify-center mb-6 sm:mb-8 px-4">
  <div className="bg-black px-4 py-2 rounded-full text-[12px] sm:text-xs md:text-lg font-extralight tracking-wide font-helvetica uppercase flex items-center gap-2 text-center">
    <span className="w-16 h-6 sm:w-4 sm:h-4 md:w-6 md:h-6 rounded-full bg-red-500 animate-blink"></span>
    Attention Founders: Is Sunday, 31 Aug, Business Samrat™ Summit jo reveal karegi growth ke 3 asli shortcuts!
  </div>
</div>


        {/* Headline */}
        <div className="text-center px-2 md:px-4 max-w-7xl mx-auto">
<h1 className="text-[30px] sm:text-xl md:text-[85px] font-light leading-[45px] sm:leading-[1.2] md:leading-[100px] uppercase pt-2 sm:pt-6">
Banaye Apna Business Samrat™ Empire 
“₹1 CR से ₹100 CR+ तक पहुँचने का Proven Growth Formula
बिना 7 दिन, 18 घंटे की मेहनत के”
</h1>

          {/* Tape Image */}
          {/* <div className="flex justify-center mt-[-20px] mb-[-6px] sm:mt-[-30px] sm:mb-[-10px]">
            <img src={bannerTape} alt="Business Owner..." className="w-full max-w-[90%] sm:max-w-[700px] h-auto object-contain" />
          </div> */}

          {/* Subheadline */}
          {/* <h2 className="text-3xl sm:text-3xl md:text-[60px] leading-[1.3] md:leading-[70px] uppercase mt-8 sm:mt-12">
            To a Highly Investible Empire Builder Ready for IPO
          </h2> */}
        </div>

        {/* Final Tape */}
        {/* <div className="flex justify-center mt-[-10px] sm:mt-[-20px]">
          <img src={bannerTapenew} alt="In 3 hours flat" className="w-full object-contain" />
        </div> */}

     <p className="text-center font-helvetica md:text-xl pt-2 p-2 md:p-0 text-sm max-w-5xl mx-auto">
  Discover the tested strategies, systems, and shortcuts India’s fastest-growing founders 
  are using right now to scale beyond limits and how you can apply them to multiply your business without burning out.
</p>


<div className="flex justify-center my-6">
  <div className="w-full max-w-3xl">
    <script src="https://fast.wistia.com/player.js" async></script>
    <script src="https://fast.wistia.com/embed/o4lo0yllgz.js" async type="module"></script>
    <style>
      {`wistia-player[media-id='o4lo0yllgz']:not(:defined) {
        background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/o4lo0yllgz/swatch');
        display: block;
        filter: blur(5px);
        padding-top:56.25%;
      }`}
    </style>
    <wistia-player media-id="o4lo0yllgz" aspect="1.7777777777777777"></wistia-player>
  </div>
</div>


        {/* Info Banner */}
<a
  href="https://imjo.in/XMcBzg"
  target="_blank"
  rel="noopener noreferrer"
  className="block group"
>
  <div
    className="
      group relative overflow-hidden bg-black rounded-lg py-4 px-4 
      max-w-2xl mx-2 sm:mx-auto mt-8 sm:mt-10 mb-6 text-center cursor-pointer
      transition-all duration-300 shadow-lg hover:shadow-xl
    "
  >
    {/* Text content */}
    <div className="relative z-10">
      <h2 className="text-[18px] sm:text-[28px] md:text-[20px] uppercase tracking-wider leading-tight text-white">
        Live on Zoom | Limited Seats | No Recordings
      </h2>
      <p className="text-xs sm:text-sm md:text-sm text-white font-helvetica mt-1">
        August 31 (3 Hours) Power Zoom Workshop{" "}
        <span className="line-through text-yellow-500">₹4,999</span> worth – yours
        for{" "}
        <span className="text-yellow-500 font-bold">
          ₹99
          <span className="text-[10px] lg:text-[18px] font-normal"></span> today!
        </span>
      </p>
    </div>

    {/* Animation elements */}
    <span
      className="
        absolute top-0 -left-[45%] w-[45%] h-full 
        bg-white/50 z-0 
        transition-all duration-[1000ms] ease-[cubic-bezier(0.4,0,0.2,1)]
        [clip-path:polygon(0%_0%,55%_0%,100%_100%,25%_100%)]
        group-hover:left-full
        group-hover:opacity-0
      "
    ></span>

    {/* Soft glow overlay */}
    <span
      className="
        absolute inset-0 bg-white/5
        opacity-0 group-hover:opacity-100
        transition-opacity duration-500
      "
    ></span>
  </div>
</a>



        {/* Loading GIF */}
        <div className="mb-6">
          <img src={Loadgif} alt="Loading animation" className="mx-auto w-[90%] sm:w-[500px] max-w-full" />
        </div>

        {/* Logos */}
        <div className="mt-6 sm:mt-10">
          <img src={Grouplogo} alt="Featured logos" className="mx-auto max-w-xs sm:max-w-2xl md:max-w-3xl w-full" />
        </div>
      </section>

      {/* ✅ Slanted Marquee Overlay */}
      <div className="absolute bottom-[-35px] left-0 w-full z-[999] pointer-events-none">
        <div className="rotate-[-2deg] bg-black py-3 sm:py-4 w-[130vw] -ml-[15vw]">
          <div className="flex animate-marquee">
            <div className="flex shrink-0 whitespace-nowrap text-white font-bold uppercase text-xs sm:text-base md:text-[22px] tracking-wider">
              {items.map(({ id, star }) => (
                <div key={id} className="flex items-center px-3 sm:px-6 gap-2">
                  <span className="text-[#FF1D25] text-xl sm:text-2xl md:text-3xl font-bold">
                    ₹99<span className="text-[20px]  font-weight"></span>Today!
                  </span>
                  <span className="text-white">|</span>
                  <span className="text-white">3-Hour Live Power Workshop</span>
                  <img src={star} alt="star" className="w-4 h-4 sm:w-6 sm:h-8 object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
{/* End of Slanted Marquee Overlay */}

    </div>
  );
};

export default SamratHero;
