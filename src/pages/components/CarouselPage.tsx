import { Carousel } from "@/components/Carousel/Carousel";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80",
    title: "Mountain Sunrise",
    description: "Golden hour over the peaks",
  },
  {
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop&q=80",
    title: "Forest Path",
    description: "A quiet walk through the woods",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    title: "Ocean Shore",
    description: "Waves rolling onto golden sand",
  },
];

const CarouselPage = () => {
  const basicCode = `import { Carousel } from "@/components/Carousel/Carousel";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1506905925346...",
    title: "Mountain Sunrise",
    description: "Golden hour over the peaks",
  },
];

<Carousel slides={slides} variant="light" size="md" showArrows showDots />`;

  const autoPlayCode = `<Carousel
  slides={slides}
  variant="dark"
  size="lg"
  autoPlay
  autoPlayInterval={2500}
  showDots
  showArrows
/>`;

  const noLoopCode = `<Carousel
  slides={slides}
  variant="outline"
  size="sm"
  loop={false}
  showArrows
  showDots={false}
/>`;

  const propsData = [
    {
      prop: "slides",
      type: "CarouselSlide[]",
      default: "-",
      description:
        "Array of slide objects. Each can have image, title, description, or custom content.",
    },
    {
      prop: "variant",
      type: '"light" | "dark" | "outline"',
      default: '"light"',
      description: "Visual style of the carousel container.",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Height of the carousel.",
    },
    {
      prop: "autoPlay",
      type: "boolean",
      default: "false",
      description: "Automatically advance slides on a timer.",
    },
    {
      prop: "autoPlayInterval",
      type: "number",
      default: "3000",
      description: "Milliseconds between auto-advances.",
    },
    {
      prop: "showDots",
      type: "boolean",
      default: "true",
      description: "Show dot indicators at the bottom.",
    },
    {
      prop: "showArrows",
      type: "boolean",
      default: "true",
      description: "Show previous/next arrow buttons.",
    },
    {
      prop: "loop",
      type: "boolean",
      default: "true",
      description: "Loop back to the first slide after the last.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p className="text-4xl font-bold tracking-tight">Carousel</p>
        <p className="text-lg text-muted">
          A slideshow component for cycling through images or content with
          arrows, dots, and optional autoplay.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <div className="flex flex-col gap-10">

          <div className="space-y-2">
            <h3 className="text-lg font-medium">Default</h3>
            <ComponentDemo code={basicCode}>
              <div className="w-full max-w-xl">
                <Carousel slides={slides} variant="light" size="md" showArrows showDots />
              </div>
            </ComponentDemo>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-medium">Dark + AutoPlay</h3>
            <ComponentDemo code={autoPlayCode}>
              <div className="w-full max-w-xl">
                <Carousel
                  slides={slides}
                  variant="dark"
                  size="lg"
                  autoPlay
                  autoPlayInterval={2500}
                  showDots
                  showArrows
                />
              </div>
            </ComponentDemo>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-medium">Outline + No Loop</h3>
            <ComponentDemo code={noLoopCode}>
              <div className="w-full max-w-xl">
                <Carousel
                  slides={slides}
                  variant="outline"
                  size="sm"
                  loop={false}
                  showArrows
                  showDots={false}
                />
              </div>
            </ComponentDemo>
          </div>

        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default CarouselPage;
