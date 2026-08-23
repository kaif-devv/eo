# Repository Instructions

Read `/docs/PROJECT_BRIEF.md` before major implementation work.

## Stack

- React
- TypeScript
- Vite
- Material UI
- React Router
- Motion
- GSAP + ScrollTrigger
- Lenis
- react-pageflip

Use current stable compatible versions.

## Architecture

- Keep code simple and readable.
- Avoid oversized components.
- Restaurant content must come from JSON files under `src/data`.
- Do not hardcode restaurant copy throughout JSX.
- Keep logo, SVG, image, and font assets in separate folders.
- Keep theming and typography centralized.
- Avoid unnecessary dependencies and abstractions.
- Avoid `any`.

## Animation responsibilities

- Motion: component transitions and micro-interactions.
- GSAP: complex timelines and scroll choreography.
- Lenis: smooth scrolling only.
- react-pageflip: menu-book interaction only.

Do not mix animation libraries unnecessarily.

## Design

The site should feel:
- premium
- editorial
- warm
- minimal
- typography-led
- atmospheric

Avoid:
- default Material UI appearance
- excessive cards
- excessive rounded corners
- default Roboto branding
- excessive gradients
- excessive animation

## Workflow

Before modifying code:
1. inspect relevant existing files
2. understand current architecture
3. make the smallest sensible change

After implementation:
1. run typecheck
2. run lint
3. run production build
4. fix all resulting errors

Do not leave broken imports, unfinished placeholders, or fake APIs.