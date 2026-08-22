import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const TooltipPage = () => {
  const usageCode = `import { Tooltip } from "@/components/Tooltip/Tooltip";

<Tooltip content="Dark tooltip" variant="dark" placement="top">
  <Button variant="primary" size="sm">Dark</Button>
</Tooltip>

<Tooltip content="Light tooltip" variant="light" placement="right">
  <Button variant="outline" size="sm">Light</Button>
</Tooltip>

<Tooltip content="Outline tooltip" variant="outline" placement="bottom">
  <Button variant="secondary" size="sm">Outline</Button>
</Tooltip>`;

  const placementsdata = `<Tooltip content="Top" placement="top">
  <Button size="sm">Top</Button>
</Tooltip>
<Tooltip content="Bottom" placement="bottom">
  <Button size="sm">Bottom</Button>
</Tooltip>
<Tooltip content="Left" placement="left">
  <Button size="sm">Left</Button>
</Tooltip>
<Tooltip content="Right" placement="right">
  <Button size="sm">Right</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "The text displayed inside the tooltip bubble.",
    },
    {
      prop: "variant",
      type: '"dark" | "light" | "outline"',
      default: '"dark"',
      description: "Controls the visual style of the tooltip.",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Controls the padding and font size of the tooltip.",
    },
    {
      prop: "placement",
      type: '"top" | "bottom" | "left" | "right"',
      default: '"top"',
      description: "Position of the tooltip relative to its trigger element.",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      description: "The trigger element that the tooltip wraps around.",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional custom class names for the tooltip bubble.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <div className="space-y-2">
        <p className="text-4xl font-bold tracking-tight">Tooltip</p>
        <p className="text-lg text-muted">
          A floating label that appears on hover, providing additional context for an element.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={usageCode}>
          <div className="flex gap-8 flex-wrap items-center justify-center">
            <Tooltip content="Dark tooltip" variant="dark" placement="top">
              <Button variant="primary" size="sm">Dark</Button>
            </Tooltip>
            <Tooltip content="Light tooltip" variant="light" placement="top">
              <Button variant="outline" size="sm">Light</Button>
            </Tooltip>
            <Tooltip content="Outline tooltip" variant="outline" placement="top">
              <Button variant="secondary" size="sm">Outline</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Placements</h2>
        <ComponentDemo code={placementsdata}>
          <div className="flex gap-8 flex-wrap items-center justify-center">
            <Tooltip content="Top" placement="top">
              <Button variant="primary" size="sm">Top</Button>
            </Tooltip>
            <Tooltip content="Bottom" placement="bottom">
              <Button variant="primary" size="sm">Bottom</Button>
            </Tooltip>
            <Tooltip content="Left" placement="left">
              <Button variant="primary" size="sm">Left</Button>
            </Tooltip>
            <Tooltip content="Right" placement="right">
              <Button variant="primary" size="sm">Right</Button>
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
