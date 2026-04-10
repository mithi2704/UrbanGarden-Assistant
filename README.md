# Urban Gardening Assistant

A small React + Vite app to help urban gardeners discover, track, and care for plants.

## Overview

This project is a frontend application built with React, Vite, Tailwind CSS and a collection of UI components. It provides a dashboard, plant catalog, plant details, recommendations, and user plant management.

## Tech stack

- Vite
- React
- Tailwind CSS
- Radix UI primitives and various UI libraries

## Quickstart

Prerequisites: Node.js (v16+ recommended) and a package manager (npm, pnpm, or yarn).

Install dependencies:

```
npm install
```

Run the dev server:

```
npm run dev
```

Build for production:

```
npm run build
```

Notes: package.json defines `dev` (starts Vite) and `build` (builds for production).

## Project structure (important files)

- `index.html` — app entry HTML
- `src/` — source files
  - `app/` — app components, pages, and UI primitives
    - `pages/` — `Dashboard`, `AddPlant`, `MyPlants`, `PlantDetails`, `Recommendations`, `Settings`
    - `components/` — UI components (cards, layouts, controls)
    - `data/` — sample data (e.g., `plants.ts`)
  - `styles/` — global styles and Tailwind config

## Features

- Browse and view plant details
- Add and manage your plants
- Personalized recommendations
- Responsive dashboard and UI components

## Contributing

Please open issues or PRs with suggested changes. Update this README with install notes, test steps, and license info as the project evolves.

## License

No license specified. Add a `LICENSE` file (MIT or other) if you want to make this project open source.
