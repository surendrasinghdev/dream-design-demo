# Dream Design demo site

Next.js static export with Tailwind, deployed to GitHub Pages from `main`.

## Owner's design rules
- Form dropdowns: never leave the browser's default select arrow, which sticks to the right edge.
  Use `appearance-none`, draw our own chevron about 1rem in from the edge, and leave right padding so text never runs under it.
  See `components/QuoteForm.tsx`.
- Multi-page site. Every service has its own page. Reviews stay on the home page.
- Colors come from the business's current site: `#162415` dark green, `#32aa27` buttons.
- Phone layouts stay compact. Motion stays light and respects reduced motion.
- Banner photos must be sharp at full width; check the source at 100% before using one.

## Content rules
- Do not invent awards, reviews, licenses, warranties, prices or timelines.
- Slider photos named `sample-*` are not the owner's work and must stay labeled "sample".
