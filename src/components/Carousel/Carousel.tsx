import React, { useState, useRef, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";

const carouselVariants = cva("relative w-full overflow-hidden rounded-xl", {
  variants: {
    variant: {
      light: "bg-white shadow-md",
      dark: "bg-slate-900 shadow-lg",
      outline: "border border-gray-300 bg-transparent",
    },
    size: {
      sm: "h-48",
      md: "h-72",
      lg: "h-96",
    },
  },
  defaultVariants: { variant: "light", size: "md" },
});

export interface CarouselSlide {
  image?: string;
  title?: string;
  description?: string;
  content?: React.ReactNode;
}

interface CarouselProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof carouselVariants> {
  slides: CarouselSlide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  loop?: boolean;
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      slides,
      autoPlay = false,
      autoPlayInterval = 3000,
      showDots = true,
      showArrows = true,
      loop = true,
      variant,
      size,
      className,
      ...props
    },
    ref
  ) => {
    const [current, setCurrent] = useState(0);
    const slideRef = useRef<HTMLDivElement>(null);

    const goTo = (index: number, dir: "left" | "right") => {
      setCurrent(index);
      gsap.fromTo(
        slideRef.current,
        { opacity: 0, x: dir === "left" ? 50 : -50 },
        { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }
      );
    };

    const next = () => {
      const i = loop ? (current + 1) % slides.length : Math.min(current + 1, slides.length - 1);
      goTo(i, "left");
    };

    const prev = () => {
      const i = loop ? (current - 1 + slides.length) % slides.length : Math.max(current - 1, 0);
      goTo(i, "right");
    };

    useEffect(() => {
      if (!autoPlay) return;
      const t = setTimeout(next, autoPlayInterval);
      return () => clearTimeout(t);
    }, [current, autoPlay, autoPlayInterval]);

    const slide = slides[current];

    return (
      <div ref={ref} className={cn(carouselVariants({ variant, size }), className)} {...props}>
        <div ref={slideRef} className="w-full h-full relative">
          {slide.image && (
            <img
              src={slide.image}
              alt={slide.title || `Slide ${current + 1}`}
              className="w-full h-full object-cover"
            />
          )}

          {(slide.title || slide.description) && (
            <div className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-black/60 to-transparent">
              {slide.title && <h3 className="text-white font-semibold text-lg">{slide.title}</h3>}
              {slide.description && <p className="text-white/80 text-sm mt-1">{slide.description}</p>}
            </div>
          )}

          {!slide.image && slide.content && (
            <div className="w-full h-full flex items-center justify-center p-6">{slide.content}</div>
          )}
        </div>

        {showArrows && slides.length > 1 && (
          <>
            <button
              onClick={prev}
              disabled={!loop && current === 0}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-white disabled:opacity-30"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              disabled={!loop && current === slides.length - 1}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-white disabled:opacity-30"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {showDots && slides.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > current ? "left" : "right")}
                aria-label={`Slide ${i + 1}`}
                className={cn(
                  "rounded-full transition-all duration-200",
                  i === current ? "bg-white w-4 h-2" : "bg-white/50 w-2 h-2"
                )}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = "Carousel";
export { Carousel, carouselVariants };
