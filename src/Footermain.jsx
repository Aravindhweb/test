import React, { useEffect, useState } from "react";
import stopwatchIcon from "../src/assets/download.png"; // adjust the path


const Footer = ({ openPopup }) => {
    const [timeLeft, setTimeLeft] = useState(3 * 60 + 36); // 3 min 36 sec
    const [showFooter, setShowFooter] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    // Countdown Timer
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Format MM:SS
    const formatTime = (secs) => {
        const minutes = String(Math.floor(secs / 60)).padStart(2, "0");
        const seconds = String(secs % 60).padStart(2, "0");
        return `${minutes} : ${seconds}`;
    };

    // Detect scroll direction
    useEffect(() => {
        const handleScroll = ({ openPopup }) => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 150) {
                setShowFooter(true);
            } else {
                setShowFooter(false);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <>
            <div className="pb-2 lg:pb-[3rem]">
                <footer
                    className={`fixed bottom-0 left-0 w-full transition-transform duration-500 z-50 ${showFooter ? "translate-y-0" : "translate-y-full"
                        }`}
                >
                    <div
                        className="bg-[#d2f801] text-white py-2 md:py-6 px-6 lg:px-51 flex flex-col lg:flex-row 
          items-center lg:items-center
          justify-center lg:justify-center
          font-anton space-y-6 lg:space-y-0 
          text-center lg:text-right"
                    >
                        {/* LEFT */}
                        <div className="flex flex-col items-center lg:items-center w-full lg:w-1/2 space-y-2 text-black ">
                            <div className="flex items-center gap-4 w-full justify-center lg:justify-center">
                                <img
                                    src={stopwatchIcon}
                                    alt="Stopwatch"
                                    className="w-6 h-6 sm:w-14 sm:h-14"
                                />
                                <span className="text-2xl sm:text-5xl font-extrabold">
                                    {formatTime(timeLeft)}
                                </span>
                            </div>

                            {/* ✅ Only show on desktop */}
                            <div className="hidden lg:flex flex-col text-center items-center space-y-1 text-black ">
                                <span className="uppercase text-base sm:text-xl font-helvetica">
                                    HURRY! ONLY 78 SEATS LEFT FOR ₹99
                                    <span className="text-[10px] lg:text-[14px] ml-1"></span>
                                </span>

                                <span className="text-xs sm:text-sm text-black opacity-90 font-helvetica leading-snug">


                                    LIVE 3-HOUR BUSINESS GROWTH MASTERCLASS
                                    <br />
                                    Hosted by Suresh Mansharamani – India’s No.1 Business Growth & IPO Coach
                                </span>

                            </div>

                        </div>

                        {/* RIGHT */}
                        <button
  onClick={() => window.open('https://imjo.in/XMcBzg', '_blank')}
  className="relative overflow-hidden bg-black group hover:bg-neutral-800 text-white font-extrabold uppercase px-8 sm:px-14 py-4 md:py-6 rounded-lg shadow-xl text-center"
>
  {/* Label and Ticket Image Side-by-Side */}
  <div className="relative z-10 flex items-center justify-center gap-2">
    <span className="
  inline-block w-4 h-4 sm:w-4 sm:h-4 md:w-6 md:h-6 
  rounded-full bg-red-500 
  animate-[blink_1.5s_ease-in-out_infinite]
"></span>
    <span className="block font-helvetica text-sm sm:text-2xl leading-tight">
      RUSH ME A SEAT
    </span>
    
  </div>

  {/* Subtext */}
  <div className="text-xs sm:text-sm font-semibold mt-4 font-bebaspro whitespace-nowrap relative z-10">
    Live on Zoom | Limited Seats | No Recordings
  </div>

  {/* Animated White Slide */}
  <span className="absolute left-0 top-0 h-full w-[50%] bg-white opacity-20 z-0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-300 ease-in-out" />
</button>


                    </div>
                </footer>
            </div>
        </>
    );
};

export default Footer;
