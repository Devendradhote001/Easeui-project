import { useState } from "react";
import { useNavigate } from "react-router";
import { Badge } from "@/components/Badge/Badge";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/Input/Input";
import { Switch } from "@/components/Switch/Switch";
import CodeBlock from "@/components/Personal/CodeBlock";
import {
  BookOpen,
  Terminal,
  Palette,
  Sparkles,
  Layers,
  ArrowRight,
  HelpCircle,
  Sun,
  Moon,
} from "lucide-react";

const DocumentationPage = () => {
  const navigate = useNavigate();
  const [activeManager, setActiveManager] = useState<"npm" | "yarn" | "pnpm">("npm");
  const [demoTheme, setDemoTheme] = useState<"light" | "dark">("light");

  const installCommands = {
    npm: "npm install dev-ease-ui",
    yarn: "yarn add dev-ease-ui",
    pnpm: "pnpm add dev-ease-ui",
  };

  const importSetupCode = `import "dev-ease-ui/style.css";
import { Button, Card, Modal, Input, Carousel, Tooltip } from "dev-ease-ui";

export default function App() {
  return (
    <div className="p-8">
      <Button variant="primary" hoverAnimation="bounce">
        Hello EaseUI
      </Button>
    </div>
  );
}`;

  const themeHookCode = `import { useEffect, useState } from "react";

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme, setTheme };
}`;

  const themeSetupCode = `:root {
  --bg-color: #ffffff;
  --text-color: #0f172a;
  --text-muted: #475569;
  --border-color: #e2e8f0;
  --card-bg: #ffffff;
  --primary-color: #ea580c;
  --primary-hover: #c2410c;
  --peach-light: #fff7ed;
  --peach-accent: #fb923c;
}

[data-theme="dark"] {
  --bg-color: #09090b;
  --text-color: #f8fafc;
  --text-muted: #94a3b8;
  --border-color: #27272a;
  --card-bg: #18181b;
  --primary-color: #f97316;
  --primary-hover: #fb923c;
  --peach-light: #2c160c;
  --peach-accent: #fdba74;
}`;

  const animationExampleCode = `import { Button, Card, Badge } from "dev-ease-ui";

<Button
  variant="primary"
  animation="scaleIn"
  hoverAnimation="jiggle"
>
  Interactive Button
</Button>

<Card
  title="Animated Card"
  hoverAnimation="float3D"
  description="Card with 3D perspective tilt on mouse move"
/>

<Badge variant="primary" dot pulse>
  Live Status
</Badge>`;

  const componentsTable = [
    { name: "Button", route: "/components/button", desc: "Interactive button with GSAP hover & entrance animations" },
    { name: "Card", route: "/components/card", desc: "3D tilt, float, and interactive card container" },
    { name: "Modal", route: "/components/modal", desc: "Animated dialog overlay with backdrop blur" },
    { name: "Input", route: "/components/input", desc: "Animated, floating label, password, number & textarea inputs" },
    { name: "Navbar", route: "/components/navbar", desc: "Responsive navigation bar with theme variants" },
    { name: "Carousel", route: "/components/carousel", desc: "Autoplay slider with GSAP transitions & indicators" },
    { name: "Tooltip", route: "/components/tooltip", desc: "Floating contextual hints with directional arrows" },
    { name: "Layout", route: "/components/layout", desc: "Container, Grid, Flex, Stack, and Section layout primitives" },
    { name: "Accordion", route: "/components/accordion", desc: "Collapsible animated accordion panels" },
    { name: "Badge", route: "/components/badge", desc: "Status indicators, pill tags, and pulsing radar dots" },
    { name: "Tabs", route: "/components/tabs", desc: "Tabbed views with smooth content transitions" },
    { name: "Switch", route: "/components/switch", desc: "Smooth toggle switches with label support" },
    { name: "Avatar", route: "/components/avatar", desc: "Profile avatars with fallback, status dots, and group stacks" },
    { name: "Progress", route: "/components/progress", desc: "Animated progress bars with percentages and pulse mode" },
    { name: "Skeleton", route: "/components/skeleton", desc: "Shimmering loading placeholders for cards and text" },
    { name: "Alert", route: "/components/alert", desc: "Semantic callouts and contextual notification banners" },
    { name: "Dropdown", route: "/components/dropdown", desc: "Animated floating menu with shortcuts and dividers" },
    { name: "Toast", route: "/components/toast", desc: "Floating feedback notification popups with auto-dismiss" },
    { name: "Sheet", route: "/components/sheet", desc: "Off-canvas sliding side/bottom drawer panels" },
    { name: "Pagination", route: "/components/pagination", desc: "Numbered pagination controls with ellipsis overflow" },
    { name: "Kbd", route: "/components/kbd", desc: "Embossed keyboard shortcut key badges" },
  ];

  const animationPresets = [
    { name: "fadeIn", type: "Entrance", desc: "Smooth opacity fade in" },
    { name: "scaleIn", type: "Entrance", desc: "Spring scale expansion" },
    { name: "slideUp", type: "Entrance", desc: "Upward vertical slide in" },
    { name: "bounceIn", type: "Entrance", desc: "Playful bouncy entrance" },
    { name: "jiggle", type: "Hover", desc: "Micro-rotational jiggle on hover" },
    { name: "scale", type: "Hover", desc: "Smooth hover magnification" },
    { name: "bounce", type: "Hover", desc: "Vertical bounce micro-interaction" },
    { name: "float3D", type: "Hover", desc: "3D perspective tilt following mouse movement" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-16 text-left">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary" dot size="md">
            Documentation
          </Badge>
          <Badge variant="peach" size="md">
            v1.0.6
          </Badge>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Getting Started with <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 bg-clip-text text-transparent">EaseUI</span>
        </h1>

        <p className="text-base sm:text-lg text-stone-700 dark:text-stone-300 max-w-3xl leading-relaxed font-normal">
          EaseUI is a production-grade React UI component library designed with GSAP animations, Tailwind CSS, and full TypeScript support for crafting fast, lively, and accessible web applications.
        </p>
      </header>

      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <Terminal className="text-orange-500" size={22} />
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            1. Installation
          </h2>
        </div>

        <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
          Install the library package via your preferred package manager:
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            {(["npm", "yarn", "pnpm"] as const).map((pkg) => (
              <button
                key={pkg}
                onClick={() => setActiveManager(pkg)}
                className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl transition-all cursor-pointer ${
                  activeManager === pkg
                    ? "bg-orange-500 text-white shadow-xs"
                    : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"
                }`}
              >
                {pkg}
              </button>
            ))}
          </div>

          <CodeBlock code={installCommands[activeManager]} language="bash" />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <BookOpen className="text-orange-500" size={22} />
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            2. Quick Start & Styles Setup
          </h2>
        </div>

        <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
          Import the pre-bundled stylesheet into your application root entry file (<code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">main.tsx</code> or <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">App.tsx</code>), then import and use any component:
        </p>

        <CodeBlock code={importSetupCode} language="tsx" />
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <Palette className="text-orange-500" size={22} />
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            3. Light and Dark Mode Theming
          </h2>
        </div>

        <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
          EaseUI is engineered with an Orange-Peach warm palette and native dual-theme support. Dark mode is activated by setting <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">data-theme="dark"</code> on the root <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">&lt;html&gt;</code> element.
        </p>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
            CSS Custom Properties Architecture
          </h3>
          <CodeBlock code={themeSetupCode} language="css" />
        </div>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
            React Theme Switcher Hook
          </h3>
          <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
            You can manage theme toggling easily in React with this custom hook:
          </p>
          <CodeBlock code={themeHookCode} language="tsx" />
        </div>

        <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-900/60 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                Interactive Theme Sandbox
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                Preview how EaseUI components adapt dynamically between Light and Dark mode.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setDemoTheme("light")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  demoTheme === "light"
                    ? "bg-white text-stone-950 shadow-xs border border-stone-300"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <Sun size={14} className="text-amber-500" />
                <span>Light</span>
              </button>

              <button
                onClick={() => setDemoTheme("dark")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  demoTheme === "dark"
                    ? "bg-stone-950 text-white shadow-xs border border-stone-700"
                    : "text-stone-400 hover:text-stone-200"
                }`}
              >
                <Moon size={14} className="text-orange-400" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          <div
            className={`p-6 rounded-2xl border transition-all duration-300 ${
              demoTheme === "light"
                ? "bg-white text-stone-900 border-stone-200 shadow-sm"
                : "bg-stone-950 text-stone-100 border-stone-800 shadow-xl"
            }`}
          >
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <Badge variant="primary" dot pulse size="md">
                Live Status
              </Badge>
              <Badge variant="peach" size="md">
                Solid Peach
              </Badge>
              <Badge variant="outline" size="md">
                Outline
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <Input
                  label="Subscriber Name"
                  placeholder="Amit Swain"
                  size="sm"
                />
                <Button variant="primary" size="sm" className="w-full">
                  Primary Action
                </Button>
              </div>

              <div className="space-y-3">
                <Input
                  label="Notification Email"
                  type="email"
                  placeholder="amit@example.com"
                  size="sm"
                />
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                    Enable Auto-Sync
                  </span>
                  <Switch defaultChecked size="sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <Sparkles className="text-orange-500" size={22} />
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            4. GSAP Animation Engine
          </h2>
        </div>

        <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
          Components come pre-wired with hardware-accelerated GSAP animations. Pass <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">animation</code> for mount transitions or <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">hoverAnimation</code> for micro-interactions:
        </p>

        <CodeBlock code={animationExampleCode} language="tsx" />

        <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs bg-white dark:bg-stone-900">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60">
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                  Animation Preset
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                  Trigger Phase
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                  Visual Motion Effect
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
              {animationPresets.map((anim, idx) => (
                <tr key={idx} className="hover:bg-orange-50/40 dark:hover:bg-stone-800/50">
                  <td className="px-4 py-3 font-mono font-semibold text-xs md:text-sm text-orange-600 dark:text-orange-400">
                    {anim.name}
                  </td>
                  <td className="px-4 py-3 text-xs md:text-sm font-semibold text-stone-800 dark:text-stone-200">
                    {anim.type}
                  </td>
                  <td className="px-4 py-3 text-xs md:text-sm text-stone-700 dark:text-stone-300">
                    {anim.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <Layers className="text-orange-500" size={22} />
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            5. Component Catalog & Quick Links
          </h2>
        </div>

        <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base">
          Click any component below to access interactive examples, API tables, and code snippets:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {componentsTable.map((item) => (
            <div
              key={item.name}
              onClick={() => navigate(item.route)}
              className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-orange-500 dark:hover:border-orange-500 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-stone-900 dark:text-stone-50 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {item.name}
                </span>
                <ArrowRight size={15} className="text-stone-400 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-3">
          <HelpCircle className="text-orange-500" size={22} />
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
            6. Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
            <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm sm:text-base mb-1.5">
              How do I use EaseUI with Next.js App Router?
            </h4>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
              When using animated components in Next.js App Router, add the <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">'use client'</code> directive at the top of the file since GSAP relies on browser window and DOM lifecycle hooks.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
            <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm sm:text-base mb-1.5">
              Can I customize the Tailwind CSS classes?
            </h4>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
              Yes. All components accept standard <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">className</code> props and merge them automatically using <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">tailwind-merge</code> and <code className="font-mono text-orange-600 dark:text-orange-400 font-semibold">clsx</code>.
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-rose-500/10 border border-orange-200 dark:border-orange-950">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-50">
            Ready to explore the components?
          </h3>
          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 font-normal">
            Jump directly into live interactive previews and documentation.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => navigate("/components/button")}
          className="flex items-center gap-2 shadow-sm shadow-orange-500/20"
        >
          <span>Browse Components</span>
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
};

export default DocumentationPage;
