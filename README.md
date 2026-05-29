# Mellow 🐟

**Track your mood. Find your flow.**

A playful SaaS landing page for **Mellow** — a (fictional) daily mood & focus
tracker that helps people understand their energy, mood, and focus patterns
_without turning self-care into another task_.

> This is a **portfolio / demo project**. Mellow is **not** a medical product,
> does not diagnose or treat anything, and ships with no backend — all numbers,
> charts, and insights shown are fabricated sample data.

## ✨ Highlights

- **Light, playful productivity aesthetic** — white canvas, charcoal ink, a
  neon-green accent, soft pastel cards, and chunky `2px / 4px` offset shadows.
- **Custom design system** built on Tailwind tokens (colors, offset shadows,
  float/swim/bob keyframes) plus a small kit of hand-drawn line-art doodles
  (fish, clouds, bubbles, squiggles) used as a subtle "flow" metaphor.
- **Twelve home sections** — header, hero, problem, solution, product preview,
  features, how it works, use cases, privacy/trust, FAQ, final CTA, footer.
- **A bento dashboard mockup** with a fake-UI mood picker, energy chart, focus
  timeline, habit tags, and a weekly insight card.
- **Fully responsive** — graceful stacking on tablet and mobile, no horizontal
  overflow, accessible focus styles, skip-link, and `prefers-reduced-motion`
  support.

## 🧱 Tech stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/) (Home, Privacy, Terms, 404)
- [Framer Motion](https://www.framer.com/motion/) for reveals & micro-interactions
- [Satoshi](https://www.fontshare.com/fonts/satoshi) (single typeface, via
  Fontshare) — weighted 400/500/700/900 with tightened tracking on headings

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## 🗂️ Structure

```
src/
├─ components/
│  ├─ decor/        # line-art SVG doodles (fish, clouds, bubbles…)
│  ├─ home/         # one component per landing section
│  ├─ layout/       # Header, Footer, Logo, Layout
│  ├─ legal/        # shared shell for the legal pages
│  └─ ui/           # Reveal, SectionHeading, icons
├─ pages/           # Home, PrivacyPolicy, Terms, NotFound
├─ lib/             # site config + nav data
├─ index.css        # Tailwind layers + design-system component classes
└─ main.tsx         # router + reduced-motion config
```

## ⚙️ Customizing

- Swap the `githubUrl` / `liveDemoUrl` placeholders in
  [`src/lib/site.ts`](src/lib/site.ts) for your own links.
- Design tokens (colors, shadows, animations) live in
  [`tailwind.config.js`](tailwind.config.js).

## 📄 License

Personal portfolio project — free to learn from. The "Mellow" name, fish motif,
and styling were created for this demo and are independent of any other brand.
