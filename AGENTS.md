# Agent guidance

This is the Designed by Rhythm marketing site. Use Bun (`bun install`, `bun run dev`, `bun run build`). The app uses React, Vite, custom CSS, Framer Motion, and Phosphor icons. Keep the site accessible, responsive, and client-focused. Do not invent client work or claims. Update docs/DEVELOPMENT.md when making meaningful changes. Contact submissions are forwarded by the Bun server; keep webhook credentials server-side.

## Production deployments

The `production` Git tag identifies the production release. Creating or moving it may trigger a deployment when Dokploy is configured to watch that tag. Treat changing or force-pushing this tag as a deployment action: verify the target commit and obtain explicit authorization before moving it. Confirm Dokploy's trigger configuration rather than assuming the tag alone enables automatic deployment.
