# Build a Premium Restaurant Portfolio Website — React + Vite + TypeScript + MUI

I want you to build a complete, polished, responsive **fictional premium restaurant website** for my frontend/freelance portfolio.

The restaurant will currently be called:

**EMBER & OLIVE**

This is a fictional contemporary Mediterranean restaurant focused on:

- open-fire cooking
- seasonal produce
- wine
- elegant dining
- intimate evenings
- editorial restaurant branding

The website should feel like a high-end restaurant / creative agency website, **not like a generic Material UI template** and not like a food-delivery application.

The overall design should feel:

- editorial
- elegant
- luxurious but approachable
- minimal
- warm
- atmospheric
- typography-driven
- smooth
- modern
- immersive

---

# 1. Core Technical Requirements

Create the project using:

- Vite
- React
- TypeScript
- Material UI
- Emotion
- React Router
- Motion for React
- GSAP
- GSAP ScrollTrigger
- Lenis
- react-pageflip
- Lucide React if icons are needed

Use the **latest stable compatible versions available at the time this project is generated**.

Do not blindly use outdated syntax from old tutorials.

Check the current recommended APIs for:

- Vite
- React
- Material UI
- Motion
- GSAP
- Lenis
- React Router

before implementing integrations.

This is a **frontend-only Single Page Application**.

There is:

- NO backend
- NO database
- NO authentication
- NO API required
- NO CMS

Reservation functionality should be simulated locally.

---

# 2. Important Code Philosophy

The code must be:

- simple
- readable
- modular
- maintainable
- easy for another developer to understand
- easy for me to modify later

Avoid unnecessary abstraction.

Avoid creating a complex enterprise architecture for a portfolio website.

Avoid giant components.

Avoid a giant `App.tsx`.

Avoid putting all CSS into one file.

Avoid hardcoding restaurant content throughout JSX.

Use sensible reusable components when repetition actually exists.

Prefer clear code over clever code.

---

# 3. ALL Restaurant Content Must Be Data Driven

This is extremely important.

Restaurant information must NOT be scattered throughout React components.

Store editable restaurant content inside JSON files.

For example:

```text
src/
  data/
    restaurant.json
    menu.json
    gallery.json
    reviews.json
```

Components should read their text/content from these files.

For example, `restaurant.json` should contain data such as:

```json
{
  "name": "Ember & Olive",
  "tagline": "Mediterranean Kitchen",
  "hero": {
    "eyebrow": "MEDITERRANEAN KITCHEN",
    "titleLine1": "Gather around the fire.",
    "titleLine2": "Stay for the evening.",
    "description": "A modern Mediterranean kitchen built around seasonal produce, open flames and generous plates.",
    "primaryButton": "Open the Menu",
    "secondaryButton": "Reserve a Table"
  },
  "location": {
    "area": "West Chester",
    "city": "Pennsylvania",
    "address": "18 Olive Street, West Chester, Pennsylvania"
  }
}
```

Do not force this exact schema if a cleaner structure makes more sense, but follow the same philosophy.

I should be able to change:

- restaurant name
- hero text
- address
- phone
- opening hours
- menu items
- prices
- navigation labels
- testimonials
- social links
- section headings

without editing JSX.

---

# 4. Menu JSON

The menu must also be completely data driven.

Example:

```json
{
  "currency": "$",
  "sections": [
    {
      "id": "starters",
      "title": "Starters",
      "subtitle": "To begin",
      "items": [
        {
          "name": "Prawn Fritters",
          "description": "preserved lemon · chilli · herbs",
          "price": "6.99"
        },
        {
          "name": "Burrata",
          "description": "charred grapes · basil · olive oil",
          "price": "8.50"
        }
      ]
    }
  ]
}
```

Create sample categories such as:

- Starters
- From The Fire
- Mains
- Sides
- Desserts
- Cocktails
- Wine / Drinks

Keep the sample content believable and elegant.

Do not create dozens of items.

Around 4–6 items per category is enough.

---

# 5. Asset Architecture

Assets must be easy to replace later.

Create clearly separated directories.

For example:

