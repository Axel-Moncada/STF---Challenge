import React from "react";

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

const arrivals = () => {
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
          name: "Suéter Beige Cuello Alto",
          sizes: ["S", "M", "L", "XL"],
          position: { top: "25%", left: "45%" },
        },
        {
          id: "skirt-1",
          name: "Falda Plisada Marrón",
          sizes: ["36", "38", "40", "42"],
          position: { top: "45%", left: "50%" },
        },
        {
          id: "bag-1",
          name: "Bolso de Mano Marrón",
          sizes: ["Única"],
          position: { top: "70%", left: "20%" },
        },
      ],
    },
    {
      id: 2,
      image: "../../src/assets/arrives/2.png",
      products: [
        {
          id: "jacket-2",
          name: "Chaqueta de Naranja",
          sizes: ["S", "M", "L"],
          position: { top: "30%", left: "50%" },
        },
         {
          id: "Cartera",
          name: "Falda larga beige",
          sizes: ["UNICA"],
          position: { top: "55%", left: "70%" },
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
          name: "Chaqueta de Naranja",
          sizes: ["S", "M", "L"],
          position: { top: "28%", left: "45%" },
        },
        
        {
          id: "saco",
          name: "Saco beige",
          sizes: ["36", "38","39", "40"],
          position: { top: "45%", left: "44%" },
        },
      ],
    },
  ];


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
      <div className="w-full my-20">
        <h2 className="title m-10 text-center underline uppercase tracking-widest">
          New Arrivals
        </h2>
      </div>
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 px-10 mb-20  w-full">
          {ImagenConProductos.map((item) => (
            <div key={item.id} className="relative ">
              <img
                src={item.image}
                alt={`Outfit ${item.id}`}
                className="w-full h-[608px] object-cover object-center "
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
                  <img src={mas} alt="Agregar" className="w-full h-full " />
                </button>
              ))}

              {selectedProductos && selectedImageId === item.id && (
                <div className="absolute flex-row bottom-20 left-0 right-0  shadow-lg p-1 m-1 mb-2 z-10 w-full">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="bg-[#F2F2F2] col-span-9 p-1">
                      <div className="text-center mb-3 ">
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

                    <div className="col-span-3 h-full bg-white flex items-center mr-2">
                      <button
                        onClick={handleAddToCart}
                        disabled={!selectedSize}
                        className={`w-full py-2 rounded flex flex-col items-center justify-center gap-2 text-sm ${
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

              <div className="w-full text-center ">
                <button className="bg-[#4C2B08] text-white m-4 px-15 py-1 hover:bg-[#663705] transition-colors">
                    COMPRAR
                </button>
              </div>
            </div>
            
          ))}
        </div>
      </div>
    </>
  );
};

export default arrivals;
