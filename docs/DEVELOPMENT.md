# Development log

## Initial build
- Created a single-page capability-led portfolio with conceptual demonstrations rather than fabricated client work.
- Generated original abstract hero artwork with the image generation tool.
- Added responsive styling, reduced-motion support, accessible service accordions, and direct email contact.
- Contact address is provisional: confirm it before publishing.
- WebGL shader remains to be implemented; the generated hero image provides a static visual.

## Content refinement
- Removed decorative symbols and incidental hero and footer copy; kept labels that identify conceptual demonstrations and functional controls.

## Footer and favicon
- Redesigned the contact section as a typographic editorial composition with generated glass artwork.
- Added generated favicon assets in public/; Vite copies them to the root of dist for static hosting, including Dokploy deployments serving dist.

## Copy refinement
- Removed introductory metadata and demonstration captions at the owner’s request.

- Removed numbering from the process labels.

## Navigation
- Added an accessible toggleable services menu with links to the relevant demonstrations and responsive layout.

- Made the navigation sticky, added desktop hover access and a mobile menu toggle; keyboard activation remains available.

- Moved the top anchor to the document root so top links scroll to the actual start of the page.

## Mobile layout
- Checked 320px and 375px viewports and mobile navigation in Chromium; added narrow-viewport typography and scrollable navigation for short screens.
- Made the mobile contact button span the menu width.
- Consolidated the mobile contact button styling and ignored generated build and dependency files.

- Replaced mobile navigation toggle text with accessible menu and close icons; retained keyboard focus indicators.
- Overlapped the mobile sticky header and menu panel to eliminate visible seams at fractional pixel scales.

## Contact page and server
- `/contact` contains an accessible paragraph-style inquiry form. The endpoint deliberately returns 503 until delivery is implemented; no leads are stored or forwarded.
- Develop the UI with `bun run dev`; use `bun run build` then `bun run start` to run the production Bun server (default port 3000; set `PORT` in Dokploy). Route traffic to that port and serve HTTPS at the proxy. Set `PUBLIC_ORIGIN` to the exact public HTTPS origin for same-origin POST checks behind a proxy.
- Rate limiting is in-memory per direct peer address. Behind a reverse proxy all visitors may share one limit; do not trust forwarded IP headers without configuring a trusted proxy boundary. Use proxy-level per-client rate limiting before production integration. Restarting or scaling resets or splits the limit.
- Future n8n integration must validate and protect the webhook server-side, authenticate requests, and handle delivery failures before enabling success responses. No webhook secret belongs in client code.

- Added a bounded desktop hover corridor for the services menu and marked required contact fields with asterisks.
- Moved required markers outside the form controls so they remain visible after entry.
- Restored the desktop dropdown alignment and retained a short invisible hover bridge above the panel.

- Switched the services dropdown to click activation and removed its hover handlers and hover corridor.

## Microinteractions
- Added restrained interaction transitions, arrow rollover, dropdown and accordion motion, and reduced-motion fallbacks.
- Limited accordion icon hover rotation to the closed state, keeping the minus horizontal.

## 404 page
- Added original generated artwork and a custom page for unknown page paths. The Bun production server returns HTTP 404 for page requests and keeps missing assets and API paths as errors.

- Section navigation now scrolls without URL fragments, including links from other pages.
- Styled the native scrollbar with the site palette while retaining native scrolling.

## Press feedback
- Added touch-first pressed and spring-like release states to actionable controls, with non-moving reduced-motion feedback.

## Page and scroll reveals
- Added spring-based, once-per-visit staggered reveals, with visible-by-default content and reduced-motion support.
- Moved scroll reveal activation toward the viewport center.
- Hide pending reveal items before rendering; restore visibility on focus, reduced motion, or initialization failure.

## Production deployment
- Dokploy: build the Dockerfile, route HTTPS to port 3000, and set PUBLIC_ORIGIN, CONTACT_WEBHOOK_URL, and CONTACT_SECRET as server environment variables. See .env.example; never commit secrets.
- POST /api/contact validates input and forwards the seven form fields to n8n using X-Contact-Secret. Success requires an HTTP success and JSON status success after the lead is saved. Failures retain the form; timeouts can mean delivery is uncertain.
- Configure per-client rate limiting at the trusted reverse proxy: the application limiter uses the direct peer address and is not sufficient behind a shared proxy. Never trust forwarded IP headers from untrusted clients.
- Verify a controlled inquiry through the real workflow and downstream deduplication and notifications before public launch.

- `bun run dev` starts Vite and the Bun API on port 3001; Vite proxies /api to Bun, which loads the local .env and keeps the webhook secret server-side. Configure PUBLIC_ORIGIN for production independently.

- Added persistent, dismissible success and error notifications for contact submissions.
- Added a reduced-motion-aware spring entrance for submission notifications.

## Repository readiness
- Added a one-minute browser cooldown after confirmed submissions. This is a convenience measure, not a security boundary; server-side rate limiting remains necessary.
- Updated agent guidance and added setup documentation.

## Production tag
- `production` identifies the production release. Moving or pushing it may trigger deployment if Dokploy is configured to watch it; verify the commit and obtain authorization before changing the tag.

## Mobile polish
- Give the footer artwork and invitation separate space on small screens to preserve readability.
- Use compositor-friendly Web Animations for staggered reveals, fading large artwork without moving it to reduce mobile rendering work. Focus and reduced-motion preferences still reveal content immediately.