```text
src/
  assets/
    branding/
      logo/
      marks/

    images/
      hero/
      food/
      interior/
      gallery/
      chef/

    svg/
      illustrations/
      decorative/

    icons/

    fonts/
```

Alternatively, use `public/assets` where technically appropriate, but keep the same clear separation.

Do NOT mix SVGs, photos, fonts and logos randomly in one directory.

---

# 6. Logo Placeholder

I do NOT currently have the final restaurant logo.

Therefore create a reusable:

```text
RestaurantLogo
```

component.

It must support a future SVG/image logo.

For now display an elegant typography-based placeholder:

**EMBER & OLIVE**

with perhaps a small temporary abstract mark.

Keep the implementation simple so later I can replace:

```text
logo.svg
```

without redesigning the navbar or footer.

Support:

- light version
- dark version
- compact logo mark if needed

Do NOT bake the words "Ember & Olive" directly into multiple layouts.

Use the logo component everywhere.

---

# 7. Images

Use image placeholders where actual photography will eventually go.

The site architecture should support:

- AVIF
- WebP
- JPEG if required

Photographs will eventually include:

- restaurant interior
- food
- chef
- tables
- wine
- open fire
- dining atmosphere

For decorative branding graphics prefer SVG.

Examples:

- olive branch
- flame
- lemon
- herbs
- wine bottle
- fish
- restaurant monogram

Do not build the design around dozens of food photos.

The visual identity should rely heavily on:

- typography
- whitespace
- layout
- SVG illustration
- subtle texture
- motion

Images should enhance the design rather than dominate every section.

---

# 8. Fonts

Create typography configuration in its own location.

Example:

```text
src/
  theme/
    typography.ts
```

and/or:

```text
src/styles/fonts.css
```

Support locally hosted fonts through:

```text
src/assets/fonts/
```

The website should use two type families:

## Display / editorial serif

Use a refined editorial serif similar to:

- Instrument Serif
- Cormorant Garamond
- Bodoni Moda

## Interface / body sans serif

Use something similar to:

- DM Sans
- Manrope
- Inter
- General Sans

Use whichever legally available fonts are simplest to install for the demo.

Do not use Roboto as the visual identity.

Typography should have a major role in the design.

Desktop hero headings can be very large.

Use responsive `clamp()` typography where appropriate.

---

# 9. Theme Architecture

Create centralized design tokens.

For example:

```text
src/
  theme/
    theme.ts
    palette.ts
    typography.ts
    components.ts
```

Use a warm palette approximately based on:

```text
Charcoal:
#171613

Warm Ivory:
#F4EFE6

Terracotta:
#A7472A

Muted Olive:
#687052

Sand:
#D8C8AF
```

These should be theme tokens, not hardcoded repeatedly throughout components.

Create semantic colors where appropriate.

The website should feel custom despite using Material UI.

---

# 10. How MUI Should Be Used

Use Material UI primarily for:

- responsive layout
- Grid
- Stack
- Box
- Container
- Typography
- Buttons
- Dialog
- Drawer
- form controls
- accessibility
- breakpoints
- theme
- design tokens

However:

**DO NOT make the website look like default Material UI.**

Avoid generic SaaS-style:

- elevated Cards
- default blue buttons
- huge border radius everywhere
- default MUI shadows
- Roboto
- generic dashboards

Aggressively customize the theme.

The site should look like a bespoke restaurant experience.

---

# 11. Main Routes

Use React Router.

Create at minimum:

```text
/
```

Home

```text
/menu
```

Interactive menu book

```text
/about
```

Restaurant story

Optionally:

```text
/reservations
```

if useful.

Navigation should work properly.

---

# 12. Home Page Sections

Create the homepage in this approximate order.

## A. Navigation

Desktop navigation:

```text
[ LOGO ]

Menu
Our Story
Gallery
Visit

                     [ Reserve a Table ]
```

Initially the navbar should sit transparently over the hero.

After scrolling:

- subtle warm background appears
- optional backdrop blur
- navbar becomes slightly more compact
- logo subtly scales down
- navigation remains readable

Interactions:

- animated link underline
- refined hover transitions
- Reserve button should feel premium
- optional extremely subtle magnetic hover effect

