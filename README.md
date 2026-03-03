# tarot-lenormand

Interactive Tarot and Lenormand card reading app.

## What it does

- **Tarot 3-card spread** — past, present, and future reading with the Major and Minor Arcana
- **Lenormand 2-card spread** — combination reading with the 36 Lenormand cards

## Tech stack

- [SvelteKit 5](https://svelte.dev/docs/kit) with [Svelte 5](https://svelte.dev)
- TypeScript
- Vite

## Getting started

```sh
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command              | Description                        |
| -------------------- | ---------------------------------- |
| `npm run dev`        | Start development server           |
| `npm run build`      | Build for production               |
| `npm run preview`    | Preview production build           |
| `npm run check`      | Run svelte-check type diagnostics  |
| `npm run lint`       | Lint with ESLint                   |
| `npm run format`     | Format with Prettier               |

## Project structure

```
src/
├── lib/
│   ├── assets/       # Images and static assets
│   ├── components/   # Svelte components
│   ├── data/         # Card data (Tarot & Lenormand decks)
│   ├── state/        # App state management
│   ├── types/        # TypeScript type definitions
│   └── utils/        # Utility functions
├── routes/           # SvelteKit pages
├── app.css           # Global styles
└── app.html          # HTML template
```
