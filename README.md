# pixelforge-icons

**50 free, clean line icons for SaaS dashboards and web apps** — React components,
raw SVGs and an SVG sprite in one consistent style:
**24px grid · 1.5px stroke · rounded caps & joins · `currentColor`**.

These are the 50 icons every dashboard reaches for first: navigation, actions,
billing, analytics and messaging. Free under the MIT license — use them in
commercial products, client work, anything.

> **Need more?** The full **Developer Icon Library** has **300 icons** across
> 12 categories, plus an **icon font (WOFF2 + TTF + CSS)** and **300 Vue 3
> components** — $19 on [itch.io](https://getpixelforge.itch.io/developer-icon-library)
> or [Payhip](https://payhip.com/b/b3ysD). Every icon in this free package is
> identical in the full library (same names, same components), so upgrading is
> a drop-in replacement with zero code changes.

## Install

```bash
npm install pixelforge-icons
```

## Usage

### React

```tsx
import { Home, ShoppingCart, TrendingUp } from "pixelforge-icons";

<Home />
<ShoppingCart width={20} height={20} className="text-blue-500" />
<TrendingUp strokeWidth={2} />
```

Every component accepts all standard SVG props (`width`, `height`,
`strokeWidth`, `className`, `style`, …). Icons inherit `currentColor`, so
recolor them with one CSS `color` rule. Tree-shaking friendly
(`sideEffects: false`) — you only bundle the icons you import.

### Raw SVG files

```ts
import homeSvg from "pixelforge-icons/svg/ui/home.svg";
```

SVGs are organized by category under `svg/` (ui, communication, commerce,
charts, security, files, misc).

### SVG sprite

```html
<svg width="24" height="24"><use href="pixelforge-icons/sprite.svg#icon-home" /></svg>
```

### Icon index

`pixelforge-icons/icons.json` is a machine-readable index (name, category,
React component name) — handy for building icon pickers and docs.

## The 50 icons

- **UI essentials (25):** home, menu, x-close, check, plus, search, settings,
  user, users, bell, heart, star, edit, trash, download, upload, share,
  filter, chevron-down, arrow-right, layout-dashboard, eye, grid, list,
  more-horizontal
- **Communication (6):** mail, send, message-circle, phone, video, at-sign
- **Commerce (9):** shopping-cart, shopping-bag, store, tag, credit-card,
  wallet, receipt, truck, gift
- **Charts (6):** bar-chart, line-chart, pie-chart, trending-up, activity, target
- **SaaS must-haves (4):** lock, shield-check, file-text, calendar

## 50 free — 250 more in the full pack

This package is the free starter slice of the
**Developer Icon Library — SaaS & Web UI Icons ($19)**:

- **300 icons** in 12 categories (adds files & folders, devices, dev/code,
  maps, media, and more)
- **Icon font** (WOFF2 + TTF + CSS with codepoints)
- **300 Vue 3 components**
- PNG exports at 24/48/96/256px

Get it on [itch.io](https://getpixelforge.itch.io/developer-icon-library) or
[Payhip](https://payhip.com/b/b3ysD). There's also a
[50-icon starter pack ($4.99)](https://getpixelforge.itch.io/50-essential-saas-icons)
if you only need these 50 with PNGs included.

## License

MIT — free for personal and commercial use. See [LICENSE](./LICENSE).
(The full 300-icon library is a separate commercial product.)

## Notes

- All icons are original vector artwork drawn as code — no AI-generated imagery.
- TypeScript types included; React 17+ peer dependency.
- Source TSX ships in `src/` (import via `pixelforge-icons/src` if you prefer
  compiling the components yourself).

© PixelForge
