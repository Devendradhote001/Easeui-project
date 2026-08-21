import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Carousel } from "@/components/Carousel/Carousel";
import { Button } from "@/components/Button/Button";

const CarouselPage = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const sampleSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      title: "Tropical Shoreline",
      description: "Serene beaches with crystal clear turquoise waters and golden sunsets.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
      title: "Alpine Peaks",
      description: "Breathtaking snowy peaks illuminated under starlight.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      title: "Morning Mist Forest",
      description: "Immerse in pure stillness surrounded by mountain breeze.",
    },
  ];

  const basicUsageCode = `import { Carousel } from "@/components/Carousel";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "Tropical Shoreline",
    description: "Serene beaches with crystal clear waters.",
  },
  {
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    title: "Alpine Peaks",
    description: "Breathtaking snowy peaks.",
  },
];

<Carousel slides={slides} autoPlay interval={4000} aspectRatio="16:9" />`;

  const customContentCode = `import { Carousel } from "@/components/Carousel";
import { Button } from "@/components/Button";

<Carousel variant="card" aspectRatio="4:3">
  <div className="p-8 flex flex-col items-center justify-center text-center h-full bg-gradient-to-br from-orange-500 via-amber-500 to-rose-500 text-white rounded-2xl">
    <h3 className="text-2xl font-bold mb-2">Orange-Peach Aesthetics</h3>
    <p className="text-sm mb-4">Build warm, modern web experiences with EaseUI.</p>
    <Button variant="dark" size="sm">
      Explore Theme
    </Button>
  </div>
</Carousel>`;

  const propsData = [
    {
      prop: "slides",
      type: "CarouselSlide[]",
      default: "[]",
      description: "Array of slide items containing image, title, description, or custom content",
    },
    {
      prop: "autoPlay",
      type: "boolean",
      default: "false",
      description: "Enables automated slide looping timer",
    },
    {
      prop: "interval",
      type: "number",
      default: "4000",
      description: "Autoplay slide transition interval in milliseconds",
    },
    {
      prop: "loop",
      type: "boolean",
      default: "true",
      description: "Allows continuous looping past first and last slides",
    },
    {
      prop: "showControls",
      type: "boolean",
      default: "true",
      description: "Shows directional previous / next navigation arrows",
    },
    {
      prop: "showIndicators",
      type: "boolean",
      default: "true",
      description: "Shows pagination dot indicators at the bottom",
    },
    {
      prop: "aspectRatio",
      type: '"16:9" | "4:3" | "square" | "auto"',
      default: '"16:9"',
      description: "Height aspect ratio proportion of the container",
    },
    {
      prop: "variant",
      type: '"default" | "card" | "glass"',
      default: '"default"',
      description: "Visual container frame styling preset",
    },
    {
      prop: "onSlideChange",
      type: "(index: number) => void",
      default: "-",
      description: "Callback invoked when transitioning to a new slide index",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Carousel
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Interactive slider component with autoplay pause on hover, custom controls, and GSAP slide transitions.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Interactive Image Slider
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-2xl">
            <Carousel
              slides={sampleSlides}
              autoPlay
              interval={4000}
              aspectRatio="16:9"
              onSlideChange={(idx) => setActiveSlide(idx)}
            />
            <p className="text-xs text-center text-stone-500 dark:text-stone-400 mt-2">
              Slide {activeSlide + 1} of {sampleSlides.length} &bull; Hover to pause autoplay
            </p>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Custom Element Slides
        </h2>
        <ComponentDemo code={customContentCode}>
          <div className="w-full max-w-lg">
            <Carousel variant="card" aspectRatio="4:3">
              <div className="p-6 sm:p-8 flex flex-col items-center justify-center text-center h-full bg-gradient-to-br from-orange-500 via-amber-500 to-rose-500 text-white rounded-2xl shadow-inner">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Orange-Peach Theme</h3>
                <p className="text-xs sm:text-sm max-w-xs mb-4 text-orange-100">
                  Built with warm palette tones and hardware-accelerated GSAP motion.
                </p>
                <Button variant="dark" size="sm">
                  View Theme
                </Button>
              </div>
              <div className="p-6 sm:p-8 flex flex-col items-center justify-center text-center h-full bg-gradient-to-br from-stone-900 via-stone-800 to-stone-950 text-white rounded-2xl border border-stone-700">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Dark Mode Precision</h3>
                <p className="text-xs sm:text-sm max-w-xs mb-4 text-stone-300">
                  Crisp contrast and accessible typography for any screen.
                </p>
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </div>
            </Carousel>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          API Reference
        </h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default CarouselPage;
