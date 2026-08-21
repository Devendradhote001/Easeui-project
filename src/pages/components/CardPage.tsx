import { useState } from "react";
import { Card } from "@/components/Card/Card";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button } from "@/components/Button/Button";
import { Badge } from "@/components/Badge/Badge";
import { Sparkles, Star, Check, ShoppingBag } from "lucide-react";

const CardPage = () => {
  const [selectedVariant, setSelectedVariant] = useState<"light" | "peach" | "dark" | "outline">("peach");
  const [selectedAnimation, setSelectedAnimation] = useState<"float3D" | "jiggle" | "scale" | "shadowPulse" | "none">("float3D");
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const interactiveCustomizerCode = `import { Card } from "@/components/Card";
import { Button } from "@/components/Button";

<Card
  title="Interactive 3D Card"
  description="Card with smooth perspective tilt and responsive hover motion."
  variant="${selectedVariant}"
  size="md"
  hoverAnimation="${selectedAnimation}"
  footer={<Button variant="primary" size="sm">Explore</Button>}
/>`;

  const productCardCode = `import { useState } from "react";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { ShoppingBag, Check } from "lucide-react";

const [added, setAdded] = useState(false);

<Card
  variant="light"
  image="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  ratio="16:9"
  hoverAnimation="scale"
>
  <div className="flex items-center justify-between mb-2">
    <Badge variant="primary">New Release</Badge>
    <span className="font-bold text-lg text-orange-600">$189.00</span>
  </div>
  <h4 className="font-bold text-lg text-stone-900 dark:text-stone-50">Air Velocity Pro</h4>
  <p className="text-xs text-stone-600 dark:text-stone-400 mb-4">Ultra-cushioned running sneaker.</p>
  <Button
    variant={added ? "ok" : "primary"}
    size="sm"
    className="w-full"
    onClick={() => setAdded(true)}
  >
    {added ? <Check size={14} /> : <ShoppingBag size={14} />}
    <span>{added ? "Added to Cart" : "Add to Cart"}</span>
  </Button>
</Card>`;

  const pricingCardCode = `import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";

<Card variant="peach" size="md" hoverAnimation="float3D">
  <div className="flex items-center justify-between mb-3">
    <Badge variant="peach">Pro Tier</Badge>
  </div>
  <h3 className="text-2xl font-black text-stone-950 dark:text-stone-50 mb-1">Enterprise Cloud</h3>
  <span className="text-4xl font-black text-stone-950 dark:text-stone-50">$99/mo</span>
  <Button variant="primary" size="sm" className="w-full mt-4">Upgrade Workspace</Button>
</Card>`;

  const propsData = [
    {
      prop: "variant",
      type: '"light" | "peach" | "dark" | "outline"',
      default: '"light"',
      description: "Visual design theme of the card background and border styling",
    },
    {
      prop: "hoverAnimation",
      type: '"float3D" | "jiggle" | "scale" | "shadowPulse" | "wobbleFollow" | "none"',
      default: '"none"',
      description: "Hardware-accelerated GSAP hover motion interaction preset",
    },
    {
      prop: "title",
      type: "string",
      default: "-",
      description: "Header title text displayed at the top of the card",
    },
    {
      prop: "description",
      type: "string",
      default: "-",
      description: "Body copy text displayed below the title",
    },
    {
      prop: "image",
      type: "string",
      default: "-",
      description: "Cover image URL rendered at the top of the card",
    },
    {
      prop: "ratio",
      type: '"square" | "16:9" | "4:3"',
      default: '"16:9"',
      description: "Aspect ratio sizing for card cover image",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Internal padding and typography scale preset",
    },
    {
      prop: "footer",
      type: "React.ReactNode",
      default: "-",
      description: "Footer content rendered at the bottom with a subtle divider",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Card
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Content container supporting 3D perspective tilt, image covers, switchable theme variants, and developer archetypes.
        </p>
      </header>

      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 whitespace-nowrap">
            Interactive Switchable Sandbox
          </h2>

          <div className="flex flex-wrap items-center gap-2 md:ml-auto">
            <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-800 p-1 rounded-xl">
              {(["peach", "light", "dark", "outline"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setSelectedVariant(v)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer ${
                    selectedVariant === v
                      ? "bg-white dark:bg-stone-950 text-stone-900 dark:text-white shadow-xs"
                      : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-800 p-1 rounded-xl">
              {(["float3D", "scale", "jiggle", "shadowPulse"] as const).map((anim) => (
                <button
                  key={anim}
                  onClick={() => setSelectedAnimation(anim)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer ${
                    selectedAnimation === anim
                      ? "bg-orange-500 text-white shadow-xs"
                      : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                  }`}
                >
                  {anim}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ComponentDemo code={interactiveCustomizerCode}>
          <div className="w-full max-w-sm">
            <Card
              title="Modern Interactive Card"
              description="Move your cursor across this card to experience GSAP dynamic motion effects."
              image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
              variant={selectedVariant}
              size="md"
              hoverAnimation={selectedAnimation}
              footer={
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                    Hover: {selectedAnimation}
                  </span>
                  <Button variant="primary" size="sm">
                    Explore
                  </Button>
                </div>
              }
            />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Product Card Showcase
        </h2>
        <ComponentDemo code={productCardCode}>
          <div className="w-full max-w-sm">
            <Card variant="light" size="md" hoverAnimation="scale" className="shadow-sm">
              <div className="aspect-video mb-4 -mx-6 -mt-6 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
                  alt="Product"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="primary" size="sm">New Release</Badge>
                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                  <Star size={13} fill="currentColor" />
                  <span>4.9 (128)</span>
                </div>
              </div>
              <h3 className="font-bold text-lg text-stone-900 dark:text-stone-50 mb-1">
                Air Velocity Edition
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
                Ultra-lightweight mesh upper with responsive energy return foam sole.
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-stone-100 dark:border-stone-800">
                <span className="text-xl font-extrabold text-stone-900 dark:text-stone-50">$189.00</span>
                <Button
                  variant={addedToCart ? "ok" : "primary"}
                  size="sm"
                  onClick={handleAddToCart}
                  className="flex items-center gap-1.5"
                >
                  {addedToCart ? <Check size={14} /> : <ShoppingBag size={14} />}
                  <span>{addedToCart ? "Added to Cart" : "Add to Cart"}</span>
                </Button>
              </div>
            </Card>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Pricing Tier Card
        </h2>
        <ComponentDemo code={pricingCardCode}>
          <div className="w-full max-w-sm">
            <Card variant="peach" size="md" hoverAnimation="float3D" className="shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="peach" size="sm">Pro Tier</Badge>
                  <Sparkles size={18} className="text-orange-600" />
                </div>
                <h3 className="text-2xl font-black text-stone-950 dark:text-stone-50 mb-1">
                  Enterprise Cloud
                </h3>
                <p className="text-xs text-stone-700 dark:text-stone-300 mb-4">
                  Dedicated infrastructure for scaling high-traffic apps.
                </p>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-black text-stone-950 dark:text-stone-50">$99</span>
                  <span className="text-xs text-stone-600 dark:text-stone-400">/ month</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300 mb-6">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600" />
                    <span>Unlimited animated component views</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600" />
                    <span>Custom Tailwind & GSAP presets</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-emerald-600" />
                    <span>24/7 dedicated engineering support</span>
                  </li>
                </ul>
              </div>
              <Button variant="primary" size="sm" className="w-full">
                Upgrade Workspace
              </Button>
            </Card>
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

export default CardPage;
