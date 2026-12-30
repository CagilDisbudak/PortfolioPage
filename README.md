# Çağıl Dişbudak, portfolio

The source of [cagildisbudak.github.io/PortfolioPage](https://cagildisbudak.github.io/PortfolioPage/), built with React, TypeScript and Vite.

| Page | What it is |
|---|---|
| `/` | Work, projects and skills, with a small demo of idempotent event processing |
| `/projects/finflow/`, `/projects/agentops/`, `/projects/nexus/` | How each main project works, the decisions behind it, results and limits |
| `/game/` | Portfolio Town, a playable pixel-art version of the portfolio |

## Where things are

- `src/content.ts`: work history, skills and smaller projects
- `src/cases.ts`: the three main projects
- `src/site.css`: all styles of the portfolio pages
- `src/game/`: the game, separate from the rest
- `scripts/prerender.mjs`: writes the finished HTML into the build, so pages are readable before JavaScript runs

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

Pushing to `main` deploys to GitHub Pages.
