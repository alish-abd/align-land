# Northstar Starter

A reusable landing page starter built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Architecture

- `components/ui/*` contains shadcn primitives and app-level wrappers.
- Sections use the app-level wrappers instead of raw shadcn components.
- Design tokens live in `styles/tokens.css`.
- Landing sections live in `components/sections`.

## Reuse workflow

1. Update tokens in `styles/tokens.css`.
2. Adjust wrappers in `components/ui`.
3. Replace section copy and links.
4. Add or remove sections in `app/page.tsx`.
