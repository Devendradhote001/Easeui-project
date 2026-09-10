import { Navbar } from "@/components/navbar";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const NavbarPage = () => {
  const lightCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="light" size="default" />`;

  const darkCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="dark" size="default" animation="slideUp" />`;

  const primaryCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="primary" size="lg" animation="fadeIn" />`;

  const glassCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="glass" size="default" animation="scaleIn" />`;

  const propsData = [
    {
      prop: "variant",
      type: '"light" | "dark" | "primary" | "glass"',
      default: '"light"',
      description: "The visual style variant of the navbar",
    },
    {
      prop: "size",
      type: '"default" | "sm" | "lg" | "xl"',
      default: '"default"',
      description: "Controls the height of the navbar",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"fadeIn"',
      description: "Animation played when the navbar mounts",
    },
    {
      prop: "hoverAnimation",
      type: '"jiggle" | "scale" | "bounce" | "none"',
      default: '"none"',
      description: "Animation played while hovering the navbar",
    },
    {
      prop: "asChild",
      type: "boolean",
      default: "false",
      description: "Render as a different element using Radix Slot",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional custom class names for extended styling",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Navbar
        </p>
        <p className="text-lg text-gray-600">
          A responsive navigation bar with links, a logo, and a profile
          button.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <div className="flex flex-col gap-8">
          <ComponentDemo code={lightCode}>
            <Navbar variant="light" size="default" />
          </ComponentDemo>

          <ComponentDemo code={darkCode}>
            <Navbar variant="dark" size="default" animation="slideUp" />
          </ComponentDemo>

          <ComponentDemo code={primaryCode}>
            <Navbar variant="primary" size="lg" animation="fadeIn" />
          </ComponentDemo>

          <ComponentDemo code={glassCode}>
            <div className="w-full bg-slate-800 p-6 rounded-md">
              <Navbar variant="glass" size="default" animation="scaleIn" />
            </div>
          </ComponentDemo>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default NavbarPage;
