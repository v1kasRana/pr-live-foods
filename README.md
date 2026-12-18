# PR Live Foods — React + Vite redesign

Premium organic redesign of the existing PR Live Foods website.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Included
- React + Vite single-page app with Home, Our Story, Menu and Contact routes.
- Our Story, Menu and Contact pages are code-split and loaded when first visited.
- Shared layout keeps the header and footer consistent across routes.
- GSAP + ScrollTrigger reveal animations and Lenis smooth scrolling on the Home page.
- CSS 3D flip cards (hover/focus on desktop; tap/focus support on touch devices).
- Responsive mobile navigation and layouts.
- Existing menu categories and item names transcribed from https://www.prlivefoods.com/menu-card.html.
- Existing contact details transcribed from https://www.prlivefoods.com/contact-us.html.

## Important content notes
- The source website does not publish menu prices. No prices have been invented.
- The contact form opens the visitor's default email app using `mailto:`. It does not send directly to a server. Connect a backend/API before production if server-side form submission is required.
- Opening hours are shown as listed by the source site (24×7); confirm with the business before relying on them.
- The source website lists two addresses. The contact page should be checked by the business to confirm which address is currently active.
- Food photos are illustrative remote Unsplash images, not verified photos of PR Live Foods dishes. Replace them with the restaurant's own product photography before launch.
- Phone numbers and email are shown from the current public website. Verify them before deployment.
- No prices, delivery partners, social profile URLs, certifications, or unverified quality claims have been added.

## Before production
1. Replace illustrative imagery with approved PR Live Foods photos.
2. Confirm the active address, opening hours, phone numbers and email.
3. Connect the contact form to a secure backend or email service if direct form submission is required.
4. Add the approved logo and favicon if supplied.
5. Test on target browsers and devices, then deploy the `dist` folder.
