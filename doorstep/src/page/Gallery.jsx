import React from 'react'
import Slide1 from "../assets/Slide1.jpg";      
import Slide2 from "../assets/Slide2.jpg";  
import Slide3 from "../assets/Slide3.jpg";  
import Slide4 from "../assets/Slide4.jpg"; 
import Slide5 from "../assets/Slide5.jpg"; 
import Slide6 from "../assets/Slide6.jpg"; 

const Gallery = () => {
    return (
        <div className='hidden sm:block' >
            <h1 className="text-3xl font-outfit text-center mx-auto">  Our Food Services </h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">Delicious meals and catering services, brought right to your doorstep —
                crafted by expert chefs with love and care.</p>
            <div className="flex items-center mb-5 gap-2 h-[400px] w-full max-w-4xl mt-10 mx-auto">
                <div className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full">
                    <img className="h-full w-full object-cover object-center"
                        src={Slide1}
                        alt="image" />
                </div>
                <div className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full">
                    <img className="h-full w-full object-cover object-center"
                        src={Slide2}
                        alt="image" />
                </div>
                <div className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full">
                    <img className="h-full w-full object-cover object-center"
                        src={Slide3}
                        alt="image" />
                </div>
                <div className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full">
                    <img className="h-full w-full object-cover object-center"
                        src={Slide4}
                        alt="image" />
                </div>
                <div className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full">
                    <img className="h-full w-full object-cover object-center"
                        src={Slide5}
                        alt="image" />
                </div>
                <div className="relative group flex-grow transition-all w-56 rounded-lg overflow-hidden h-[400px] duration-500 hover:w-full">
                    <img className="h-full w-full object-cover object-center"
                        src={Slide6}
                        alt="image" />
                </div>
            </div>
          
        </div>
    )
}

export default Gallery