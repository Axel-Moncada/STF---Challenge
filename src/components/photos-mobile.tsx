import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";


const photosMobile = () => {

    const imgs = [
        { id: 1, src: "/src/assets/photos/1.png", alt: "Photo 1" },
        { id: 2, src: "/src/assets/photos/2.png", alt: "Photo 2" },
        { id: 3, src: "/src/assets/photos/3.png", alt: "Photo 3" },
        { id: 4, src: "/src/assets/photos/4.png", alt: "Photo 4" },
        { id: 5, src: "/src/assets/photos/5.png", alt: "Photo 5" },
        { id: 6, src: "/src/assets/photos/6.png", alt: "Photo 6" },
        { id: 7, src: "/src/assets/photos/7.png", alt: "Photo 7" },
        { id: 8, src: "/src/assets/photos/8.png", alt: "Photo 8" },
        { id: 9, src: "/src/assets/photos/9.png", alt: "Photo 9" },
        { id: 10, src: "/src/assets/photos/10.png", alt: "Photo 10" },
    ];

  return (
    <>
      <div className="w-full my-10">
        <h2 className="title-mobile m-10 text-center underline uppercase tracking-[0.1em] font-light text-2xl">
          SESSION PHOTOS
        </h2>

        <Swiper
          navigation={true}
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          loop={true}
          className="photos-mobile-swiper"
        >
          {[0, 1, 2].map((slideIndex) => (
            <SwiperSlide key={slideIndex}>
              <div className="grid grid-cols-2 gap-1 px-14 ">
                {imgs.slice(slideIndex * 4, slideIndex * 4 + 4).map((img) => (
                  <div key={img.id}>
                    <img 
                      src={img.src} 
                      alt={img.alt} 
                      className="w-full h-[300px] object-cover" 
                    />
                  </div>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default photosMobile;