Mobile:

- hamburger icon
- fullscreen or large elegant navigation drawer
- animated entrance
- large navigation links
- clear close button

---

# 13. Hero Section

This is one of the most important sections.

Content:

```text
EMBER & OLIVE
MEDITERRANEAN KITCHEN

Gather around the fire.
Stay for the evening.

A modern Mediterranean kitchen built around
seasonal produce, open flames and generous plates.

[ OPEN THE MENU ]    [ RESERVE A TABLE ]

BANDRA WEST · MUMBAI
```

Use the final copy from JSON.

Design:

- approximately full viewport on desktop
- large editorial typography
- elegant whitespace
- optional hero background photograph
- subtle dark overlay if photograph is used
- restaurant logo visible clearly
- responsive mobile composition

Hero animation sequence:

1. logo / eyebrow appears
2. hero image reveals
3. first headline line rises
4. second headline line rises
5. description fades upward
6. buttons appear
7. location / scroll indicator appears last

Use GSAP for this choreographed entrance.

Do not overdo it.

---

# 14. Philosophy Section

Create a spacious editorial section.

Large statement:

```text
We cook with fire,
follow the seasons,
and leave room for
good conversation.
```

Small supporting content:

```text
OUR PHILOSOPHY

Ember & Olive celebrates uncomplicated
Mediterranean food built around exceptional
produce, open flames and generous tables.
```

Use scroll-based reveals.

Potentially add a decorative SVG olive branch.

If suitable, animate the SVG path drawing itself with scroll.

Keep this animation subtle.

---

# 15. Featured Dishes

Show approximately 3–4 signature dishes.

Avoid generic MUI cards.

Use alternating editorial layouts.

Example:

```text
01

CHARRED OCTOPUS

white bean · preserved lemon · parsley

$24
```

with a large image placeholder.

Next item should reverse the layout.

Use:

- subtle parallax
- clip-path reveal
- slow image scale
- animated numbering

Do not create aggressive movement.

---

# 16. Home Menu Preview

Create a textual menu preview.

Categories could include:

```text
SMALL PLATES
FROM THE FIRE
MAINS
DESSERT
DRINKS
```

Use an animated active indicator.

Sample design:

```text
BURRATA                                      16
charred grapes · basil · olive oil


SEA BASS CRUDO                               19
blood orange · chilli · fennel
```

Use Motion for:

- category switching
- active underline
- content transition

Provide:

```text
View Full Menu →
```

which navigates to `/menu`.

---

# 17. Full Width Visual Interlude

Create a dramatic visual break.

Large text such as:

```text
OPEN FIRE.
GOOD WINE.
NO RUSH.
```

Use:

- large background image placeholder
- gentle parallax
- very slight image scaling
- scroll-linked typography

Use GSAP ScrollTrigger.

---

# 18. Our Story

Create an editorial split layout.

Example content:

```text
OUR STORY

Born from long lunches
and open fires.

Chef Elena Rossi spent a decade cooking
along the Mediterranean coast before opening
Ember & Olive.

The menu changes with the seasons but the
idea hasn't: buy exceptional ingredients,
cook them simply, and serve them generously.
```

Include a chef image placeholder.

Add:

```text
Read Our Story →
```

to `/about`.

---

# 19. Ingredient Marquee

Add one subtle looping text marquee:

```text
LOCAL PRODUCE ✦ OPEN FIRE ✦ NATURAL WINE ✦
SEASONAL MENU ✦ HOUSE BREAD ✦ GOOD COMPANY ✦
```

Prefer CSS animation rather than GSAP for this simple effect.

Respect reduced-motion preferences.

---

# 20. Gallery

Create an asymmetric editorial gallery rather than a uniform card grid.

Use different image proportions.

Examples:

- interior
- pasta
- chef
- dining table
- wine
- open fire

Hover effect on pointer devices:

- scale approximately 1 → 1.03
- caption appears
- no excessive zoom

Make it completely usable on touch devices.

---

# 21. Reviews

Avoid testimonial cards.

Use large editorial quotes.

Example:

```text
“An effortlessly beautiful restaurant where the
food feels just as considered as the room.”

★★★★★

— The Evening Table
```

