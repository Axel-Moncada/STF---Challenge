const moments = () => {
  const moments = [
    {
      id: 1,
      image: "/src/assets/moments/1.png",
      title: "Title of moment",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.",
      active: true,
      cta: "Show more",
    },
    {
      id: 2,
      image: "/src/assets/moments/2.png",
      title: "Title of moment",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error labore quos. Quis possimus at perspiciatis repudiandae nulla vitae voluptates.",
      active: true,
      cta: "Show more",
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
      <div className="w-full my-30">
        <h2 className="title m-10 text-center underline uppercase tracking-[0.1em] font-medium text-2xl">
MOMENTS        </h2>
      </div>
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 px-10 mb-20  w-full">
          {moments.map((item) => (
            <div key={item.id} className="relative ">
              <div className="relative group ">
                <img
                  src={item.image}
                  alt={`Outfit ${item.id}`}
                  className={`w-full h-[608px] object-cover object-center ${!item.active && 'grayscale'}`}
                />

                <button className={`absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-2 bg-[#4C2B08] hover:bg-[#6d3c08] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl ${!item.active && 'grayscale opacity-100'}`}>
                  {item.cta}
                </button>
              </div>

              <div className="w-full text-start ">
                <h3 className="font-bold text-lg py-2">{item.title}</h3>
                <p className="font-regular leading-5 pr-8">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default moments;
