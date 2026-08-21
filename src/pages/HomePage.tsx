import { useNavigate } from "react-router";
import { Button } from "@/components/Button/Button";
import { Badge } from "@/components/Badge/Badge";
import { Card } from "@/components/Card/Card";
import {
  ArrowRight,
  Sparkles,
  Layers,
  Zap,
  Copy,
  Check,
  BookOpen,
} from "lucide-react";
import { useState } from "react";

const HomePage = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const installCommand = "npm install dev-ease-ui";

  const handleCopy = () => {
    navigator.clipboard.writeText(installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const featureCards = [
    {
      icon: <Sparkles className="text-orange-500" size={24} />,
      title: "GSAP Motion Engine",
      description:
        "Hardware-accelerated micro-interactions, jiggles, lifts, bounces, and entrance animations pre-wired into every component.",
    },
    {
      icon: <Zap className="text-amber-500" size={24} />,
      title: "Tailwind CSS v4 Ready",
      description:
        "Engineered with modern CSS custom variables, class-variance-authority, and zero runtime stylesheet overhead.",
    },
    {
      icon: <Layers className="text-rose-500" size={24} />,
      title: "Full TypeScript Typings",
      description:
        "100% type-safe components, props interfaces, and auto-completing variant props for clean developer workflows.",
    },
  ];

  const quickLinks = [
    { name: "Button", path: "/components/button", desc: "Animated interactive buttons" },
    { name: "Card", path: "/components/card", desc: "3D tilt & motion containers" },
    { name: "Carousel", path: "/components/carousel", desc: "Autoplay slider with GSAP transitions" },
    { name: "Tooltip", path: "/components/tooltip", desc: "Floating hints with directional arrows" },
    { name: "Modal", path: "/components/modal", desc: "Overlay dialogs & alerts" },
    { name: "Input", path: "/components/input", desc: "Animated form inputs & password controls" },
    { name: "Navbar", path: "/components/navbar", desc: "Responsive navigation headers" },
    { name: "Layout", path: "/components/layout", desc: "Container, Grid, Flex, Stack primitives" },
    { name: "Accordion", path: "/components/accordion", desc: "Smooth collapsible disclosure items" },
    { name: "Badge", path: "/components/badge", desc: "Status indicators & radar pulse dots" },
    { name: "Tabs", path: "/components/tabs", desc: "Tabbed views with animated indicators" },
    { name: "Switch", path: "/components/switch", desc: "Smooth animated toggle switches" },
    { name: "Avatar", path: "/components/avatar", desc: "Profile avatars with fallback & status dots" },
    { name: "Progress", path: "/components/progress", desc: "Animated progress bars & pulse modes" },
    { name: "Skeleton", path: "/components/skeleton", desc: "Shimmer loading placeholders" },
    { name: "Alert", path: "/components/alert", desc: "Semantic callouts & notification banners" },
    { name: "Dropdown", path: "/components/dropdown", desc: "Animated floating menus & actions" },
    { name: "Toast", path: "/components/toast", desc: "Floating toast notification feedback" },
    { name: "Sheet", path: "/components/sheet", desc: "Off-canvas sliding drawer panels" },
    { name: "Pagination", path: "/components/pagination", desc: "Interactive numbered page navigation" },
    { name: "Kbd", path: "/components/kbd", desc: "Keyboard shortcut key badges" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 space-y-20 text-left">
      <section className="text-center space-y-6 max-w-3xl mx-auto">
        <div className="flex justify-center">
          <Badge variant="peach" dot size="lg">
            v1.0.6 Latest Release
          </Badge>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-stone-950 dark:text-stone-50 leading-tight">
          Effortlessly craft{" "}
          <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 bg-clip-text text-transparent">
            animated React UIs
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl mx-auto font-normal">
          A high-performance React component library designed with GSAP animations, Tailwind CSS, and TypeScript for rapid, beautiful frontends.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Button
            variant="primary"
            size="lg"
            hoverAnimation="bounce"
            onClick={() => navigate("/components/button")}
            className="flex items-center gap-2 shadow-md shadow-orange-500/20"
          >
            <span>Explore Components</span>
            <ArrowRight size={17} />
          </Button>

          <Button
            variant="outline"
            size="lg"
            hoverAnimation="scale"
            onClick={() => navigate("/documentation")}
            className="flex items-center gap-2"
          >
            <BookOpen size={17} />
            <span>Read Docs</span>
          </Button>
        </div>

        <div className="pt-2 flex items-center justify-center">
          <div className="flex items-center gap-3 px-4 py-2 bg-stone-900 text-stone-100 rounded-xl border border-stone-800 shadow-inner font-mono text-xs sm:text-sm">
            <span className="text-orange-400">$</span>
            <span>{installCommand}</span>
            <button
              onClick={handleCopy}
              className="ml-2 p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition cursor-pointer"
              aria-label="Copy install command"
            >
              {copied ? (
                <Check size={15} className="text-emerald-400" />
              ) : (
                <Copy size={15} />
              )}
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featureCards.map((feat, idx) => (
          <Card
            key={idx}
            variant="light"
            size="md"
            hoverAnimation="shadowPulse"
            className="p-6 border border-stone-200 dark:border-stone-800"
          >
            <div className="p-3 bg-orange-50 dark:bg-stone-800 rounded-xl w-fit mb-4">
              {feat.icon}
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2 text-stone-900 dark:text-stone-50">
              {feat.title}
            </h3>
            <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed font-normal">
              {feat.description}
            </p>
          </Card>
        ))}
      </section>

      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
            Explore All Components
          </h2>
          <p className="text-sm sm:text-base text-stone-700 dark:text-stone-400 font-normal">
            Interactive, responsive building blocks ready to drop into your applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((item) => (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              className="p-5 rounded-2xl border border-stone-200 bg-white hover:border-orange-500 hover:shadow-md transition-all duration-200 cursor-pointer group dark:bg-stone-900 dark:border-stone-800 dark:hover:border-orange-500"
            >
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="font-bold text-stone-900 dark:text-stone-50 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {item.name}
                </h4>
                <ArrowRight
                  size={16}
                  className="text-stone-400 group-hover:text-orange-500 group-hover:translate-x-1 transition-all"
                />
              </div>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