Store reviews in JSON.

Allow:

- buttons
- swipe
- drag

Use Motion if appropriate.

---

# 22. Reservation Section

Create a strong final CTA:

```text
DINNER IS BETTER
AROUND A TABLE.

Tuesday – Sunday
5:00 PM – 11:00 PM

[ RESERVE A TABLE ]
```

Clicking Reserve should open an elegant fullscreen or large reservation dialog.

---

# 23. Reservation Experience

No backend.

Simulate the flow entirely on the client.

Step 1:

```text
RESERVE YOUR TABLE

Guests
[ 2 ]

Date
[ select date ]

Time

[ 7:00 ] [ 7:30 ] [ 8:00 ]
[ 8:30 ] [ 9:00 ] [ 9:30 ]

Continue →
```

Step 2:

```text
Name
Email
Phone
Special requests
```

Step 3:

```text
YOUR TABLE IS RESERVED

Friday, 28 August
8:00 PM · 2 Guests

We look forward to having you.
```

Use sensible client-side validation.

Keep state local.

No server requests.

Use Motion for transitions between steps.

---

# 24. Visit Section

Include editable JSON fields for:

- restaurant address
- phone
- email
- opening hours
- social links

Example:

```text
VISIT US

18 Olive Street
West Chester
Pennsylvania

Tuesday–Thursday     5 PM — 11 PM
Friday–Saturday      5 PM — Midnight
Sunday               5 PM — 10:30 PM
```

Do not require an external map API.

A simple placeholder/stylized location area is enough.

---

# 25. Footer

Create an oversized editorial footer.

Include:

- large restaurant logo
- menu link
- reservations link
- Instagram
- contact
- privacy placeholder
- copyright
- location

Optional closing line:

```text
GOOD FOOD. SLOW EVENINGS.
```

Use large typography.

A subtle scroll movement is acceptable.

---

# 26. MOST IMPORTANT FEATURE — Interactive Menu Book

The `/menu` route should NOT display a normal menu list.

Create a realistic interactive restaurant **menu book**.

Use:

```text
react-pageflip
```

or the underlying StPageFlip package if necessary.

Isolate all page-flip library-specific code behind our own components.

For example:

```text
src/
  components/
    menu-book/
      MenuBook.tsx
      MenuPage.tsx
      MenuCover.tsx
      MenuNavigation.tsx
      MenuItem.tsx
      MenuSection.tsx
```

The rest of the application should not directly depend on react-pageflip APIs.

This will make it easier to replace the page-flipping library later.

---

# 27. Menu Book Cover

Start with a physical-looking menu cover.

Example:

```text
              ◇

       EMBER & OLIVE

        DINNER MENU

        AUTUMN · 2026
```

Design:

- charcoal or deep olive cover
- warm cream typography
- subtle border
- restaurant mark placeholder
- premium book-like appearance

The user should open the cover.

---

# 28. Menu Book Interior

Interior pages should look like elegant printed restaurant menus.

Warm ivory paper.

Dark charcoal typography.

Example:

```text
                   STARTERS

                   ─── ◇ ───


PRAWN FRITTERS                              6.99
preserved lemon · chilli · herbs


BURRATA                                    8.50
charred grapes · basil · olive oil


SEA BASS CRUDO                             9.75
orange · fennel · chilli


ROASTED AUBERGINE                          7.50
tahini · mint · pomegranate



                     — 01 —
```

The menu should use actual HTML text.

DO NOT render menu pages as images.

Everything must remain:

- selectable
- accessible
- dynamic
- generated from JSON

---

# 29. Menu Book Desktop Behaviour

Desktop should display a two-page book spread when enough screen width is available.

Conceptually:

```text
            ┌────────────┬────────────┐
            │            │            │
            │ STARTERS   │ MAINS      │
            │            │            │
        ←   │            │            │   →
            │            │            │
            └────────────┴────────────┘
```

Allow:

- mouse page dragging
- clicking page corners
- Next button
- Previous button
- keyboard arrow keys where appropriate

Add subtle:

- book shadow
- page shadow
- center binding shadow
- page numbering
- tiny restaurant monogram

