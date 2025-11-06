import React from "react";

const Slide = () => {
  const fruits = ["Italian", "Japanese", "Chinese", "Thai", "Mexican","French","Drinks","Desserts","Starters"];
  const allFruits = [...fruits, ...fruits];

  return (
    <div className="w-full flex justify-center py-6 bg-white">
      {/* Outer container with 3cm margin on both sides */}
      <div className="overflow-hidden relative max-w-[75%] mx-auto" >
        {/* Left fade */}
        <div className="absolute left-0 top-0 h-full w-12 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>

        {/* Marquee track */}
        <div className="marquee-inner flex gap-10 whitespace-nowrap will-change-transform">
          {allFruits.map((fruit, index) => (
            <span
              key={index}
              className="text-2xl font-semibold font-outfit text-gray-800 hover:text-green-600 transition-colors duration-300"
            >
              {fruit}
            </span>
          ))}
        </div>

        {/* Right fade */}
        <div className="absolute right-0 top-0 h-full w-12 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>

        {/* Animation */}
        <style>{`
          .marquee-inner {
            display: inline-flex;
            animation: scrollText 12s linear infinite;
          }

          @keyframes scrollText {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default Slide;
