import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const TooltipPage = () => {
  const basicUsageCode = `import { Tooltip } from "@/components/Tooltip/Tooltip"

<Tooltip content="This is a tooltip" placement="top" variant="dark">
  <Button variant="primary" size="sm">Hover me</Button>
</Tooltip>`;

  const placementsCode = `import { Tooltip } from "@/components/Tooltip/Tooltip"

<Tooltip content="Top tooltip" placement="top" variant="dark">
  <Button variant="primary" size="sm">Top</Button>
</Tooltip>

<Tooltip content="Bottom tooltip" placement="bottom" variant="primary">
  <Button variant="secondary" size="sm">Bottom</Button>
</Tooltip>

<Tooltip content="Left tooltip" placement="left" variant="success">
  <Button variant="outline" size="sm">Left</Button>
</Tooltip>

<Tooltip content="Right tooltip" placement="right" variant="destructive">
  <Button variant="destructive" size="sm">Right</Button>
</Tooltip>`;

  const variantsCode = `import { Tooltip } from "@/components/Tooltip/Tooltip"

<Tooltip content="Dark tooltip" variant="dark" placement="top">
  <Button variant="dark" size="sm">Dark</Button>
</Tooltip>

<Tooltip content="Light tooltip" variant="light" placement="top">
  <Button variant="ghost" size="sm">Light</Button>
</Tooltip>

<Tooltip content="Primary tooltip" variant="primary" placement="top">
  <Button variant="primary" size="sm">Primary</Button>
</Tooltip>

<Tooltip content="Success tooltip" variant="success" placement="top">
  <Button variant="ok" size="sm">Success</Button>
</Tooltip>

<Tooltip content="Danger tooltip" variant="destructive" placement="top">
  <Button variant="destructive" size="sm">Danger</Button>
</Tooltip>`;

  const delayCode = `import { Tooltip } from "@/components/Tooltip/Tooltip"

<Tooltip content="Appears after 500ms" placement="top" variant="primary" delayMs={500}>
  <Button variant="primary" size="sm">Delayed (500ms)</Button>
</Tooltip>

<Tooltip content="No arrow here" placement="bottom" variant="dark" showArrow={false}>
  <Button variant="dark" size="sm">No Arrow</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "The text or element displayed inside the tooltip bubble",
    },
    {
      prop: "placement",
      type: '"top" | "bottom" | "left" | "right"',
      default: '"top"',
      description: "Where the tooltip appears relative to its trigger",
    },
    {
      prop: "variant",
      type: '"dark" | "light" | "primary" | "destructive" | "success"',
      default: '"dark"',
      description: "The visual color style of the tooltip",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"fadeIn"',
      description: "Entrance animation played when the tooltip appears",
    },
    {
      prop: "showArrow",
      type: "boolean",
      default: "true",
      description: "Whether to render the small directional arrow on the tooltip",
    },
    {
      prop: "delayMs",
      type: "number",
      default: "0",
      description: "Milliseconds to wait before showing the tooltip on hover",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Tooltip
        </p>
        <p className="text-lg" style={{ color: "var(--text-muted)" }}>
          A floating label that appears on hover to provide additional context for an element.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <Tooltip content="This is a tooltip" placement="top" variant="dark">
            <Button variant="primary" size="sm" animation="scaleIn">
              Hover me
            </Button>
          </Tooltip>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Placements</h2>
        <ComponentDemo code={placementsCode}>
          <div className="flex gap-6 flex-wrap items-center justify-center">
            <Tooltip content="Top tooltip" placement="top" variant="dark">
              <Button variant="primary" size="sm" animation="fadeIn">
                Top
              </Button>
            </Tooltip>
            <Tooltip content="Bottom tooltip" placement="bottom" variant="primary">
              <Button variant="secondary" size="sm" animation="fadeIn">
                Bottom
              </Button>
            </Tooltip>
            <Tooltip content="Left tooltip" placement="left" variant="success">
              <Button variant="outline" size="sm" animation="fadeIn">
                Left
              </Button>
            </Tooltip>
            <Tooltip content="Right tooltip" placement="right" variant="destructive">
              <Button variant="destructive" size="sm" animation="fadeIn">
                Right
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <ComponentDemo code={variantsCode}>
          <div className="flex gap-6 flex-wrap items-center justify-center">
            <Tooltip content="Dark tooltip" variant="dark" placement="top">
              <Button variant="dark" size="sm" animation="slideUp">
                Dark
              </Button>
            </Tooltip>
            <Tooltip content="Light tooltip" variant="light" placement="top">
              <Button variant="ghost" size="sm" animation="slideUp">
                Light
              </Button>
            </Tooltip>
            <Tooltip content="Primary tooltip" variant="primary" placement="top">
              <Button variant="primary" size="sm" animation="slideUp">
                Primary
              </Button>
            </Tooltip>
            <Tooltip content="Success tooltip" variant="success" placement="top">
              <Button variant="ok" size="sm" animation="slideUp">
                Success
              </Button>
            </Tooltip>
            <Tooltip content="Danger tooltip" variant="destructive" placement="top">
              <Button variant="destructive" size="sm" animation="slideUp">
                Danger
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Delay & Arrow</h2>
        <ComponentDemo code={delayCode}>
          <div className="flex gap-6 flex-wrap items-center justify-center">
            <Tooltip
              content="Appears after 500ms"
              placement="top"
              variant="primary"
              delayMs={500}
              animation="scaleIn"
            >
              <Button variant="primary" size="sm" animation="bounceIn">
                Delayed (500ms)
              </Button>
            </Tooltip>
            <Tooltip
              content="No arrow here"
              placement="bottom"
              variant="dark"
              showArrow={false}
            >
              <Button variant="dark" size="sm" animation="bounceIn">
                No Arrow
              </Button>
            </Tooltip>
          </div>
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