Keep it realistic but elegant.

---

# 30. Menu Book Mobile Behaviour

On phones DO NOT squeeze two pages together.

Use single-page portrait mode.

Conceptually:

```text
┌─────────────────────────┐
│                         │
│        STARTERS         │
│                         │
│ Prawn Fritters    $6.99 │
│ chilli · herbs          │
│                         │
│ Burrata           $8.50 │
│ grapes · basil          │
│                         │
│                    01   │
└─────────────────────────┘

          ←      →
```

Allow:

- swipe
- tap/click
- Previous
- Next

The user should never be forced to perform a difficult drag gesture.

---

# 31. Menu Quick Navigation

Page flipping is visually enjoyable but should not damage usability.

Above or below the book include navigation such as:

```text
STARTERS
FIRE
MAINS
SIDES
DESSERT
DRINKS
```

Clicking a category should programmatically flip/navigate directly to the appropriate menu section.

Keep track of active section/page.

Users should be able to:

- enjoy manually flipping pages
- skip directly to Desserts
- skip directly to Drinks
- return to Starters

---

# 32. Menu Book Styling

Create subtle physical book characteristics using CSS.

Possible elements:

- warm paper
- paper gradient
- subtle grain texture
- gentle center shadow
- realistic but restrained drop shadow
- fine border
- page numbering
- restaurant mark

Do not make it look like a cartoon book.

Aim for luxury restaurant menu design.

---

# 33. Animation Responsibility

Do NOT use every animation library everywhere.

Each library should have a clear responsibility.

## Motion

Use for:

- button interactions
- component entrances
- mobile navigation
- reservation dialog
- tabs
- layout changes
- gallery interaction
- small micro-interactions
- route/page transitions where appropriate

## GSAP

Use for:

- hero entrance timeline
- complex scroll choreography
- parallax
- text reveals
- image mask reveals
- SVG path drawing
- major ScrollTrigger sequences

## Lenis

Use only for:

- smooth document scrolling

Synchronize Lenis correctly with ScrollTrigger according to the current official integration recommendations.

## react-pageflip

Use only for:

- physical menu book page interaction

Do not reinvent page curl physics using GSAP.

---

# 34. Motion Language

Keep animations consistent.

The core animation vocabulary should primarily be:

## Text reveal

```text
opacity 0 → 1
translateY 30–50px → 0
```

## Image reveal

Use:

```text
clip-path
```

or an overflow reveal.

## Image parallax

Very subtle:

```text
translateY ±5–10%
```

## Hover

Very subtle:

```text
scale 1 → 1.02/1.03
```

or:

```text
translateY 0 → -2/-3px
```

Do NOT create 20 unrelated animation styles.

---

# 35. Reduced Motion

Respect:

```css
prefers-reduced-motion
```

If reduced motion is enabled:

- disable Lenis smoothing if appropriate
- disable large parallax animations
- avoid animated SVG drawing
- greatly simplify page/section transitions
- keep all content immediately accessible

The website must remain fully usable.

---

# 36. Responsive Design

Design mobile intentionally.

Do not simply shrink desktop layouts.

Support approximately:

- mobile
- tablet
- laptop
- desktop
- large desktop

Important mobile behaviour:

- one-page menu book
- mobile menu drawer
- readable hero typography
- comfortable touch targets
- gallery reflow
- reservation modal optimized for small screens
- no horizontal overflow

Use MUI breakpoints and responsive styling.

---

# 37. Accessibility

Include reasonable accessibility throughout.

Requirements:

- semantic headings
- meaningful alt text
- accessible buttons
- visible keyboard focus states
- keyboard-friendly dialogs
- sensible ARIA where necessary
- sufficient contrast
- reduced-motion support
- keyboard-compatible menu book controls

Do not sacrifice usability for animation.

---

# 38. Performance

Optimize for portfolio-quality frontend performance.

Requirements:

- lazy-load below-the-fold imagery
- use responsive image sizing where practical
- avoid massive uncompressed assets
- avoid unnecessary React re-renders
- clean up GSAP contexts/listeners
- clean up ScrollTriggers
- avoid leaking Lenis listeners
- lazy-load heavier routes/components if sensible
- keep animations primarily transform/opacity based

