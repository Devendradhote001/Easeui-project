import { useState } from "react";
import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const TooltipPage = () => {
  const [controlledOpen, setControlledOpen] = useState(false);

  const basicCode = `import { Tooltip } from "@/components/Tooltip/Tooltip";
import { Button } from "@/components/Button/Button";

<Tooltip content="Delete">
  <Button variant="outline" size="icon">🗑</Button>
</Tooltip>`;

  const positionedCode = `<Tooltip content="top-start" placement="top-start">...</Tooltip>
<Tooltip content="top" placement="top">...</Tooltip>
<Tooltip content="top-end" placement="top-end">...</Tooltip>

<Tooltip content="left-start" placement="left-start">...</Tooltip>
<Tooltip content="right-start" placement="right-start">...</Tooltip>

<Tooltip content="left" placement="left">...</Tooltip>
<Tooltip content="right" placement="right">...</Tooltip>

<Tooltip content="left-end" placement="left-end">...</Tooltip>
<Tooltip content="right-end" placement="right-end">...</Tooltip>

<Tooltip content="bottom-start" placement="bottom-start">...</Tooltip>
<Tooltip content="bottom" placement="bottom">...</Tooltip>
<Tooltip content="bottom-end" placement="bottom-end">...</Tooltip>`;

  const arrowCode = `<Tooltip content="Dark with arrow" variant="dark" showArrow>
  <Button variant="dark">Dark</Button>
</Tooltip>
<Tooltip content="Light with arrow" variant="light" showArrow>
  <Button variant="outline">Light</Button>
</Tooltip>
<Tooltip content="No arrow" variant="primary" showArrow={false}>
  <Button variant="primary">Primary</Button>
</Tooltip>`;

  const distanceCode = `<Tooltip content="Default distance">
  <Button variant="outline">Default</Button>
</Tooltip>
<Tooltip content="Further away" tooltipClassName="mb-6">
  <Button variant="outline">mb-6</Button>
</Tooltip>
<Tooltip content="Closer" tooltipClassName="mb-0.5">
  <Button variant="outline">mb-0.5</Button>
</Tooltip>`;

  const triggersCode = `<Tooltip content="Shown on hover" trigger="hover">
  <Button variant="outline">Hover</Button>
</Tooltip>
<Tooltip content="Shown on focus (tab to me)" trigger="focus">
  <Button variant="outline">Focus</Button>
</Tooltip>
<Tooltip content="Shown on click, closes on outside click" trigger="click">
  <Button variant="outline">Click</Button>
</Tooltip>`;

  const controlledCode = `const [open, setOpen] = useState(false);

<Button variant="outline" onClick={() => setOpen((o) => !o)}>
  {open ? "Hide" : "Show"} tooltip
</Button>
<Tooltip content="I'm a controlled tooltip" open={open} onClose={() => setOpen(false)}>
  <Button variant="secondary">Controlled target</Button>
</Tooltip>`;

  const variableWidthCode = `<Tooltip content="Short tip">
  <Button variant="outline">Default (300px max)</Button>
</Tooltip>

<Tooltip
  content="This tooltip has a much longer message that demonstrates a wider bubble via tooltipClassName."
  tooltipClassName="max-w-[500px]"
>
  <Button variant="outline">Wide (500px max)</Button>
</Tooltip>

<Tooltip content="This text never wraps, no matter how long it is." noWrap>
  <Button variant="outline">No wrap</Button>
</Tooltip>`;

  const interactiveCode = `<Tooltip
  content={<span>Select me: <a href="#" className="underline">a link</a></span>}
  disableInteractive={false}
>
  <Button variant="outline">Interactive (default)</Button>
</Tooltip>

<Tooltip content="Closes immediately once you leave the trigger" disableInteractive>
  <Button variant="outline">Non-interactive</Button>
</Tooltip>`;

  const disabledCode = `<Tooltip content="Action unavailable right now">
  <span tabIndex={0}>
    <Button variant="outline" disabled className="pointer-events-none">
      Disabled
    </Button>
  </span>
</Tooltip>`;

  const followCursorCode = `<Tooltip content="I follow the cursor" followCursor>
  <div className="w-64 h-24 rounded-md border border-dashed border-gray-300 flex items-center justify-center">
    Move inside this box
  </div>
</Tooltip>`;

  const delaysCode = `<Tooltip content="Appears instantly" enterDelay={0} leaveDelay={0}>
  <Button variant="outline">No delay</Button>
</Tooltip>
<Tooltip content="Appears after 700ms" enterDelay={700}>
  <Button variant="outline">Slow to show</Button>
</Tooltip>
<Tooltip content="Lingers for 500ms after leaving" leaveDelay={500}>
  <Button variant="outline">Slow to hide</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "The content displayed inside the tooltip",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      description: "The trigger element the tooltip is anchored to",
    },
    {
      prop: "variant",
      type: '"dark" | "light" | "primary"',
      default: '"dark"',
      description: "The visual style variant of the tooltip",
    },
    {
      prop: "placement",
      type: '"top" | "top-start" | "top-end" | "bottom" | "bottom-start" | "bottom-end" | "left" | "left-start" | "left-end" | "right" | "right-start" | "right-end"',
      default: '"top"',
      description: "Which side (and alignment) of the trigger the tooltip appears on",
    },
    {
      prop: "trigger",
      type: '"hover" | "focus" | "click"',
      default: '"hover"',
      description: "The interaction that opens the tooltip",
    },
    {
      prop: "open",
      type: "boolean",
      default: "undefined",
      description: "Puts the tooltip in controlled mode when provided",
    },
    {
      prop: "onOpen / onClose",
      type: "() => void",
      default: "-",
      description: "Callbacks fired when the tooltip requests to open/close",
    },
    {
      prop: "enterDelay",
      type: "number",
      default: "100",
      description: "Delay in milliseconds before the tooltip appears",
    },
    {
      prop: "leaveDelay",
      type: "number",
      default: "0",
      description: "Delay in milliseconds before the tooltip disappears",
    },
    {
      prop: "disableInteractive",
      type: "boolean",
      default: "false",
      description:
        "When true, the tooltip closes as soon as the cursor leaves the trigger instead of allowing the pointer to move onto the tooltip itself",
    },
    {
      prop: "followCursor",
      type: "boolean",
      default: "false",
      description: "Makes the tooltip track the cursor position instead of a fixed placement",
    },
    {
      prop: "showArrow",
      type: "boolean",
      default: "true",
      description: "Whether to render the small arrow pointing at the trigger",
    },
    {
      prop: "noWrap",
      type: "boolean",
      default: "false",
      description: "Prevents the tooltip text from wrapping onto multiple lines",
    },
    {
      prop: "tooltipClassName",
      type: "string",
      default: "-",
      description: "Extra classes applied to the tooltip bubble, e.g. to control max-width or spacing",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Prevents the tooltip from opening at all",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional custom class names for the trigger wrapper",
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
        <p className="text-lg text-gray-600">
          Tooltips display informative text when users hover over, focus on,
          or tap an element.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Basic tooltip</h2>
        <ComponentDemo code={basicCode}>
          <Tooltip content="Delete">
            <Button variant="outline" size="icon">
              🗑
            </Button>
          </Tooltip>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Positioned tooltips</h2>
        <p className="text-gray-600">
          The <code>placement</code> prop supports all 12 combinations of
          side and alignment.
        </p>
        <ComponentDemo code={positionedCode}>
          <div
            className="grid gap-3 justify-items-center items-center"
            style={{
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gridTemplateAreas: `
                "ts t te"
                "ls . rs"
                "l . r"
                "le . re"
                "bs b be"
              `,
            }}
          >
            {(
              [
                ["top-start", "ts"],
                ["top", "t"],
                ["top-end", "te"],
                ["left-start", "ls"],
                ["right-start", "rs"],
                ["left", "l"],
                ["right", "r"],
                ["left-end", "le"],
                ["right-end", "re"],
                ["bottom-start", "bs"],
                ["bottom", "b"],
                ["bottom-end", "be"],
              ] as const
            ).map(([placement, area]) => (
              <div key={placement} style={{ gridArea: area }}>
                <Tooltip content={placement} placement={placement}>
                  <Button variant="outline" size="sm">
                    {placement}
                  </Button>
                </Tooltip>
              </div>
            ))}
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Arrow tooltips</h2>
        <ComponentDemo code={arrowCode}>
          <div className="flex gap-10 flex-wrap">
            <Tooltip content="Dark with arrow" variant="dark" showArrow>
              <Button variant="dark">Dark</Button>
            </Tooltip>
            <Tooltip content="Light with arrow" variant="light" showArrow>
              <Button variant="outline">Light</Button>
            </Tooltip>
            <Tooltip content="No arrow" variant="primary" showArrow={false}>
              <Button variant="primary">Primary</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Distance from anchor</h2>
        <p className="text-gray-600">
          Pass spacing utilities through <code>tooltipClassName</code> to
          adjust how far the tooltip sits from its trigger.
        </p>
        <ComponentDemo code={distanceCode}>
          <div className="flex gap-10 flex-wrap">
            <Tooltip content="Default distance">
              <Button variant="outline">Default</Button>
            </Tooltip>
            <Tooltip content="Further away" tooltipClassName="mb-6">
              <Button variant="outline">mb-6</Button>
            </Tooltip>
            <Tooltip content="Closer" tooltipClassName="mb-0.5">
              <Button variant="outline">mb-0.5</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Triggers</h2>
        <p className="text-gray-600">
          Tooltips can be configured to open on <code>hover</code>,{" "}
          <code>focus</code>, or <code>click</code>.
        </p>
        <ComponentDemo code={triggersCode}>
          <div className="flex gap-10 flex-wrap">
            <Tooltip content="Shown on hover" trigger="hover">
              <Button variant="outline">Hover</Button>
            </Tooltip>
            <Tooltip content="Shown on focus (tab to me)" trigger="focus">
              <Button variant="outline">Focus</Button>
            </Tooltip>
            <Tooltip
              content="Shown on click, closes on outside click"
              trigger="click"
            >
              <Button variant="outline">Click</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Controlled tooltips</h2>
        <p className="text-gray-600">
          Pass <code>open</code> alongside <code>onClose</code> to drive the
          tooltip's visibility yourself.
        </p>
        <ComponentDemo code={controlledCode}>
          <div className="flex gap-6 items-center">
            <Button
              variant="outline"
              onClick={() => setControlledOpen((o) => !o)}
            >
              {controlledOpen ? "Hide" : "Show"} tooltip
            </Button>
            <Tooltip
              content="I'm a controlled tooltip"
              open={controlledOpen}
              onClose={() => setControlledOpen(false)}
            >
              <Button variant="secondary">Controlled target</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variable width</h2>
        <ComponentDemo code={variableWidthCode}>
          <div className="flex gap-10 flex-wrap">
            <Tooltip content="Short tip">
              <Button variant="outline">Default (300px max)</Button>
            </Tooltip>
            <Tooltip
              content="This tooltip has a much longer message that demonstrates a wider bubble via tooltipClassName."
              tooltipClassName="max-w-[500px]"
            >
              <Button variant="outline">Wide (500px max)</Button>
            </Tooltip>
            <Tooltip
              content="This text never wraps, no matter how long it is."
              noWrap
            >
              <Button variant="outline">No wrap</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Interactive</h2>
        <p className="text-gray-600">
          By default the pointer can move from the trigger onto the tooltip
          itself (e.g. to select its text or click a link) without it
          closing. Set <code>disableInteractive</code> to opt out.
        </p>
        <ComponentDemo code={interactiveCode}>
          <div className="flex gap-10 flex-wrap">
            <Tooltip
              content={
                <span>
                  Select me:{" "}
                  <a href="#" className="underline">
                    a link
                  </a>
                </span>
              }
            >
              <Button variant="outline">Interactive (default)</Button>
            </Tooltip>
            <Tooltip
              content="Closes immediately once you leave the trigger"
              disableInteractive
            >
              <Button variant="outline">Non-interactive</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Disabled elements</h2>
        <p className="text-gray-600">
          Disabled native buttons don't fire mouse events, so wrap them in a
          focusable <code>span</code> to keep the tooltip working.
        </p>
        <ComponentDemo code={disabledCode}>
          <Tooltip content="Action unavailable right now">
            <span tabIndex={0}>
              <Button variant="outline" disabled className="pointer-events-none">
                Disabled
              </Button>
            </span>
          </Tooltip>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Follow cursor</h2>
        <ComponentDemo code={followCursorCode}>
          <Tooltip content="I follow the cursor" followCursor>
            <div className="w-64 h-24 rounded-md border border-dashed border-gray-300 flex items-center justify-center text-gray-500">
              Move inside this box
            </div>
          </Tooltip>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Showing and hiding</h2>
        <p className="text-gray-600">
          Tune <code>enterDelay</code> and <code>leaveDelay</code> to control
          timing.
        </p>
        <ComponentDemo code={delaysCode}>
          <div className="flex gap-10 flex-wrap">
            <Tooltip content="Appears instantly" enterDelay={0} leaveDelay={0}>
              <Button variant="outline">No delay</Button>
            </Tooltip>
            <Tooltip content="Appears after 700ms" enterDelay={700}>
              <Button variant="outline">Slow to show</Button>
            </Tooltip>
            <Tooltip content="Lingers for 500ms after leaving" leaveDelay={500}>
              <Button variant="outline">Slow to hide</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Accessibility</h2>
        <p className="text-gray-600">
          The tooltip bubble carries <code>role="tooltip"</code> and the
          trigger is linked to it via <code>aria-describedby</code> whenever
          it's open. Triggers remain reachable by keyboard: focusing an
          element opens its tooltip just like hovering does.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TooltipPage;
