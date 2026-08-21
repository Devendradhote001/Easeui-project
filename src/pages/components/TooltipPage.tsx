import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";

const TooltipPage = () => {
  const basicUsageCode = `import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";

<Tooltip content="Tooltip on left" position="left" variant="peach">
  <Button variant="secondary" size="sm">Left</Button>
</Tooltip>

<Tooltip content="Tooltip on top" position="top" variant="primary">
  <Button variant="primary" size="sm">Top</Button>
</Tooltip>

<Tooltip content="Tooltip on bottom" position="bottom" variant="light">
  <Button variant="outline" size="sm">Bottom</Button>
</Tooltip>

<Tooltip content="Tooltip on right" position="right" variant="dark">
  <Button variant="dark" size="sm">Right</Button>
</Tooltip>`;

  const animationsCode = `import { Tooltip } from "@/components/Tooltip";
import { Button } from "@/components/Button";

<Tooltip content="Scale entrance" animation="scaleIn" position="top">
  <Button variant="primary" size="sm">ScaleIn</Button>
</Tooltip>

<Tooltip content="Slide up entrance" animation="slideUp" position="top">
  <Button variant="secondary" size="sm">SlideUp</Button>
</Tooltip>

<Tooltip content="Click to toggle" trigger="click" position="bottom">
  <Button variant="outline" size="sm">Click Toggle</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "ReactNode",
      default: "-",
      description: "Content displayed inside the tooltip bubble",
    },
    {
      prop: "children",
      type: "ReactNode",
      default: "-",
      description: "Target trigger element that activates the tooltip",
    },
    {
      prop: "position",
      type: '"left" | "top" | "bottom" | "right"',
      default: '"top"',
      description: "Preferred placement position relative to trigger element",
    },
    {
      prop: "variant",
      type: '"dark" | "light" | "primary" | "peach" | "glass"',
      default: '"dark"',
      description: "Visual style variant of tooltip balloon",
    },
    {
      prop: "animation",
      type: '"scaleIn" | "fadeIn" | "slideUp"',
      default: '"scaleIn"',
      description: "GSAP entrance animation effect when appearing",
    },
    {
      prop: "delay",
      type: "number",
      default: "100",
      description: "Delay before appearing in milliseconds",
    },
    {
      prop: "arrow",
      type: "boolean",
      default: "true",
      description: "Whether to display the directional pointer arrow",
    },
    {
      prop: "trigger",
      type: '"hover" | "click"',
      default: '"hover"',
      description: "Event trigger mode to reveal tooltip",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Tooltip
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Floating contextual hint elements with directional arrows, GSAP entrance animations, and orange-peach themes.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Position & Theme Variants
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 py-10 px-4">
            <Tooltip content="Tooltip on left" position="left" variant="peach">
              <Button variant="secondary" size="sm" hoverAnimation="none" animation="none">
                Left
              </Button>
            </Tooltip>

            <Tooltip content="Tooltip on top" position="top" variant="primary">
              <Button variant="primary" size="sm" hoverAnimation="none" animation="none">
                Top
              </Button>
            </Tooltip>

            <Tooltip content="Tooltip on bottom" position="bottom" variant="light">
              <Button variant="outline" size="sm" hoverAnimation="none" animation="none">
                Bottom
              </Button>
            </Tooltip>

            <Tooltip content="Tooltip on right" position="right" variant="dark">
              <Button variant="dark" size="sm" hoverAnimation="none" animation="none">
                Right
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Animations & Trigger Modes
        </h2>
        <ComponentDemo code={animationsCode}>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 py-10 px-4">
            <Tooltip content="Scale entrance effect" animation="scaleIn" position="top" variant="primary">
              <Button variant="primary" size="sm" hoverAnimation="none" animation="none">
                Scale In
              </Button>
            </Tooltip>

            <Tooltip content="Slide up entrance effect" animation="slideUp" position="top" variant="peach">
              <Button variant="secondary" size="sm" hoverAnimation="none" animation="none">
                Slide Up
              </Button>
            </Tooltip>

            <Tooltip content="Click again to dismiss" trigger="click" position="bottom" variant="dark">
              <Button variant="outline" size="sm" hoverAnimation="none" animation="none">
                Click Trigger
              </Button>
            </Tooltip>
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

export default TooltipPage;
