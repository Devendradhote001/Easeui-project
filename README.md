# EaseUI (`dev-ease-ui`)

A modern, high-performance React UI component library crafted with GSAP animations, Tailwind CSS, and full TypeScript support.

## Features

- **21 Interactive Components**: Button, Card, Modal, Input Suite, Navbar, Carousel, Tooltip, Layout, Accordion, Badge, Tabs, Switch, Avatar, Progress, Skeleton, Alert, Dropdown, Toast, Sheet, Pagination, and Kbd.
- **GSAP Animation Engine**: Hardware-accelerated entrance transitions (`fadeIn`, `scaleIn`, `slideUp`, `bounceIn`) and hover micro-interactions (`jiggle`, `scale`, `bounce`, `float3D`, `shadowPulse`).
- **Orange-Peach Design System**: Vibrant primary orange gradients, warm amber-peach accents, and stone/slate neutrals.
- **Dual Theme Architecture**: Built-in Light and Dark mode with high contrast.
- **100% TypeScript Support**: Complete type definitions and autocomplete.
- **Fully Responsive**: Mobile drawer navigation, collapsible sidebar, and responsive primitives.

## Installation

```bash
npm install dev-ease-ui
```

```bash
yarn add dev-ease-ui
```

```bash
pnpm add dev-ease-ui
```

## Quick Start

Import the stylesheet in your main entry file (`main.tsx` or `App.tsx`):

```tsx
import "dev-ease-ui/style.css";
import { Button, Card, Badge, Toast, Kbd } from "dev-ease-ui";

export default function App() {
  return (
    <div className="p-8 space-y-4">
      <Badge variant="primary" dot pulse>
        Live Release
      </Badge>
      <Card
        title="Interactive Card"
        description="Crafted with GSAP motion and Tailwind CSS."
        hoverAnimation="float3D"
        footer={
          <Button variant="primary" size="sm">
            Get Started <Kbd size="xs">↵</Kbd>
          </Button>
        }
      />
    </div>
  );
}
```

## Theming & Dark Mode

Toggle dark mode by setting `data-theme="dark"` and the `.dark` class on the `<html>` element:

```html
<html data-theme="dark" class="dark">
  ...
</html>
```

## License

MIT © Devendra Dhote
