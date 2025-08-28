import React from 'react';
import Texthead from '../src/assets/head-text.png';
import starsImg from '../src/assets/star.png';
import profileImg from '../src/assets/profile.png';
import AryanImg from '../src/assets/Aryan Prem Rana.png';
import VandanaImg from '../src/assets/Vandana Chhabra.png';
import Loadgif from '../src/assets/loading.gif';

const videoIDs = [
  'apww3636p2',
  'o1gtg9rr03',
  'ducpsneh74',
  '46l2j9ys0v',
  '2xudgc8780',
  'ydpcww2kw8',
];
const testimonials = [
  {
    name: "Wosa (Vikrant)",
    date: "May 17, 2025",
    text: `Exceptional Mentor & Business Coach!<br /><br />
    Suresh Mansharamani is a truly inspiring mentor and business coach. His deep knowledge, practical strategies, and real-world experience make a significant impact on personal and professional growth.<br />
    His guidance is not just theoretical but highly actionable, helping individuals and businesses achieve remarkable success.<br /><br />
    If you're looking for someone who can provide clarity, motivation, and proven techniques to scale your business or improve leadership skills, Suresh Mansharamani is the right person to follow. Highly recommended!`,
    title: "E-commerce Store owner",
    profile: profileImg,
  },
  {
    name: "Aryan Prem Rana",
    date: "Jun 14, 2025",
    text: `Exceptional Coaching Beyond MBA Standards "The Art of Disruption". Attending The Art of Disruption session with Mr Suresh Mansharamani at Tajuba Academy was a game-changer. Suresh Sir's practical insights go beyond what an MBA teaches, offering real-world strategies for challenging the status quo and excelling in today’s business world. His unique approach, enriched with real examples, left me empowered and equipped with actionable tools. I highly recommend this session for anyone seeking to gain a competitive edge. Thank you Sir for great insights.`,
    title: "E-commerce Specialist",
    profile: AryanImg,
  },
  {
    name: "Vandana Chhabra",
    date: "Mar 20, 2025",
    text: `Suresh Mansharmani sir is an incredibly speaker. His sessions are filled with energy and powerful messages that resonate deeply. After attending his talk, I felt more empowered to face challenges and pursue my goals with renewed determination. Highly recommended to all`,
    title: "Digital Marketing Consultant",
    profile: VandanaImg,
  },
];

const TestimonialGrid = () => {
  return (
    <section className="bg-white text-black py-2 lg:py-12 px-0 md:px-4">
      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h2 className="text-[40px] md:text-[58px] font-black leading-[38px] md:leading-[55px] uppercase tracking-wide text-black">
          SEE WHY{' '}
          <span className="inline-block align-middle relative mx-2 -left-4 -top-2 md:-left-6 md:-top-2">
            <img
              src={Texthead}
              alt="Thousands of People"
              className="h-16 md:h-24 lg:h-24 w-auto object-contain inline-block"
            />
          </span>
          <br />
          OF PEOPLE ARE RAVING ABOUT THIS EVENT...
        </h2>
      </div>

      {/* Wistia Videos */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {videoIDs.map((id, index) => (
          <div key={index} className="relative overflow-hidden aspect-video">
            <style>{`
              wistia-player[media-id='${id}']:not(:defined) {
                background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/${id}/swatch');
                display: block;
                filter: blur(5px);
                padding-top: 56.25%;
              }
            `}</style>
            <wistia-player
              media-id={id}
              aspect="1.7777777777777777"
            ></wistia-player>
          </div>
        ))}
      </div> */}


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
  {videoIDs.map((id, index) => (
    <div
      key={index}
      className="relative overflow-hidden aspect-video shadow-lg rounded-xl bg-white h-[101%]"
    >
      <style>{`
        wistia-player[media-id='${id}']:not(:defined) {
          background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/${id}/swatch');
          display: block;
          filter: blur(5px);
          padding-top: 56.25%;
        }
      `}</style>
      <wistia-player
        media-id={id}
        aspect="1.7777777777777777"
      ></wistia-player>
    </div>
  ))}
</div>



      

      {/* Text Testimonials */}
      <div className="text-center px-4 sm:px-6 lg:px-8 py-0 md:py-12 mt-20">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="max-w-5xl mx-auto bg-[#fff2c9] border border-[#f8d57b] rounded-2xl px-6 sm:px-10 lg:px-[100px] py-8 sm:py-12 relative text-left mb-8"
          >
            {/* Star rating and date */}
            <div className="flex items-center mb-4">
              <img src={starsImg} alt="5-star rating" className="h-5 mr-3" />
              <span className="text-black text-base font-helvetica">{testimonial.date}</span>
            </div>

            {/* Testimonial Content */}
            <p
              className="text-sm sm:text-base text-black leading-relaxed mb-6 font-helvetica"
              dangerouslySetInnerHTML={{ __html: testimonial.text }}
            ></p>

            {/* Author */}
            <div className="flex items-center flex-wrap gap-3">
              <img
                src={testimonial.profile}
                alt={testimonial.name}
                className="h-12 w-12 sm:h-14 sm:w-14 object-cover"
              />
              <div>
                <p className="text-black text-sm sm:text-base font-semibold font-helvetica">
                  {testimonial.name}
                </p>
                <p className="text-gray-600 text-sm font-helvetica">{testimonial.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Block */}
  <a
  href="https://imjo.in/XMcBzg"
  target="_blank"
  rel="noopener noreferrer"
>
  <div
    className="
      group relative bg-[#E31837] text-white bg-opacity-90 rounded-lg py-4 px-4
      max-w-3xl mx-2 sm:mx-auto mb-10 text-center cursor-pointer
      hover:bg-opacity-100 transition-all duration-300
      shadow-[0_10px_30px_-5px_rgba(227,24,55,0.5)]
      hover:shadow-[0_15px_40px_-5px_rgba(227,24,55,0.7)]
    "
  >
    <h2 className="text-[15px] sm:text-[20px] uppercase tracking-wider">
      LIVE on Zoom | Limited Seats | Register Now Before It's Gone
    </h2>
    <p className="text-sm md:text-lg font-normal font-helvetica mt-2">
      <span className="text-[#FFC107] font-bold">5,000+</span> Businesses Already Scaled - You're Next.
    </p>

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
        <img
          src={Loadgif}
          alt="Loading animation"
          className="mx-auto w-[280px] sm:w-[400px] md:w-[500px] max-w-full"
        />
      </div>
    </section>
  );
};

export default TestimonialGrid;
