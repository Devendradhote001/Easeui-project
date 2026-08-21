import { Button } from "@/components/Button/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const ButtonPage = () => {
  const basicUsageCode = `import { Button } from "@/components/Button";

<Button variant="primary" animation="scaleIn" hoverAnimation="jiggle" size="sm">
  Jiggle
</Button>
<Button variant="secondary" animation="slideUp" hoverAnimation="bounce" size="default">
  Bounce
</Button>
<Button variant="outline" animation="fadeIn" hoverAnimation="scale" size="lg">
  Scale
</Button>
<Button variant="dark" animation="bounceIn" hoverAnimation="none" size="sm">
  Dark
</Button>`;

  const propsData = [
    {
      prop: "variant",
      type: '"primary" | "secondary" | "outline" | "destructive" | "ghost" | "dark" | "ok" | "link"',
      default: '"primary"',
      description: "Visual style theme of the button",
    },
    {
      prop: "size",
      type: '"sm" | "default" | "lg" | "xl" | "icon" | "full" | "auto"',
      default: '"default"',
      description: "Dimensions and internal padding of the button",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"none"',
      description: "GSAP entrance animation triggered on mount",
    },
    {
      prop: "hoverAnimation",
      type: '"jiggle" | "scale" | "bounce" | "none"',
      default: '"none"',
      description: "GSAP micro-interaction animation on hover",
    },
    {
      prop: "asChild",
      type: "boolean",
      default: "false",
      description: "Allows rendering as custom slotted child element",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Button
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Displays an interactive button or component with built-in GSAP animations and orange-peach themes.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Interactive Examples
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex gap-4 flex-wrap items-center justify-center">
            <Button
              animation="scaleIn"
              variant="primary"
              hoverAnimation="jiggle"
              size="sm"
            >
              Jiggle
            </Button>
            <Button
              animation="slideUp"
              variant="secondary"
              hoverAnimation="bounce"
              size="default"
            >
              Bounce
            </Button>
            <Button
              animation="fadeIn"
              variant="outline"
              hoverAnimation="scale"
              size="lg"
            >
              Scale
            </Button>
            <Button
              animation="bounceIn"
              hoverAnimation="none"
              variant="dark"
              size="sm"
            >
              Dark
            </Button>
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

export default ButtonPage;
