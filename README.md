# 🎨 STF Group - Prueba Técnica Front-End

Proyecto desarrollado como prueba técnica para **STF Group** para el cargo de **Desarrollador Front-End**.

## 📋 Descripción

Aplicación web moderna de e-commerce de moda, desarrollada con el ecosistema React. Incluye un hero slider dinámico, galería de productos, slider de fotos y secciones interactivas con animaciones fluidas.

## ✨ Características Principales

- 🎭 **Hero Slider Animado** con transiciones suaves usando Framer Motion
- 🖼️ **Galería de Productos** con grid responsive y efectos hover
- 📸 **Photo Session Slider** con navegación y grid 2x2
- 🎯 **Filtros Dinámicos** para productos activos/inactivos (escala de grises)
- 📱 **Diseño Responsivo** optimizado para mobile y desktop
- ⚡ **Animaciones Fluidas** con Framer Motion y transiciones CSS
- 🎨 **UI/UX** con Tailwind CSS

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos
- **Framer Motion** - Librería de animaciones
- **Swiper** - Slider/Carousel moderno
- **Lucide React** - Iconos


## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js >= 18
- npm o pnpm

### Pasos

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd stf-group
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en desarrollo**
```bash
npm run dev
```

4. **Compilar para producción**
```bash
npm run build
```

5. **Previsualizar build de producción**
```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
stf-group/
├── src/
│   ├── assets/          # Imágenes y recursos estáticos
│   │   ├── icons/       # Iconos sociales
│   │   ├── slider/      # Imágenes del hero slider
│   │   ├── moments/     # Imágenes de productos
│   │   └── photos/      # Galería de fotos
│   ├── components/      # Componentes React
│   │   ├── heroSlider.tsx
│   │   ├── moments.tsx
│   │   ├── photos-mobile.tsx
│   │   └── social.tsx
│   ├── App.tsx          # Componente principal
│   ├── main.tsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── public/              # Archivos públicos
└── package.json         # Dependencias
```

## 🎯 Componentes Principales

### HeroSlider
- Slider principal con animaciones de Framer Motion
- Layout compartido para transiciones fluidas
- Sistema de cards que se expanden al background
- Navegación con slider de 3 cards

### Moments
- Grid de productos con hover effects
- Estados activo/inactivo con filtro grayscale
- Botones CTA con transiciones
- Diseño responsive 1/2/4 columnas

### PhotosMobile
- Slider con grid 2x2 (4 fotos por slide)
- Navegación con flechas personalizadas
- Loop infinito
- Paginación clickeable

### Social
- Links a redes sociales
- Iconos con hover effects
- Centrado horizontal

## 🎨 Características Técnicas Destacadas

### Animaciones Avanzadas
- `layoutId` de Framer Motion para transiciones compartidas
- Animaciones de entrada/salida con `AnimatePresence`
- Transiciones suaves de brightness y border-radius
- Delays y duraciones personalizadas

### CSS Moderno
- Tailwind CSS con clases utilitarias
- Custom CSS para componentes Swiper
- Gradientes y efectos de cristal
- Filtros CSS (grayscale, brightness)





## 🎓 Decisiones Técnicas

1. **Framer Motion** para animaciones complejas y compartidas entre elementos
2. **Swiper** por su flexibilidad y soporte nativo de grid
3. **Tailwind CSS** para desarrollo rápido y consistente

## 👨‍💻 Desarrollador

Desarrollado como prueba técnica para **STF Group** - Posición Front-End Developer

## 📄 Licencia

Este proyecto fue creado con fines de evaluación técnica.

---

⚡ Construido con React + Vite + TypeScript por Axel Moncada

