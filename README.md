# Foliage — Plant Store Landing Page

A responsive, component-based plant store landing page built with Next.js (App Router) and Tailwind CSS.

## Tech stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/
    layout.js        # Root layout, fonts, metadata
    page.js           # Composes all sections
    globals.css        # Tailwind + global styles
  components/
    Navbar.jsx          # Logo, nav links, icons, mobile drawer
    HeroBanner.jsx       # Banner image, heading, CTAs
    PlantCard.jsx         # Reusable card (trending + top selling)
    TrendingPlants.jsx     # Horizontal scroll on mobile, grid on desktop
    TopSellingPlants.jsx    # Product grid with hover effects
    SectionTitle.jsx         # Reusable section heading
    TestimonialCard.jsx       # Review card
    CustomerReviews.jsx        # Testimonials grid
    O2Plants.jsx                # Featured CTA section
    Footer.jsx                   # Brand info, links, newsletter, socials
    Button.jsx                    # Reusable button (primary/secondary/ghost)
  data/
    content.js                     # Plant, testimonial, and nav data
```

## Notes

- This implementation is built directly from the provided Figma screenshots (desktop, home, and product page exports), matching layout, copy, and section order: hero ("Earth's Exhale") with floating product + testimonial cards, two large "Trendy Plants" feature cards, the 6-card "Top Selling Plants" grid, "Customer Review" cards, the "Our Best O2" interactive carousel, and the footer.
- Exact hex values, fonts, and image assets weren't available from the screenshots alone, so colors/spacing are a close visual match rather than pixel-traced from Figma inspect values. If you have edit access to the Figma file, pull the exact tokens (colors, font sizes, spacing) from the inspect panel and I can tighten anything that's off.
- Plant photography is sourced from Unsplash placeholders standing in for the original product photos — swap in the real images for final submission.
- The "Our Best O2" section and mobile nav drawer are functional (carousel navigation, dot indicators, hamburger menu) rather than static.

## Deployment

This project deploys cleanly to Vercel:

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo directly in the Vercel dashboard for automatic deployments on push.
