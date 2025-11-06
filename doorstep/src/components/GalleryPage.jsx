import React from "react";
import CircularGallery from "./CircularGallery";

const GalleryPage = () => {
  return (
    <div className="h-[350px] w-full  bg-white flex items-center justify-center">
       

      <div className="h-[300px] w-full max-w-5xl relative">
        <CircularGallery bend={3} textColor="#000000" borderRadius={0.05} scrollEase={0.02} />
      </div>
    </div>
  );
};

export default GalleryPage;
