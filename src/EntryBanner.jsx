import React from "react";
import entryBannerImg from "../src/assets/heading.png"; // ₹99 ENTRY image

const EntryBanner = () => {
  return (
    <section className="bg-[#F7F7F5] pt-16 sm:pt-20 pb-10 sm:pb-24 px-4 sm:px-6 md:px-12 lg:px-24 text-center">
      {/* ₹99 ENTRY Image */}
      <div className="mb-8 sm:mb-4">
        <img
          src={entryBannerImg}
          alt="₹99 Entry"
          className="mx-auto w-[280px] sm:w-[260px] md:w-[580px]"
        />
      </div>

      {/* Bullet Points */}
      <ul className="mt-10 sm:mt-12 space-y-4 text-left max-w-sm mx-auto px-1 sm:px-0">
        <li className="flex items-baseline sm:items-baseline gap-3">
          <span className="text-red-600 text-xl sm:text-2xl mt-1">●</span>
          <p className="text-black text-base sm:text-xl font-helvetica">
            Join this movement.
          </p>
        </li>
        <li className="flex items-baseline sm:items-baseline gap-3">
          <span className="text-red-600 text-xl sm:text-2xl mt-1">●</span>
          <p className="text-black text-base sm:text-xl font-helvetica">
            Show up for 3 hours.
          </p>
        </li>
        <li className="flex items-baseline sm:items-baseline gap-3">
          <span className="text-red-600 text-xl sm:text-2xl mt-1">●</span>
          <p className="text-black text-base sm:text-xl font-helvetica">
            Leave with a blueprint to become the{" "}
            <span className="bg-[#f2da97] font-bold px-1">
              Samrat of your industry.
            </span>
          </p>
        </li>
      </ul>
    </section>
  );
};

export default EntryBanner;
