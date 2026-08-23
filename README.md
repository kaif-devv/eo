# Ember & Olive

Foundation for a fictional premium Mediterranean restaurant portfolio website.

## Tech Stack

- Vite
- React
- TypeScript
- Material UI and Emotion
- React Router
- Motion for React
- GSAP and ScrollTrigger
- Lenis
- react-pageflip
- Lucide React

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Structure

- `src/assets` stores replaceable logos, marks, images, SVGs, icons, and fonts.
- `src/components` stores reusable UI and layout components.
- `src/data` stores editable restaurant, menu, gallery, and review content.
- `src/pages` stores route-level page placeholders.
- `src/theme` centralizes palette, typography, component overrides, and MUI theme creation.
- `src/styles` stores global CSS and local font registration.
- `src/types` stores shared content types.

## Editing Content

Restaurant copy lives in `src/data/restaurant.json`. Menu sections and items live in
`src/data/menu.json`. Gallery and review placeholders live in their matching JSON files.

## Replacing Assets

Logo files should go in `src/assets/branding/logo`. The current `RestaurantLogo`
component is typography-based and can later be updated to render an SVG or image.

Fonts should be placed in `src/assets/fonts` and registered in `src/styles/fonts.css`.
Future restaurant photography should be organized under `src/assets/images`.

## Animation Responsibilities

- Motion: route transitions, small UI transitions, and micro-interactions.
- GSAP and ScrollTrigger: choreographed hero and scroll sequences.
- Lenis: smooth document scrolling only.
- react-pageflip: menu book interaction only.

Animation packages are installed for later stages, but this foundation does not
implement animations yet.
