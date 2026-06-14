# DeFi - Bitcoin Decentralized Trading Platform

A modern, high-performance web application for decentralized finance trading, built with the Bitcoin DeFi design system aesthetic. Designed for precision, security, and speed.

## 🎨 Design System

This project implements the **Bitcoin DeFi Design System**—a sophisticated fusion of:

- **Precision Engineering**: Mathematical geometric rules, 1px borders, monospace typography
- **Luminescent Energy**: Bitcoin orange glows, golden highlights, colored shadows
- **Layered Depth**: Glass morphism, backdrop blur, transparent stacking
- **Textured Void**: Grid patterns, radial gradients, subtle noise textures
- **Trust Through Design**: High contrast, clear hierarchy, technical accuracy

### Color Palette

- **Background**: `#030304` (True Void)
- **Surface**: `#0F1115` (Dark Matter)
- **Primary Accent**: `#F7931A` (Bitcoin Orange)
- **Secondary Accent**: `#FFD600` (Digital Gold)
- **Text**: `#FFFFFF` (Pure Light)
- **Muted**: `#94A3B8` (Stardust)

### Typography

- **Headings**: Space Grotesk (Geometric grotesque)
- **Body**: Inter (Screen-optimized)
- **Data/Mono**: JetBrains Mono (Technical precision)

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3 + Custom CSS
- **UI Components**: Custom components + CVA (Class Variance Authority)
- **Icons**: Lucide React
- **Package Manager**: npm/yarn/pnpm

## 📦 Project Structure

```
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   └── dashboard/          # Dashboard routes
│   ├── components/
│   │   ├── ui/                 # Base components (Button, Card, Input, Badge)
│   │   ├── layout/             # Layout components (Header, Footer, DashboardLayout)
│   │   └── sections/           # Page sections (Hero, Features, Pricing, etc.)
│   ├── styles/
│   │   └── globals.css         # Global styles, typography, utilities
│   └── app/
├── tailwind.config.ts          # Tailwind configuration with design tokens
├── tsconfig.json               # TypeScript configuration
├── next.config.js              # Next.js configuration
└── package.json                # Dependencies and scripts
```

## 🎯 Key Features

### Landing Page

- **Hero Section**: 3D animated orb with bouncing stat cards
- **Features Section**: 6 key features with icon watermarks and hover effects
- **How It Works Timeline**: Vertical blockchain-styled timeline with numbered nodes
- **Pricing Section**: Asymmetric tier display with highlighted "Popular" tier
- **Trust Section**: Key stats and social proof
- **Newsletter Signup**: Email collection with social links

### Dashboard

- **Responsive Sidebar**: Collapsible navigation with icon-only mode
- **Quick Stats**: Portfolio value, volume, profit, open orders
- **Performance Chart**: Placeholder for chart integration
- **Recent Trades**: Transaction history
- **Multiple Pages**: Trading, Portfolio, Analytics placeholders

### Design System Components

- **Button**: Primary, Outline, Ghost, Link variants with full customization
- **Card**: Default, Glass, Flat, Elevated variants with elevation effects
- **Input**: Bottom-border style with focus states
- **Badge**: Default, Gold, Outline, Ghost variants with optional pulse animation
- **Utilities**: Grid patterns, glass morphism, gradient text, glows

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## 📝 Available Scripts

```bash
# Development
npm run dev           # Start dev server (http://localhost:3000)
npm run build         # Build for production
npm start             # Start production server

# Quality
npm run lint          # Run ESLint
npm run type-check    # Check TypeScript types
```

## 🎨 Using the Design System

### Design Tokens

All design tokens are centralized in `tailwind.config.ts`:

```typescript
colors: {
  bitcoin: {
    orange: '#F7931A',
    burned: '#EA580C',
    gold: '#FFD600',
  }
}
```

### Custom Classes

Global styles in `src/styles/globals.css` provide utility classes:

```tsx
// Gradient text effect
<h1 className="gradient-text">Decentralized Finance</h1>

// Glass morphism
<div className="glass-morphism">Content</div>

// Grid pattern background
<div className="bg-grid-pattern">Content</div>

// Glowing text
<span className="text-glow-orange">Glowing text</span>
```

### Component Usage

```tsx
import { Button, Card, CardTitle, Input, Badge } from '@/components/ui'

// Button variants
<Button variant="primary" size="lg">Launch App</Button>
<Button variant="outline" size="md">Learn More</Button>
<Button variant="ghost">Skip</Button>

// Card with title
<Card variant="default">
  <CardTitle>Title</CardTitle>
  <p>Content</p>
</Card>

// Glass card
<Card variant="glass" className="p-4">
  Floating content
</Card>

// Badge with pulse
<Badge variant="default" pulse>Live</Badge>

// Input field
<Input placeholder="Enter text..." />
```

## 🎭 Customization

### Modifying Colors

Edit `tailwind.config.ts` to adjust the Bitcoin DeFi color palette:

```typescript
extend: {
  colors: {
    bitcoin: {
      orange: '#YOUR_COLOR',
      gold: '#YOUR_COLOR',
    },
  },
}
```

### Adjusting Typography

Fonts are imported in `src/styles/globals.css`. Modify font family settings:

```css
:root {
  --font-space-grotesk: "Space Grotesk", sans-serif;
  --font-inter: "Inter", sans-serif;
  --font-jetbrains-mono: "JetBrains Mono", monospace;
}
```

### Adding New Components

Create new component files in `src/components/ui/` using CVA for variant management:

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";

const myComponentVariants = cva("base-styles", {
  variants: {
    variant: {
      default: "default-styles",
      special: "special-styles",
    },
  },
});

export function MyComponent({ variant, ...props }: MyComponentProps) {
  return <div className={clsx(myComponentVariants({ variant }))} {...props} />;
}
```

## ♿ Accessibility

All components include:

- ✅ Semantic HTML (`<button>`, `<nav>`, `<header>`)
- ✅ ARIA labels and roles where needed
- ✅ Keyboard navigation support
- ✅ Focus states with visible rings
- ✅ High contrast ratios (WCAG AAA)
- ✅ Touch-friendly targets (min 44px)

## 📱 Responsive Design

The design system is **mobile-first**:

- Single column layouts by default
- Multi-column grids activate at `md` breakpoint (768px)
- Full desktop experience at `lg` (1024px)
- Bold aesthetic maintained across all screen sizes

## 🚨 Performance Considerations

- Tailwind CSS is tree-shaken for minimal bundle size
- Custom animations use GPU-accelerated transforms
- Icons from Lucide React are tree-shaken (only used icons bundled)
- Images are optimized with Next.js Image component
- Font files are optimized and cached

## 🔐 Security

- Content Security Policy ready
- No inline scripts
- XSS protection through React
- CORS-ready for API integration

## 📚 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Class Variance Authority](https://cva.style/)
- [Lucide Icons](https://lucide.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

This is a template for integrating the Bitcoin DeFi design system. Feel free to customize, extend, and build upon it.

## 📄 License

MIT License - feel free to use this template for your projects.

---

**Built with precision engineering and digital gold.**
