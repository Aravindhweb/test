import React from "react";
import headingImg from "../src/assets/owner-name.png"; // SURESH MANSHARAMANI
import mentorImg from "../src/assets/mentor.png"; // mentor image
import Loadgif from '../src/assets/loading.gif';


// ----------------------
// About Mentor Component
// ----------------------
const AboutMentor = () => {
  return (
    <section className="bg-white pt-12 lg:pt-16 px-4 sm:px-6 md:px-12 lg:px-24 text-center">
      {/* Title Text */}
      <h2 className="text-[35px] lg:text-[60px] font-extrabold uppercase text-black pt-14 leading-[30px] md:leading-[6rem]">
        About Your Mentor
      </h2>

      {/* Heading Image */}
      <div className="mb-0 md:mb-0">
        <img
          src={headingImg}
          alt="Suresh Mansharamani Heading"
          className="mx-auto max-w-full w-[400px] sm:w-[400px] md:w-[800px] relative -top-[12px] lg:-top-[52px]"
        />
      </div>

      {/* Mentor Image */}
      <div className="mb-0 md:mb-10">
        <img
          src={mentorImg}
          alt="Suresh Mansharamani"
          className="mx-auto max-w-full w-[380px] sm:w-[350px] md:w-full"
        />
      </div>
    </section>
  );
};

export default AboutMentor;