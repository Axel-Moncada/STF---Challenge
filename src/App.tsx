import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";


import MainSliderDesktop from "./components/mainSliderDesktop";
import MainSliderMobile from "./components/mainSliderMobile";
import Arrivals from "./components/arrivals";
import ArrivalsMobile from "./components/arrivals-mobile";
import HeroSlider from "./components/heroSlider";
import Moments from "./components/moments";
import MomentsMobile from "./components/moments-mobile";
import Photos from "./components/photos";
import PhotosMobile from "./components/photos-mobile";
import Social from "./components/social";


function App() {
  return (
    <>
      <div className="hidden md:block">
        <MainSliderDesktop />
      </div>
      <div className="block md:hidden">
        <MainSliderMobile />
      </div>
     <div className="hidden md:block">
        <Arrivals />
      </div>
      <div className="block md:hidden">
        <ArrivalsMobile />
      </div>
      <HeroSlider />
     

      <div className="hidden md:block">
        <Moments />
      </div>
      <div className="block md:hidden">
        <MomentsMobile />
      </div>


      <div className="hidden md:block">
        <Photos />
      </div>
      <div className="block md:hidden ">
        <PhotosMobile />
      </div>

      <Social />

    </>
  );
}

export default App;
