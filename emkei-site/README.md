# EMKEI — Site

Production implementation of the **Emkei Site Prototype** (Claude Design handoff), built with
**SvelteKit + Svelte 5** and prerendered to static HTML via `@sveltejs/adapter-static`.

It recreates the seven screens from the prototype — Home, Services, About, Blog, Article, FAQ and
Contact — with real routing, a functional (client-side) contact form and newsletter signup, and an
accessible FAQ accordion.

## Stack

- SvelteKit 2 / Svelte 5 (runes)
- Static adapter — deploys as plain files to any static host
- Self-hosted fonts via `@fontsource/inter` and `@fontsource-variable/space-grotesk` — no CDN

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # → ./build (static, prerendered)
npm run preview  # serve the production build locally
npm run check    # type-check
```

## Structure

```
src/
  app.css                     design tokens (brand palette, type) + base styles
  lib/
    data.ts                   posts, services, FAQs, nav items
    components/
      SiteHeader.svelte       sticky nav with active-route highlighting
      SiteFooter.svelte       footer + newsletter signup
      Placeholder.svelte      polished CSS/SVG image placeholder
  routes/
    +layout.svelte            shell: header + footer + centered container
    +page.svelte              Home
    services/+page.svelte
    about/+page.svelte
    blog/+page.svelte         article list
    blog/[slug]/+page.svelte  article (prerendered per post)
    faq/+page.svelte
    contact/+page.svelte
```

## Design notes

- **Palette & type** carried over from the prototype: navy `#0c2038`/`#12335a`, blue
  `#2f6ba8`/`#93c1e6`, gold `#c98a2b`, paper `#faf9f5`; Space Grotesk (display) + Inter (body).
- **Imagery** uses branded CSS/SVG placeholders (molecular-node motif). Each block carries an
  `aria-label` and a visible caption; swap in real photography by replacing `Placeholder` usages
  with an `<img>` — one component, one place.
- **Forms** are functional with validation but have **no backend** — submit shows a success state.
  Wire the contact form and newsletter to an email service / API when ready.
