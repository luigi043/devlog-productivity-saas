# DevLog - Developer Productivity SaaS

A demo dashboard for tracking coding sessions, project time, streaks, and weekly developer summaries.

## Demo Goal

Build a local-first web dashboard that feels like the front end of a developer productivity SaaS.

## First Version

The first working demo should include:

- Overview metrics.
- GitHub-style coding heatmap.
- Weekly coding goal progress.
- Project time breakdown.
- Recent session list.
- Mock AI weekly summary.

## Planned Stack

- Next.js
- TypeScript
- Tailwind CSS
- Mock local data first
- Fastify API later
- PostgreSQL + Prisma later
- VS Code extension later

## Project Rule

Build this slowly in small commits. Each commit should represent one clear step.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Current Demo Features

- Overview metrics for weekly coding time, streak, projects, and sessions.
- GitHub-style coding heatmap.
- Weekly goal progress bar.
- Project time breakdown.
- Recent session table.
- Mock AI weekly summary.

## Architecture

```text
app/
  layout.tsx              Root metadata and layout
  page.tsx                DevLog dashboard screen
lib/
  devlog-data.ts          Mock user, projects, sessions, heatmap, summary data
```

## Later Integrations

- Add Fastify API.
- Add PostgreSQL + Prisma schema.
- Add Redis caching for stats.
- Add VS Code extension session tracking.
- Add Stripe billing and public profile pages.