Do not preload the entire gallery unnecessarily.

---

# 39. Suggested Project Structure

Use a structure similar to this:

```text
src/
│
├── assets/
│   ├── branding/
│   │   ├── logo/
│   │   └── marks/
│   │
│   ├── images/
│   │   ├── hero/
│   │   ├── food/
│   │   ├── interior/
│   │   ├── gallery/
│   │   └── chef/
│   │
│   ├── svg/
│   │   ├── decorative/
│   │   └── illustrations/
│   │
│   └── fonts/
│
├── components/
│   │
│   ├── common/
│   │   ├── AnimatedText.tsx
│   │   ├── ImageReveal.tsx
│   │   ├── SectionLabel.tsx
│   │   ├── RestaurantLogo.tsx
│   │   └── MagneticButton.tsx
│   │
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx
│   │
│   ├── menu-book/
│   │   ├── MenuBook.tsx
│   │   ├── MenuCover.tsx
│   │   ├── MenuPage.tsx
│   │   ├── MenuItem.tsx
│   │   ├── MenuSection.tsx
│   │   └── MenuNavigation.tsx
│   │
│   ├── reservation/
│   │   ├── ReservationDialog.tsx
│   │   ├── ReservationDetails.tsx
│   │   └── ReservationConfirmation.tsx
│   │
│   └── sections/
│       ├── Hero.tsx
│       ├── Philosophy.tsx
│       ├── FeaturedDishes.tsx
│       ├── MenuPreview.tsx
│       ├── VisualInterlude.tsx
│       ├── Story.tsx
│       ├── IngredientMarquee.tsx
│       ├── Gallery.tsx
│       ├── Reviews.tsx
│       ├── ReservationCTA.tsx
│       └── Visit.tsx
│
├── data/
│   ├── restaurant.json
│   ├── menu.json
│   ├── gallery.json
│   └── reviews.json
│
├── hooks/
│   ├── useScrollDirection.ts
│   └── useReducedMotionPreference.ts
│
├── pages/
│   ├── HomePage.tsx
│   ├── MenuPage.tsx
│   ├── AboutPage.tsx
│   └── NotFoundPage.tsx
│
├── theme/
│   ├── theme.ts
│   ├── palette.ts
│   ├── typography.ts
│   └── components.ts
│
├── styles/
│   ├── fonts.css
│   └── global.css
│
├── types/
│   ├── restaurant.ts
│   └── menu.ts
│
├── utils/
│
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

This is guidance, not a strict requirement.

If a directory contains only unnecessary abstractions, simplify it.

---

# 40. Keep Components Small

For example:

`HomePage.tsx` should mostly compose sections:

```tsx
<>
  <Hero />
  <Philosophy />
  <FeaturedDishes />
  <MenuPreview />
  <VisualInterlude />
  <Story />
  <IngredientMarquee />
  <Gallery />
  <Reviews />
  <ReservationCTA />
  <Visit />
