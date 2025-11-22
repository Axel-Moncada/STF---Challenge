import React from "react";

const photos = () => {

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
      <div className="w-full my-30">
        <h2 className="title m-10 text-center underline uppercase  font-medium text-2xl">
          SESSION PHOTOS{" "}
        </h2>

        <div className="grid md:grid-cols-5 gap-1">
            {imgs.map((img) => (
                <div key={img.id} className="">
                    <img src={img.src} alt={img.alt}  className="w-full object-cover h-[550px] object-top hover:scale-101 transition-transform duration-300"/>
                </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default photos;
