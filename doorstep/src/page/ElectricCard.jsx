import ElectricBorder from "../page/ElectricBorder";
import { Link } from "react-router-dom";

const ElectricCard = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center min-h-[70vh] md:min-h-[60vh] bg-white px-4 sm:px-8 md:px-16 py-10 gap-10">
      
      {/* 🔹 Left: Electric Image Section */}
      <div className="w-full md:w-1/2 flex justify-center">
        <ElectricBorder
          color="#00FFFF"
          speed={0.5}
          chaos={0.5}
          thickness={3}
          style={{ borderRadius: 20 }}
          className="bg-gradient-to-br from-[#020617] via-black to-[#001F1F] h-[340px] sm:h-[360px] md:h-[400px] w-[90%] sm:w-[380px] md:w-[320px] p-6 flex flex-col justify-between"
        >
          {/* 🔹 Top: Featured Badge + Title */}
          <div className="flex flex-col gap-3">
            <span className="bg-white/20 backdrop-blur-md text-xs px-3 py-1 rounded-full bg-green-700 uppercase tracking-wider self-start text-white font-medium">
              Featured
            </span>

            <div>
              <h2 className="text-2xl sm:text-3xl md:mt-10 mt-3 font-bold font-outfit text-cyan-300">
                Delicious Dish
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-2 font-outfit leading-snug">
                Savor the taste of perfection — freshly cooked and seasoned with love.
              </p>
            </div>
          </div>

          {/* 🔹 Center: Tags */}
          <div className="flex gap-3 mt-5 md:mt-20 sm:mt-10">
            <span className="inline-block font-outfit items-center gap-1 px-3 py-1 bg-yellow-300 rounded-full text-sm">
              <span>⭐</span>
            </span>
            <span className="inline-block font-outfit items-center gap-1 px-3 py-1 bg-red-600 rounded-full text-sm text-white">
              ❤️ Like
            </span>
          </div>

          {/* 🔹 Bottom: Explore Button */}
          <Link
            to="/food-details"
            className="mt-6 md:mt-5 block w-full font-outfit text-center bg-white/90 text-black py-2 rounded-lg font-semibold shadow-[0_0_15px_rgba(255,255,255,0.6)] hover:bg-white hover:shadow-[0_0_25px_rgba(0,255,255,0.8)] transition-all duration-300"
          >
            Explore
          </Link>
        </ElectricBorder>
      </div>

      {/* 🔹 Right: Text Content */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold font-outfit text-gray-900 mb-4 leading-tight">
          Delicious <span className="text-cyan-500 font-outfit">Dish</span>
        </h1>
        <p className="text-gray-600 font-outfit mb-4 sm:mb-6 text-base sm:text-lg">
          Enjoy your favorite dishes made with love and hygiene. Order from local restaurants or home chefs around you  Enjoy your favorite dishes made with love and hygiene. Order from local restaurants or home chefs around you.
        </p>
        <p className="text-gray-600 font-outfit mb-6 text-base sm:text-lg">
          Enjoy your favorite dishes made with love and hygiene. Order from local restaurants or home chefs around you Enjoy your favorite dishes made with love and hygiene. Order from local restaurants or home chefs around you.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="bg-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-600 transition">
            Watch Dishes
          </button>
        </div>
      </div>
    </section>
  );
};

export default ElectricCard;
