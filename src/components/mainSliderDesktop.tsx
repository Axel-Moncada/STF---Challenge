import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/swiper-bundle.css";



const MainSliderDesktop = () => {
  const swiperReferencia = useRef<SwiperType | null>(null);

  const slides = [
    {
      id: 1,
      image: "../../src/assets/desktop/banner_4.png",
      name: "JEANS",
    },
    {
      id: 2,
      image: "../../src/assets/desktop/banner_2.png",
      name: "PANTS",
    },
    {
      id: 3,
      image: "../../src/assets/desktop/banner_3.png",
      name: "COATS",
    },
    {
      id: 4,
      image: "../../src/assets/desktop/banner_1.png",
      name: "BOOTS",
    },
  ];


  const handleItemClick = (index: number) => {
    if (swiperReferencia.current) {
      swiperReferencia.current.slideTo(index);
    }
  }

  return (
    <div className="w-full h-screen">
     <nav className="absolute top-8 z-50 flex gap-8 justify-center w-full">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => handleItemClick(index)}
            className="text-white font-regulare text-3xl hover:opacity-80 transition-opacity cursor-pointer hover:underline"
          >
            {slide.name}
          </button>
        ))}
      </nav>

      <Swiper
        modules={[ Autoplay]}
        
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        onSwiper={(swiper) => { swiperReferencia.current = swiper; }}
        className="w-full main-slider dots"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full main-slider">
              <img
                src={slide.image}
                alt={slide.image}
                className="w-full h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MainSliderDesktop;
