
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

import img1 from "../assets/img1.webp";      
import img2 from "../assets/img2.webp";  
import img3 from "../assets/img3.webp";  
import img4 from "../assets/img4.webp"; 
import img5 from "../assets/img5.webp"; 
import img6 from "../assets/img6.webp"; 

const services = [
  {
    id: 1,
    title: "Get experts in 2 hours at ₹149",
    subtitle: "Electricians, plumbers, carpenters",
    img: img1,
    link: "/book/electrician"
  },
  {
    id: 2,
    title: "Home painting & waterproofing",
    subtitle: "Pay after 100% satisfaction",
    img: img2,
    link: "/book/painting"
  },
  {
    id: 3,
    title: "Bathroom deep cleaning",
    subtitle: "Trained & background-verified",
    img: img3,
    link: "/book/cleaning"
  },
  {
    id: 4,
    title: "AC Service & Repair",
    subtitle: "Quick and affordable",
    img: img4,
    link: "/book/ac"
  },
  {
    id: 5,
    title: "Pest Control Service",
    subtitle: "Safe for kids & pets",
    img: img5,
    link: "/book/pest"
  },
  {
    id: 6,
    title: "Salon for Men",
    subtitle: "Expert grooming at home",
    img: img6,
    link: "/book/salon"
  },
  
];

const CardCarousel = () => {
  return (
  <div className="px-[1cm] md:px-[2cm] sm:px-6 pb-14 mt-10">
  <Swiper
    slidesPerView={3}
    spaceBetween={16}
    pagination={{ clickable: true }}
    modules={[Pagination]}
    breakpoints={{
      0: { slidesPerView: 1 },        
      640: { slidesPerView: 1.5 },    
      768: { slidesPerView: 2 },      
      1024: { slidesPerView: 3 },     
    }}
    className="cursor-grab"
  >
    {services.map((service) => (
      <SwiperSlide key={service.id}>
        <a
          href={service.link}
          className="block rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
        >
          <div
            className="h-56 bg-cover bg-center flex flex-col justify-between p-5 text-white"
            style={{
              backgroundImage: `url(${service.img})`,
            }}
          >
            {/* <div>
              <h3 className="text-lg font-semibold drop-shadow-md">
                {service.title}
              </h3>
              <p className="text-sm mt-1 drop-shadow-sm">
                {service.subtitle}
              </p>
            </div> */}
            {/* <button className="bg-white text-black text-sm font-medium px-4 py-2 rounded-md w-fit hover:bg-gray-200">
              Book now
            </button> */}
          </div>
        </a>
      </SwiperSlide>
    ))}
  </Swiper>
</div>

  );
};

export default CardCarousel;
