# Burger Baazi — Next.js website

A four-page restaurant website concept for Burger Baazi, using a blue-and-white identity, a supplied brand logo, the uploaded video as a motion/layout reference, and a realistic burger hero image.

## Included

- Home, Menu, Ingredients and Our Story pages (Next.js App Router)
- Animated blue preloader and page push/reveal transitions
- Floating hero burger with a subtle 3D tilt and idle motion
- Lenis smooth scrolling and GSAP ScrollTrigger reveal/scale animations
- Sticky, stacking featured product cards that scale as the page scrolls
- Product cards with hover lift, image zoom and category filters
- Mobile navigation and responsive layouts
- Location/map illustration linked to Google Maps search for Burger Baazi
- User-provided logo and a still frame extracted from the uploaded video reference

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Create a production build:

```bash
npm run build
npm start
```

## Before publishing

1. Replace sample menu names, descriptions, prices and photos with Burger Baazi's confirmed menu and real food photography.
2. Replace the generic Google Maps search URL with the verified outlet's Google Maps place/share link and add the real address, phone number and opening hours.
3. Confirm whether the menu should include vegetarian/non-vegetarian labels, allergens and ordering links.
4. The supplied video is used as a visual reference still, not embedded as a background video.
5. Google Fonts and the sample food photos load from external URLs; an internet connection is required for those assets.

## Tech stack

Next.js 15, React 19, TypeScript, GSAP, ScrollTrigger, Lenis, Lucide icons and CSS animations. The floating burger is currently a high-resolution transparent image with perspective/tilt animation, rather than a fully interactive 3D mesh. A GLB model and React Three Fiber can be added later for true model-based interaction.
