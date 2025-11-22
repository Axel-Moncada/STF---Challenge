import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";



const momentsMobile = () => {
  

 const moments = [
    {
      id: 1,
      image: "/src/assets/moments/1.png",
      title: "Title of moment",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.",
      active: true,
      cta: "show more",
    },
    {
      id: 2,
      image: "/src/assets/moments/2.png",
      title: "Title of moment",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.",
      active: true,
      cta: "show more",
    },
    {
      id: 3,
      image: "/src/assets/moments/3.png",
      title: "Title of moment",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.",
      active: false,
      cta: "20 de julio",
    },
    {
      id: 4,
      image: "/src/assets/moments/4.png",
      title: "Title of moment",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.",
      active: false,
      cta: "24 de julio",
    },
  ];
  

  return (
    <>
      <div className="w-full">
        <h2 className="title-mobile m-10 text-center underline uppercase tracking-widest">
          Moments
        </h2>
      </div>
      <div className="w-full px-5  mb-20">
        <Swiper
          navigation={true}
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          loop={true}
          className="arrivals-mobile-swiper"
        >
          {moments.map((item) => (
            <SwiperSlide key={item.id}>
              
            <div key={item.id} className="relative ">
              <div className="relative group ">
                <img
                  src={item.image}
                  alt={`Outfit ${item.id}`}
                  className={`w-full h-[608px] object-cover object-center px-13 ${!item.active && 'grayscale'}`}
                />

                <button className={`absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#4C2B08] hover:bg-[#6d3c08] text-white opacity-100 transition-opacity duration-300 shadow-xl ${!item.active && 'grayscale opacity-100'}`}>
                  {item.cta}
                </button>
              </div>

              <div className="w-full text-start px-13 ">
                <h3 className="font-black text-lg py-2">{item.title}</h3>
                <p className="font-medium leading-normal">{item.description}</p>
              </div>
            </div>
          
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default momentsMobile;
