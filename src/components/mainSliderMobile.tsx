import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";

const MainSliderMobile = () => {
  const slides = [
    { id: 1, image: "../../src/assets/mobile/banner-mobile_1.png" },
    { id: 2, image: "../../src/assets/mobile/banner-mobile_2.png" },
    { id: 3, image: "../../src/assets/mobile/banner-mobile_3.png" },
    { id: 4, image: "../../src/assets/mobile/banner-mobile_4.png" },
  ];

  return (
    <div className="w-full h-[80vh]">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ 
          clickable: true,
          bulletClass: 'swiper-pagination-bullet',
          bulletActiveClass: 'swiper-pagination-bullet-active'
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="w-full h-full mobile-slider"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <img src={slide.image} alt={`Slide ${slide.id}`} className="w-full h-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MainSliderMobile;