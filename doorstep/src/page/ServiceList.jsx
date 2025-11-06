import React from "react";
import { useNavigate } from "react-router-dom";

import Slide1 from "../assets/Slide1.jpg";
import acservice from "../assets/acservice.jpg";
import bedroom from "../assets/bedroom.jpg";
import haircutting from "../assets/haircutting.jpg";
import mostelectrician from "../assets/electrician.jpg";
import painting from "../assets/painting.jpg";
import womensalon from "../assets/womensalon.jpg";
import carwash from "../assets/carwash.jpg";
import plumbingservice from "../assets/plumbingservice.jpg";
import FurnitureAssembly from "../assets/FurnitureAssembly.jpg";
import gardening from "../assets/gardening.jpg";
import laundry from "../assets/laundry.jpg";
import pest from "../assets/pest.jpg";
import water from "../assets/water.jpg";
import mobile from "../assets/mobile.jpg";
import computer from "../assets/computer.jpg";
import tv from "../assets/tv.jpg";
import cctv from "../assets/cctv.jpg";
import fridge from "../assets/fridge.jpg";
import microwave from "../assets/microwave.jpg";

const services = [
  { id: 1, img: bedroom, title: "Home Cleaning", rating: "4.8", price: "₹499", oldPrice: "₹699", link: "/Booking/homecleaning" },
  { id: 2, img: womensalon, title: "Women Salone", rating: "4.6", price: "₹349", oldPrice: "₹499", link: "/Booking/women" },
  { id: 3, img: haircutting, title: "Men Salon", rating: "4.9", price: "₹999", oldPrice: "₹1299", link: "/Booking/mencutting" },
  { id: 4, img: laundry, title: "Laundry Pickup", rating: "4.4", price: "₹249", oldPrice: "₹399", link: "/Booking/laundry" },
  { id: 5, img: water, title: "Water Purifier Repair", rating: "4.7", price: "₹549", oldPrice: "₹699", link: "/Booking/water" },
  { id: 6, img: carwash, title: "Car Wash", rating: "4.5", price: "₹399", oldPrice: "₹499", link: "/Booking/carservice" },
  { id: 7, img: acservice, title: "AC Repair", rating: "4.7", price: "₹799", oldPrice: "₹999", link: "/Booking/ac" },
  { id: 8, img: mostelectrician, title: "Electrician", rating: "4.6", price: "₹299", oldPrice: "₹399", link: "/Booking/electrician" },
  { id: 9, img: plumbingservice, title: "Plumbing Service", rating: "4.8", price: "₹349", oldPrice: "₹499", link: "/Booking/plumbing" },
  { id: 10, img: FurnitureAssembly, title: "Furniture Assembly", rating: "4.7", price: "₹449", oldPrice: "₹599", link: "/Booking/furniture" },
  { id: 11, img: gardening, title: "Gardening Help", rating: "4.6", price: "₹599", oldPrice: "₹749", link: "/Booking/garden" },
  { id: 12, img: Slide1, title: "Cooking Service", rating: "4.8", price: "₹899", oldPrice: "₹1099", link: "/Booking/cooking" },
  { id: 13, img: painting, title: "Painting Work", rating: "4.7", price: "₹1499", oldPrice: "₹1799", link: "/Booking/painting" },
  { id: 14, img: pest, title: "Pest Control", rating: "4.5", price: "₹699", oldPrice: "₹899", link: "/Booking/pest" },
  { id: 15, img: mobile, title: "Mobile Repair", rating: "4.8", price: "₹799", oldPrice: "₹999", link: "/Booking/mobile" },
  { id: 16, img: computer, title: "Computer Repair", rating: "4.9", price: "₹899", oldPrice: "₹1199", link: "/Booking/computer" },
  { id: 17, img: tv, title: "TV Installation", rating: "4.6", price: "₹499", oldPrice: "₹699", link: "/Booking/tv" },
  { id: 18, img: cctv, title: "CCTV Setup", rating: "4.7", price: "₹1599", oldPrice: "₹1899", link: "/Booking/cctv" },
  { id: 19, img: fridge, title: "Fridge Repair", rating: "4.5", price: "₹999", oldPrice: "₹1299", link: "/Booking/fridge" },
  { id: 20, img: microwave, title: "Microwave Repair", rating: "4.6", price: "₹849", oldPrice: "₹1099", link: "/Booking/microwave" },
];

const ServiceList = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap justify-center gap-4 p-4">
      {services.map((service) => (
        <div
          key={service.id}
          className="min-w-[300px] bg-white rounded-xl shadow-sm hover:shadow-md transition p-3"
        >
          <img
            src={service.img}
            alt={service.title}
            className="rounded-xl w-full h-48 object-cover"
          />
          <h3 className="font-medium mt-3 text-gray-800">{service.title}</h3>
          <p className="text-sm text-gray-600">⭐ {service.rating}</p>
          <div className="flex items-center justify-between mt-1 text-sm">
            <div className="flex gap-2">
              <span className="font-semibold text-gray-900">
                {service.price}
              </span>
              {service.oldPrice && (
                <span className="text-gray-500 line-through">
                  {service.oldPrice}
                </span>
              )}
            </div>

            {/* 👇 Booking Button */}
            <button
              onClick={() => navigate(service.link)}
              className="text-blue-600 border border-blue-600 px-3 py-1 rounded-md hover:bg-blue-600 hover:text-white transition mt-2"
            >
              Book
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServiceList;
