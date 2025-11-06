import React, { useRef } from "react";
import styles from "../page/Service.module.css";
import barbershop from "../assets/barbershop.png";      
// import technician from "../assets/technician.png"; 
 import cooking from "../assets/cooking.png"; 
// import facialmassage from "../assets/facial-massage.png";  
import paintroller from "../assets/paint-roller.png"; 
import insecticide from "../assets/insecticide.png"; 
import washingmachine from "../assets/washing-machine.png"; 
import skincare from "../assets/skin-care.png"; 
import electrician from "../assets/electrician.png"; 
import cleaning from "../assets/cleaning.png"; 
import haircutting from "../assets/hair-cutting.png";    
const services = [
  { title: "Women's Salon ", img:haircutting  },
  { title: "Men's Salon ", img:barbershop },
  { title: "Home Cleaning", img:  cleaning },
  { title: "Electrician ", img: electrician },
  { title: "Spa", img:skincare  },
  { title: "Painting & Waterproofing", img: paintroller },
  { title: "Pest Control", img:  insecticide},
  { title: "Laundry", img: washingmachine },
  { title: "Cooking", img: cooking },
];
// technician
const Service = () => {
  const scrollRef = useRef(null);
  let isDown = false;
  let startX;
  let scrollLeft;

  const handleMouseDown = (e) => {
    isDown = true;
    scrollRef.current.classList.add(styles.active);
    startX = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown = false;
    scrollRef.current.classList.remove(styles.active);
  };

  const handleMouseUp = () => {
    isDown = false;
    scrollRef.current.classList.remove(styles.active);
  };

  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // speed factor
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="max-w-7xl mt-5 mx-auto px-4 md:mb-20  select-none border rounded-md">
      <h2 className="text-2xl md:text-xl mt-3 font-outfit font-semibold text-gray-800 mb-2">
        What are you looking for?
      </h2>

      <div
        ref={scrollRef}
        className={`${styles.servicesScroll} flex gap-5 overflow-x-auto pb-4 cursor-grab`}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="min-w-[140px] flex flex-col items-center justify-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-3"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-12 h-12 object-contain mb-3"
            />
            <h3 className="text-sm font-medium text-center text-gray-700">
              {service.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
    
    
  );
};

export default Service;
