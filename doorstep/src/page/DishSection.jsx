import React from "react";
import CardFlip from "../page/CardFlip";

const DishSection = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 px-6 py-12 md:py-20">
      
      {/* 🔹 Left: CardFlip */}
      <div className="w-full md:w-1/2 flex justify-center">
        <CardFlip />
      </div>

      {/* 🔹 Right: Text Content */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold font-outfit text-gray-900 mb-4 leading-tight">
          Delicious <span className="text-orange-400 font-outfit">Dish</span>
        </h1>

        <p className="text-gray-600 font-outfit mb-4 sm:mb-6 text-base sm:text-lg">
          Taste perfection with every bite — cooked fresh and delivered fast to your doorstep. Enjoy your favorite dishes made with love and hygiene. Order from local restaurants or home chefs around you.
        </p>

        <p className="text-gray-600 font-outfit mb-6 text-base sm:text-lg">
          Taste perfection with every bite — cooked fresh and delivered fast to your doorstep.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="bg-orange-400 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition">
            Watch Dishes
          </button>
        </div>
      </div>
    </section>
  );
};

export default DishSection;
