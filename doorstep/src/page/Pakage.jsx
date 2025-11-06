import React, { useRef } from "react";
import acservice from "../assets/acservice.jpg";
import spacleaning from "../assets/spacleaning.jpg";
import bedroom from "../assets/bedroom.jpg";
import haircutting from "../assets/haircutting.jpg";
import bathroomcleaning from "../assets/bathroomcleaning.jpg";
import mostelectrician from "../assets/electrician.jpg";

import styles from "./MostBookedService.module.css";


const services = [
    {
        id: 1,
        img: bathroomcleaning,
        title: "Intense cleaning (2 bathrooms)",
        rating: "4.79 (3.5M)",
        price: "₹950",
        oldPrice: "₹1,038",
    },
    {
        id: 2,
        img: haircutting,
        title: "Haircut for men",
        rating: "4.88 (472K)",
        price: "₹259",
    },
    {
        id: 3,
        img: acservice,
        title: "Foam-jet AC service",
        rating: "4.77 (1.8M)",
        price: "₹599",
    },
    {
        id: 4,
        img: spacleaning,
        title: "Relax your body",
        rating: "4.78 (332K)",
        price: "₹99",
    },
    {
        id: 5,
        img: bedroom,
        title: "Intense cleaning (3 bathrooms)",
        rating: "4.79 (3.5M)",
        price: "₹1,381",
        oldPrice: "₹1,557",
    },
    {
        id: 5,
        img: mostelectrician,
        title: "Intense cleaning (3 bathrooms)",
        rating: "4.79 (3.5M)",
        price: "₹1,381",
        oldPrice: "₹1,557",
    },
];

const Pakage = () => {
    const scrollRef = useRef(null);

    const scrollRight = () => {
        scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
    };

    return (
        <section className="max-w-6xl mx-auto px-4 py-12 relative">
            <h2 className="text-3xl font-outfit text-center mx-auto ">
                Full Service Package
            </h2>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto mb-6">Experience comfort and convenience like never before with our Full Service Package.</p>
            <div
                ref={scrollRef}
                className={`flex gap-6 overflow-x-auto scroll-smooth ${styles.hideScrollbar}`}
            >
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
                        <h3 className="font-medium mt-3 text-gray-800">
                            {service.title}
                        </h3>
                        <p className="text-sm text-gray-600">⭐ {service.rating}</p>
                        <div className="flex items-center gap-2 text-sm mt-1">
                            <span className="font-semibold text-gray-900">{service.price}</span>
                            {service.oldPrice && (
                                <span className="text-gray-500 line-through">{service.oldPrice}</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <button
                onClick={scrollRight}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-md p-2 rounded-full hover:scale-110 transition"
            >
                ➜
            </button>
        </section>
    );
};

export default Pakage;