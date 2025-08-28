import React from 'react';
import badgeImage from './assets/money-badge.png'; // left circular badge
import bannerImage from './assets/money-back-banner.png'; // red ripped banner

const MoneyBackGuarantee = () => {
  return (
    <section className="bg-[#F7F7F5] py-8 md:py-16 px-4">
      <div className="max-w-5xl mx-auto text-center">
        {/* Top images: badge + banner */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8 relative">


          {/* Heading + Banner */}
          <div className="text-center md:text-center relative">
            <h2 className="text-[40px] md:text-[50px] font-black uppercase text-black tracking-tight leading-tight">
              BACKED BY
            </h2>

            {/* Banner Image - Responsive adjustments */}
            <img
              src={bannerImage}
              alt="100% Money Back Guarantee"
              className="w-[260px] md:w-[580px] mx-auto md:mx-0 -mt-4 md:-mt-8 md:-ml-14 relative z-10"
            />
          </div>
        </div>

        {/* Paragraph content */}
        <div className="text-black text-sm md:text-xl text-left leading-relaxed max-w-3xl mx-auto space-y-5">
          <p className='font-helvetica'>
            I give you a 100% guarantee that you’ll love this 3-hour workshop
            and if you don’t I’ll return your money back and let you keep all the
            bonus anyway. No questions asked. 100% money back guarantee.
          </p>

          <p className='font-helvetica'> 
            You just need to send me your receipt to the WhatsApp group
            admin or email us and I’ll give you back your money with no
            questions asked.
          </p>

          <p className='font-helvetica'><strong>Sound fair?</strong></p>
        </div>
      </div>
      
    </section>
  );
};

export default MoneyBackGuarantee;
