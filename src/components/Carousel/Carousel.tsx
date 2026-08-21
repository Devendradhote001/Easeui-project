import React, { useState, useEffect, useRef, useCallback } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";

const carouselVariants = cva(
  "relative w-full overflow-hidden select-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl bg-stone-950 text-white shadow-xl border border-stone-800",
        card: "rounded-2xl bg-white text-stone-900 shadow-md border border-stone-200 dark:bg-stone-900 dark:text-stone-100 dark:border-stone-800",
        glass: "rounded-2xl backdrop-blur-md bg-stone-900/60 text-white border border-white/20 shadow-xl",
      },
      size: {
        sm: "max-w-md",
        md: "max-w-2xl",
        lg: "max-w-4xl",
        full: "w-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "full",
    },
  }
);

export interface CarouselSlide {
  id?: string | number;
  image?: string;
  title?: string;
  description?: string;
  content?: React.ReactNode;
}

export interface CarouselProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof carouselVariants> {
  slides?: CarouselSlide[];
  autoPlay?: boolean;
  interval?: number;
  loop?: boolean;
  showControls?: boolean;
  showIndicators?: boolean;
  aspectRatio?: "16:9" | "4:3" | "square" | "auto";
  onSlideChange?: (index: number) => void;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      slides = [],
      children,
      autoPlay = false,
      interval = 4000,
      loop = true,
      showControls = true,
      showIndicators = true,
      aspectRatio = "16:9",
      variant,
      size,
      className,
      onSlideChange,
      ...props
    },
    ref
  ) => {
    const slideItems: CarouselSlide[] = React.useMemo(() => {
      if (slides && slides.length > 0) return slides;
      if (children) {
        return (
          React.Children.map(children, (child, idx) => ({
            id: idx,
            content: child,
          })) || []
        );
      }
      return [];
    }, [slides, children]);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const slidesContainerRef = useRef<HTMLDivElement | null>(null);
    const prevIndexRef = useRef(0);

    const totalSlides = slideItems.length;

    const goToSlide = useCallback(
      (newIndex: number, direction: "next" | "prev" = "next") => {
        if (totalSlides === 0) return;
        let targetIndex = newIndex;

        if (targetIndex >= totalSlides) {
          targetIndex = loop ? 0 : totalSlides - 1;
        } else if (targetIndex < 0) {
          targetIndex = loop ? totalSlides - 1 : 0;
        }

        if (targetIndex === currentIndex && slidesContainerRef.current) return;

        prevIndexRef.current = currentIndex;
        setCurrentIndex(targetIndex);
        onSlideChange?.(targetIndex);

        if (slidesContainerRef.current) {
          const currentSlide = slidesContainerRef.current.children[currentIndex] as HTMLElement;
          const nextSlide = slidesContainerRef.current.children[targetIndex] as HTMLElement;

          if (currentSlide && nextSlide) {
            const xOffset = direction === "next" ? 100 : -100;
            gsap.fromTo(
              nextSlide,
              { xPercent: xOffset, opacity: 0.5 },
              { xPercent: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
            );
            gsap.to(currentSlide, {
              xPercent: -xOffset,
              opacity: 0,
              duration: 0.5,
              ease: "power2.out",
            });
          }
        }
      },
      [currentIndex, totalSlides, loop, onSlideChange]
    );

    const next = useCallback(() => {
      goToSlide(currentIndex + 1, "next");
    }, [currentIndex, goToSlide]);

    const prev = useCallback(() => {
      goToSlide(currentIndex - 1, "prev");
    }, [currentIndex, goToSlide]);

    useEffect(() => {
      if (!autoPlay || isHovered || totalSlides <= 1) return;
      const timer = setInterval(() => {
        next();
      }, interval);
      return () => clearInterval(timer);
    }, [autoPlay, interval, isHovered, totalSlides, next]);

    const ratioClass =
      aspectRatio === "16:9"
        ? "aspect-video"
        : aspectRatio === "4:3"
        ? "aspect-[4/3]"
        : aspectRatio === "square"
        ? "aspect-square"
        : "min-h-[260px] sm:min-h-[320px]";

    if (totalSlides === 0) {
      return null;
    }

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(carouselVariants({ variant, size }), ratioClass, className)}
        {...props}
      >
        <div ref={slidesContainerRef} className="relative w-full h-full">
          {slideItems.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={slide.id ?? index}
                className={cn(
                  "absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-300",
                  isActive ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
                )}
              >
                {slide.content ? (
                  <div className="w-full h-full flex items-center justify-center p-3 sm:p-5">
                    {slide.content}
                  </div>
                ) : (
                  <div className="relative w-full h-full flex flex-col justify-end">
                    {slide.image && (
                      <img
                        src={slide.image}
                        alt={slide.title || `Slide ${index + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                    {(slide.title || slide.description) && (
                      <div className="relative z-10 p-5 sm:p-8 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                        {slide.title && (
                          <h4 className="text-lg sm:text-2xl font-bold mb-1">{slide.title}</h4>
                        )}
                        {slide.description && (
                          <p className="text-xs sm:text-sm text-stone-200 line-clamp-2">{slide.description}</p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {showControls && totalSlides > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={prev}
              className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-orange-500 text-white backdrop-blur-xs transition cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={next}
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-orange-500 text-white backdrop-blur-xs transition cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {showIndicators && totalSlides > 1 && (
          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2">
            {slideItems.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => goToSlide(idx, idx > currentIndex ? "next" : "prev")}
                className={cn(
                  "h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer",
                  idx === currentIndex ? "w-6 bg-orange-500 shadow-xs shadow-orange-500" : "w-1.5 sm:w-2 bg-white/60 hover:bg-white/90"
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
