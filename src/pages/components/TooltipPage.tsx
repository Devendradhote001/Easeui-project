import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const TooltipPage = () => {
  const basicUsageCode = `
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/Tooltip/Tooltip";

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button>Hover me</Button>
    </TooltipTrigger>

    <TooltipContent>
      This is a tooltip
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`;

  const animationsCode = `
{/* Slide (direction-aware, default) */}
<TooltipContent animation="slide">Slide tooltip</TooltipContent>

{/* Fade */}
<TooltipContent animation="fade">Fade tooltip</TooltipContent>

{/* Scale */}
<TooltipContent animation="scale">Scale tooltip</TooltipContent>

{/* Bounce */}
<TooltipContent animation="bounce">Bounce tooltip</TooltipContent>`;

  const propsData = [
    {
      prop: "animation",
      type: '"slide" | "fade" | "scale" | "bounce"',
      default: '"slide"',
      description: "Controls the enter/exit animation style of the tooltip",
    },
    {
      prop: "side",
      type: '"top" | "right" | "bottom" | "left"',
      default: '"top"',
      description: "The side of the trigger where the tooltip appears",
    },
    {
      prop: "sideOffset",
      type: "number",
      default: "6",
      description: "The distance between the tooltip and its trigger",
    },
    {
      prop: "align",
      type: '"start" | "center" | "end"',
      default: '"center"',
      description: "The alignment of the tooltip relative to its trigger",
    },
    {
      prop: "variant",
      type: '"dark" | "light" | "primary" | "destructive"',
      default: '"dark"',
      description: "The visual style variant of the tooltip",
    },
    {
      prop: "size",
      type: '"sm" | "default" | "lg"',
      default: '"default"',
      description: "The size of the tooltip",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      {/* Header */}
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Tooltip
        </p>

        <p className="text-lg text-gray-600">
          Displays additional information when the user hovers over or focuses
          on an element. Supports smooth enter/exit animations.
        </p>
      </header>

      {/* Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>

        <ComponentDemo code={basicUsageCode}>
          <TooltipProvider>
            <div className="flex justify-center">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale">Hover me</Button>
                </TooltipTrigger>

                <TooltipContent>This is a tooltip</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </ComponentDemo>
      </section>

      {/* Animations */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Animations</h2>
        <p className="text-sm text-gray-500">
          Use the <code className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-zinc-800 font-mono text-xs">animation</code> prop
          to choose how the tooltip enters and exits.
        </p>

        <ComponentDemo code={animationsCode}>
          <TooltipProvider>
            <div className="flex flex-wrap justify-center gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm">Slide (default)</Button>
                </TooltipTrigger>
                <TooltipContent animation="slide" side="top">
                  Slide - direction-aware ✨
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm" variant="outline">Fade</Button>
                </TooltipTrigger>
                <TooltipContent animation="fade" variant="light" side="top">
                  Fade in / out 
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm" variant="primary">Scale</Button>
                </TooltipTrigger>
                <TooltipContent animation="scale" variant="primary" side="top">
                  Scale pop 
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm" variant="destructive">Bounce</Button>
                </TooltipTrigger>
                <TooltipContent animation="bounce" variant="destructive" side="top">
                  Bounce in 
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </ComponentDemo>
      </section>

      {/* Positions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Positions</h2>

        <ComponentDemo
          code={`
<TooltipContent side="top">Tooltip on top</TooltipContent>
<TooltipContent side="right">Tooltip on right</TooltipContent>
<TooltipContent side="bottom">Tooltip on bottom</TooltipContent>
<TooltipContent side="left">Tooltip on left</TooltipContent>
`}
        >
          <TooltipProvider>
            <div className="flex flex-wrap justify-center gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm">Top</Button>
                </TooltipTrigger>
                <TooltipContent side="top">Tooltip on top</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm">Right</Button>
                </TooltipTrigger>
                <TooltipContent side="right">Tooltip on right</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm">Bottom</Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Tooltip on bottom</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" size="sm">Left</Button>
                </TooltipTrigger>
                <TooltipContent side="left">Tooltip on left</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </ComponentDemo>
      </section>

      {/* Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>

        <ComponentDemo
          code={`
<TooltipContent variant="dark">Dark tooltip</TooltipContent>
<TooltipContent variant="light">Light tooltip</TooltipContent>
<TooltipContent variant="primary">Primary tooltip</TooltipContent>
<TooltipContent variant="destructive">Destructive tooltip</TooltipContent>
`}
        >
          <TooltipProvider>
            <div className="flex flex-wrap justify-center gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" variant="dark">Dark</Button>
                </TooltipTrigger>
                <TooltipContent variant="dark">Dark tooltip</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" variant="outline">Light</Button>
                </TooltipTrigger>
                <TooltipContent variant="light">Light tooltip</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" variant="primary">Primary</Button>
                </TooltipTrigger>
                <TooltipContent variant="primary">Primary tooltip</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button hoverAnimation="scale" variant="destructive">Destructive</Button>
                </TooltipTrigger>
                <TooltipContent variant="destructive">Destructive tooltip</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TooltipPage;