</>
```

Do not put hundreds of lines of markup inside `HomePage.tsx`.

---

# 41. TypeScript

Use TypeScript properly but keep it understandable.

Define interfaces/types for important JSON structures such as:

```text
Restaurant
Menu
MenuSection
MenuItem
Review
GalleryItem
```

Avoid unnecessary advanced generic types.

Avoid `any`.

---

# 42. Global Styling

Keep global CSS minimal.

Use it for:

- reset
- body
- font-face
- selection
- scrollbar if desired
- basic HTML behavior
- reusable CSS custom properties only if needed

Use the MUI theme for the majority of design-system styling.

Do not create a chaotic mixture of:

- inline style objects
- giant CSS files
- random hardcoded colors
- arbitrary pixel values

---

# 43. Page Transitions

When navigating between:

```text
Home → Menu → About
```

use a subtle transition.

For example:

- opacity
- very slight vertical movement
- optional cream overlay

Keep it fast.

Do not make users wait for cinematic transitions every time they click a navigation link.

---

# 44. Visual Texture

The design can include very subtle:

- paper grain
- film grain
- ivory textures
- thin borders
- muted shadows
- SVG decoration

Do NOT make textures visually noisy.

The typography should remain dominant.

---

# 45. Avoid These Design Mistakes

Do NOT:

- make every section a card
- use default MUI blue
- use Roboto as the brand font
- use excessive gradients
- use excessive glassmorphism
- use huge rounded corners everywhere
- animate every element
- use bouncing animations
- make buttons overly playful
- create fake ecommerce features
- add shopping carts
- add food quantity selectors
- make this resemble Uber Eats
- use dozens of stock photos
- make the menu page a card grid
- hardcode data inside components

This should feel like a **restaurant's official website**, not a restaurant ordering platform.

---

# 46. Development Priorities

Build this project in stages.

## Stage 1 — Foundation

Create:

- Vite React TypeScript project
- dependencies
- routing
- MUI theme
- font setup
- JSON data
- asset structure
- global styles
- basic layout

Make sure it compiles.

## Stage 2 — Static Responsive Website

Build all sections first with minimal animation.

Make sure:

- desktop works
- mobile works
- navigation works
- typography is beautiful
- JSON content works
- routes work

## Stage 3 — Menu Book

Implement `/menu`.

Create:

- cover
- pages
- page navigation
- responsive one/two page behavior
- click
- drag
- touch
- previous/next
- category navigation

## Stage 4 — Interaction

Implement:

- reservation flow
- menu tabs
- mobile navigation
- gallery interaction

## Stage 5 — Animation

Only now add:

- Motion
- GSAP
- ScrollTrigger
- Lenis

Do not use animation to compensate for weak layout.

## Stage 6 — Polish

Review:

- accessibility
- reduced motion
- responsive design
- animation cleanup
- performance
- mobile interaction
- spacing
- typography

---

# 47. Important Implementation Rule

Do not generate the entire application as one enormous response and assume it works.

Work systematically.

For each major stage:

1. inspect the existing project
2. create/update the necessary files
3. run TypeScript/build checks
4. fix errors
5. continue

Do not leave placeholder imports that fail compilation.

Do not invent package APIs.

If library API behavior is uncertain, consult the current documentation before coding.

---

# 48. README

Create a clean `README.md`.

Include:

- project description
- tech stack
- local installation
- development command
- production build
- folder structure summary
- how to edit restaurant content
- how to add/change the logo
- how to add fonts
- how to replace images
- how to modify menu items
- how animation libraries are divided by responsibility

Example commands:

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

# 49. Easy Content Editing Is a Major Goal

Someone unfamiliar with the code should be able to open:

```text
src/data/restaurant.json
```

and change:

```json
"name": "My Restaurant"
```

and immediately have the site display the new name.

Likewise they should be able to modify:

```text
menu.json
```

without touching React components.

And they should be able to replace:

```text
logo.svg
hero.avif
chef.webp
```

without restructuring the application.

This is intentional because I may later reuse this project as a restaurant website starter for freelance clients.

---

# 50. Final Quality Target

The finished project should feel like something a freelance developer could confidently show a restaurant owner.

It should demonstrate:

- React architecture
- TypeScript
- Vite
- Material UI customization
- responsive design
- custom theming
- typography
- component architecture
- JSON-driven content
- reusable branding assets
- Motion micro-interactions
- GSAP animation
- ScrollTrigger storytelling
- Lenis smooth scrolling
- interactive page-flipping menu
- form state
- accessibility
- responsive interactions
- performance awareness

The defining visual feature should be the **interactive physical menu book**.

The defining overall feeling should be:

> warm, editorial, atmospheric, elegant, quiet and deliberate.

Avoid making it visually busy.

---

# Start Now

First inspect or initialize the Vite React TypeScript project.

Then:

1. install only the necessary dependencies
2. establish the folder architecture
3. create the JSON data schema
4. configure fonts and MUI theme
5. configure routing
6. create the shared layout
7. implement the homepage statically
8. implement the menu book
9. implement reservation interaction
10. add animations last
11. test the production build

When making implementation choices, prioritize:

**simplicity → maintainability → responsive UX → visual quality → animation**

in that order.
