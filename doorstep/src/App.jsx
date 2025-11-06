import React from 'react';
import { Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar';
import Home from './page/Home';
// import Men from './page/AllPakage';
import Footer from './components/Footer';
import Banner from './page/Banner';
import ServiceList from './page/ServiceList';
import CarService from './page/Booking/CarService';
import HomeCleaning from './page/Booking/HomeCleaning';
import Ac from './page/Booking/Ac';
// import { Cctv, Computer, Tv } from 'lucide-react';
import Cooking from './page/Booking/Cooking';
import Electrician from './page/Booking/Electrician';
import Fridge from './page/Booking/Fridge';
import Furniture from './page/Booking/Furniture';
import Gardern from './page/Booking/Gardern';
import Laundry from './page/Booking/Laundry';
import MenCutting from './page/Booking/MenCutting';
import Microwave from './page/Booking/Microwave';
import Mobile from './page/Booking/Mobile';
import Painting from './page/Booking/Painting';
import Pest from './page/Booking/Pest';
import Plumbing from './page/Booking/Plumbing';
import Water from './page/Booking/Water';
import Women from './page/Booking/Women';
import Cctv from './page/Booking/Cctv';
import Computer from './page/Booking/Computer';
import Tv from './page/Booking/Tv';
import AllPakage from './page/AllPakage';
import AboutUs from './page/AboutUs';
const App = () => {
  return (
    <>
      <Banner />
      <Navbar />
      <div className="">
        <Routes>
        
        
          <Route path="/" element={<Home />} />
          <Route path="/allpakage" element={<AllPakage />} />
          <Route path="/services" element={<ServiceList />} />
          <Route path="/aboutus" element={<AboutUs />} />
          {/* service route */}
          <Route path="ac" element={<Ac />} />
          <Route path="cctv" element={<Cctv />} />
          <Route path="carservice" element={<CarService />} />
          <Route path="computer" element={<Computer />} />
          <Route path="cooking" element={<Cooking />} />
          <Route path="electrician" element={<Electrician />} />
          <Route path="fridge" element={<Fridge />} />
          <Route path="furniture" element={<Furniture />} />
          <Route path="garden" element={<Gardern />} />
          <Route path="homecleaning" element={<HomeCleaning />} />
          <Route path="laundary" element={<Laundry />} />
          <Route path="mencutting" element={< MenCutting />} />
          <Route path="microwave" element={<Microwave />} />
          <Route path="mobile" element={<Mobile />} />
          <Route path="painting" element={<Painting />} />
          <Route path="pest" element={<Pest />} />
          <Route path="plumbing" element={<Plumbing />} />
          <Route path="tv" element={<Tv />} />
          <Route path="water" element={<Water />} />
          <Route path="women" element={<Women />} />
          <Route path="allpakage" element={<AllPakage />} />
          
          
          </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
