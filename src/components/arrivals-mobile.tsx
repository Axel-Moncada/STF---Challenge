import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";

import mas from "../assets/icons/mas.png";
import bag from "../assets/icons/bag.png";

interface Productos {
  id: string;
  name: string;
  sizes: string[];
  position: { top: string; left: string };
}

interface ImagenConProductos {
  id: number;
  image: string;
  products: Productos[];
}

const arrivalsMobile = () => {
  const [selectedProductos, setSelectedProductos] =
    React.useState<Productos | null>(null);
  const [selectedSize, setSelectedSize] = React.useState<string>("");
  const [selectedImageId, setSelectedImageId] = React.useState<number | null>(
    null
  );

  const ImagenConProductos: ImagenConProductos[] = [
    {
      id: 1,
      image: "../../src/assets/arrives/1.png",
      products: [
        {
          id: "sweater-1",
          name: "Suéter Cuello Alto",
          sizes: ["S", "M", "L", "XL"],
          position: { top: "28%", left: "45%" },
        },
        {
          id: "skirt-1",
          name: "Falda Marrón",
          sizes: ["36", "38", "40", "42"],
          position: { top: "45%", left: "50%" },
        },
        {
          id: "bag-1",
          name: "Bolso de Mano Marrón",
          sizes: ["Única"],
          position: { top: "63%", left: "30%" },
        },
      ],
    },
    {
      id: 2,
      image: "../../src/assets/arrives/2.png",
      products: [
        {
          id: "jacket-2",
          name: "Camisa de Naranja",
          sizes: ["S", "M", "L"],
          position: { top: "30%", left: "55%" },
        },
         {
          id: "falda",
          name: "Falda larga beige",
          sizes: ["UNICA"],
          position: { top: "55%", left: "50%" },
        },
        {
          id: "saco",
          name: "Saco beige",
          sizes: ["36", "38","39", "40"],
          position: { top: "38%", left: "40%" },
        },
      ],
    },
     {
      id: 3,
      image: "../../src/assets/arrives/3.png",
      products: [
        {
          id: "saco cafe",
          name: "Chaqueta de cafe",
          sizes: ["S", "M", "L"],
          position: { top: "36%", left: "38%" },
        },
         
      ],
    },
     {
      id: 4,
      image: "../../src/assets/arrives/4.png",
      products: [
        {
          id: "jacket-2",
          name: "Buso Cafe",
          sizes: ["S", "M", "L"],
          position: { top: "28%", left: "45%" },
        },
        
        {
          id: "saco",
          name: "Pantalon beige",
          sizes: ["36", "38","39", "40"],
          position: { top: "45%", left: "44%" },
        },
      ],
    },
  ];

  // agregamos la funcionalidad del handle para seleccionar las caracteristicas del producto y al agregar al carrito vaciamos el estado y lo imprimimos en consola

  const handleProductClick = (productos: Productos, imageId: number) => {
    setSelectedProductos(productos);
    setSelectedImageId(imageId);
    setSelectedSize("");
  };

  const handleAddToCart = () => {
    if (selectedProductos && selectedSize) {
      console.log(
        `Agregado: ${selectedProductos.name} - Talla: ${selectedSize}`
      );
      setSelectedProductos(null);
      setSelectedImageId(null);
      setSelectedSize("");
    }
  };

  return (
    <>
      <div className="w-full">
        <h2 className="title-mobile  m-10 text-center underline uppercase tracking-widest">
          New Arrivals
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
          {ImagenConProductos.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="relative">
                <img
                  src={item.image}
                  alt={`Outfit ${item.id}`}
                  className="w-full h-[608px] object-cover object-center px-10"
                />

                {item.products.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductClick(product, item.id)}
                    className="absolute w-5 h-5 hover:scale-110 transition-transform"
                    style={{
                      filter: "drop-shadow(0 4px 8px rgba(125, 70, 11, 0.9))",
                      top: product.position.top,
                      left: product.position.left,
                    }}
                  >
                    <img src={mas} alt="Agregar" className="w-full h-full" />
                  </button>
                ))}

                {selectedProductos && selectedImageId === item.id && (
                  <div className="absolute flex-row bottom-20 left-0 right-0 p-1 m-1 mb-2 z-10 w-full">
                    <div className="grid grid-row-1 gap-2  mx-20 items-center">
                      <div className="bg-[#F2F2F2] row-span-2 p-1">
                        <div className="text-center mb-3">
                          <p className="talla text-gray-600">
                            Selecciona tu talla
                          </p>
                          <h3 className="talla-name">{selectedProductos.name}</h3>
                        </div>

                        <div className="flex-row justify-center gap-2 flex-wrap items-center flex">
                          {selectedProductos.sizes.map((size) => (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={`w-auto h-5 px-3 m-1 mt-0 border ${
                                selectedSize === size
                                  ? "talla-seleccionada"
                                  : "talla-normal"
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="row-1 h-full w-30 bg-white flex items-center justify-center mx-auto ">
                        <button
                          onClick={handleAddToCart}
                          disabled={!selectedSize}
                          className={`w-full py-2 rounded flex flex-row items-center justify-center gap-2 text-sm ${
                            selectedSize
                              ? "bg-white text-white"
                              : "bg-white text-gray-500 cursor-not-allowed"
                          }`}
                        >
                          <img src={bag} alt="Agregar al carrito" className="grid-rows-1" />
                          <span className="grid-rows-2 text-black">Añadir</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="w-full text-center">
                  <button className="bg-[#4C2B08] text-white m-4 px-15 py-1 hover:bg-[#663705] transition-colors">
                    COMPRAR
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default arrivalsMobile;
