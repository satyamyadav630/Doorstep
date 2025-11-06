import React from 'react'
import Hero from '../components/Hero'
import Service from './Service'
// import CardCarousel from './CardCarousel'
import Gallery from './Gallery'


import Slide from './Slide';
import MostBookedService from './MostBookedService';
import ElectricCard from './ElectricCard'
import ShiftSection from './ShiftSection';
// import MyComponent from './MyComponent';
import DishSection from './DishSection';
import Pakage from './Pakage';
// import GalleryPage from '../components/GalleryPage'
const Home = () => {
  return (
    <div>
      <Hero />
      <Service />
      {/* <div className=" bg-white text-white flex items-center justify-center">
       <GalleryPage/>
        </div>
      <CardCarousel /> */}

      <Gallery />

      <Slide />
      <MostBookedService />
     <DishSection/>
      {/* <ElectricCard /> */}
      <ShiftSection/>
      {/* <MyComponent/> */}
      <Pakage/>
 

    

    </div>

  )
}

export default Home
