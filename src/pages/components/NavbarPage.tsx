import { Navbar } from "@/components/navbar";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button } from "@/components/Button/Button";

const NavbarPage = () => {
  const lightNavbarCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="light" size="default" />`;

  const primaryNavbarCode = `import { Navbar } from "@/components/navbar";

<Navbar
  variant="primary"
  size="default"
  logo={<span className="text-xl font-black text-white">EaseUI</span>}
  links={[
    { label: "Products", href: "#" },
    { label: "Components", href: "#" },
    { label: "Docs", href: "#" },
  ]}
/>`;

  const glassNavbarCode = `import { Navbar } from "@/components/navbar";
import { Button } from "@/components/Button";

<Navbar variant="glass" size="default">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white shadow-xs">
      E
    </div>
    <span className="font-bold text-lg text-stone-900 dark:text-white">Custom Brand</span>
  </div>
  <div className="flex items-center gap-3">
    <Button variant="ghost" size="sm">Sign In</Button>
    <Button variant="primary" size="sm">Get Started</Button>
  </div>
</Navbar>`;

  const propsData = [
    {
      prop: "variant",
      type: '"light" | "dark" | "primary" | "glass"',
      default: '"light"',
      description: "Visual style theme and background styling of the navbar",
    },
    {
      prop: "size",
      type: '"sm" | "default" | "lg" | "xl"',
      default: '"default"',
      description: "Height dimension preset for the navbar",
    },
    {
      prop: "logo",
      type: "ReactNode",
      default: '"Logo"',
      description: "Brand logo element rendered on the left",
    },
    {
      prop: "links",
      type: "Array<{ label: string; href?: string; onClick?: () => void }>",
      default: "Default navigation links",
      description: "List of navigation link items",
    },
    {
      prop: "actions",
      type: "ReactNode",
      default: "Action button",
      description: "Custom action elements rendered on the right side",
    },
    {
      prop: "animation",
      type: '"fadeIn" | "scaleIn" | "slideUp" | "bounceIn" | "none"',
      default: '"fadeIn"',
      description: "GSAP entrance animation when mounting",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Navbar
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Responsive navigation headers supporting brand logos, navigation links, custom actions, and orange-peach themes.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Light Variant (Default)
        </h2>
        <ComponentDemo code={lightNavbarCode}>
          <div className="w-full">
            <Navbar variant="light" size="default" />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Orange-Peach Primary Variant
        </h2>
        <ComponentDemo code={primaryNavbarCode}>
          <div className="w-full">
            <Navbar
              variant="primary"
              size="default"
              logo={<span className="text-xl font-black text-white">EaseUI</span>}
              links={[
                { label: "Products", href: "#" },
                { label: "Components", href: "#" },
                { label: "Docs", href: "#" },
              ]}
            />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Glassmorphism Variant
        </h2>
        <ComponentDemo code={glassNavbarCode}>
          <div className="w-full p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-orange-100/60 via-amber-100/40 to-stone-100 dark:from-stone-950 dark:via-stone-900 dark:to-stone-950">
            <Navbar variant="glass" size="default">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white shadow-xs">
                  E
                </div>
                <span className="font-bold text-base sm:text-lg text-stone-900 dark:text-white">Custom Brand</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  animation="none"
                  hoverAnimation="none"
                >
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  animation="none"
                  hoverAnimation="none"
                >
                  Get Started
                </Button>
              </div>
            </Navbar>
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

export default NavbarPage;
