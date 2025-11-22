import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";


interface Item {
  id: number;
  category: string;
  title: string;
  price: string;
  description: string;
  img: string;
}

const ITEMS: Item[] = [
  { 
    id: 1, 
    category: "REGALOS", 
    title: "Guia de Regalos", 
    price: "", 
    description: "Descubre la guia de regalos perfecta para cada ocasión.",
    img: "/src/assets/slider/1.png" 
  },
  { 
    id: 2, 
    category: "EXCLUSIVO", 
    title: "WEEKEND SCAPE", 
    price: "20% OFF", 
    description: "Ropa cómoda y elegante para tus escapadas de fin de semana.",
    img: "/src/assets/slider/2.png" 
  },
  { 
    id: 3, 
    category: "TENDENCIA", 
    title: "BOHEMIAN DREAMS", 
    price: "Limited", 
    description: "Estampados florales y telas fluidas para un look libre.",
    img: "/src/assets/slider/3.png" 
  },
  { 
    id: 4, 
    category: "JEANS", 
    title: "BASIC JEANS", 
    price: "New", 
    description: "Brilla con nuestra nueva línea de joyería minimalista.",
    img: "/src/assets/slider/4.png" 
  },
  { 
    id: 5, 
    category: "CASUAL", 
    title: "JEANS & PANTALONES", 
    price: "30% OFF", 
    description: "Jeans y pantalones para cada estilo y ocasión.",
    img: "/src/assets/slider/5.png" 
  },
  { 
    id: 6, 
    category: "NOCHE", 
    title: " EVENTS COLLECTION", 
    price: "", 
    description: "Elegancia pura para tus eventos más importantes.",
    img: "/src/assets/slider/6.png" 
  },
  { 
    id: 7, 
    category: "DEPORTIVO", 
    title: "25%  OFF", 
    price: "", 
    description: "Full day of comfort and style.",
    img: "/src/assets/slider/7.png" 
  },
];

export default function FramerHero() {
 
  const [activeIndex, setActiveIndex] = useState(0);
  
  const [prevIndex, setPrevIndex] = useState(0);

  const activeItem = ITEMS[activeIndex];
  const prevItem = ITEMS[prevIndex];

  const sliderItems = [];
  for (let i = 1; i <= 3; i++) {
    sliderItems.push(ITEMS[(activeIndex + i) % ITEMS.length]);
  }

  const handleItemClick = (item: Item) => {
    if (item.id === activeItem.id) return;
    setPrevIndex(activeIndex);
    setActiveIndex(ITEMS.findIndex((i) => i.id === item.id));
  };

  return (
    <LayoutGroup>
      <div className="relative w-full h-screen bg-black overflow-hidden  text-white select-none">
      
        <div className="absolute inset-0 z-0">
          <img 
            key={prevItem.id}
            src={prevItem.img} 
            className="w-full h-full object-cover brightness-[0.4]" 
            alt="Fondo anterior"
          />
        </div>

        <motion.div
          key={activeItem.id}
          layoutId={`card-image-${activeItem.id}`}
          className="absolute inset-0 z-10"
          initial={{ borderRadius: "16px", filter: "brightness(1)" }}
          animate={{ 
            borderRadius: "0px", filter: "brightness(0.4)" }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 80,
            duration: 1.5,
            filter: { 
              delay: 2, 
              duration: 1.5,
              ease: "easeInOut"
            }
          }}
        >
          <img 
            src={activeItem.img} 
            className="w-full h-full object-cover" 
            alt="Fondo activo"
          />
        </motion.div>

        <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/80 via-black/20 to-transparent pointer-events-none" />

        <div className="absolute top-30 z-30 pointer-events-none flex flex-col justify-center px-12 md:px-24 max-w-4xl">
          <AnimatePresence mode="wait">
             <motion.div 
               key={activeItem.id} 
               className="space-y-6"
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -50, opacity: 0 }}
               transition={{ duration: 0.5, ease: "easeOut" }}
             >
                
                <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none md:text-start text-center">
                  {activeItem.title}
                </h1>
                <div className="pl-2 md:border-l-4 border-white/20">
                  <p className="text-lg text-gray-300 max-w-md mb-2 md:text-start text-center">{activeItem.description}</p>
                  <p className="text-3xl font-medium md:text-start text-center">{activeItem.price}</p>
                </div>
                <div className="pt-8 pointer-events-auto">
                  <button className="group mx-auto  md:mx-0 flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-[#4C2B08] hover:text-amber-50 transition-colors">
                    COMPRAR AHORA
                    <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
             </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute  md:bottom-8 bottom-0 md:p-0 p-5 md:right-8 z-40 flex md:gap-6 gap-3 items-end">
          {sliderItems.map((item, index) => (
            <motion.div
              key={item.id}
              layoutId={`card-container-${item.id}`}
              layout
              onClick={() => handleItemClick(item)}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 30,
                delay: index * 0.1
              }}
              className={`
                relative group overflow-hidden rounded-2xl shadow-2xl border border-white/10 bg-gray-900 cursor-pointer
              `}
              style={{
                width: index === 0 ? 200 : 160,
                height: index === 0 ? 280 : 220,
              }}
            >
              <motion.img 
                layoutId={`card-image-${item.id}`}
                src={item.img} 
                alt={item.title}
                className="w-full h-full object-cover"
                style={{ borderRadius: "16px" }}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 pointer-events-none">
                  <div>
                      <p className="text-xs text-[#c99965] font-bold uppercase">{item.category}</p>
                      <p className="text-sm font-bold text-white leading-tight">{item.title}</p>
                  </div>
              </div>

              {index === 0 && (
                  <div className="absolute top-1/2 left-10 -translate-x-1/2 -translate-y-1/2 bg-white/50 backdrop-blur-md p-3 rounded-full text-white opacity-30 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-10 h-10 text-green-600" />
                  </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </LayoutGroup>
  );
}