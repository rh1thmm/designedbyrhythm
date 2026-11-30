# Designed by Rhythm

A Vite and React website with a Bun server for contact inquiries.

## Development

Install dependencies with `bun install`. Copy `.env.example` to `.env` and configure the test webhook and secret. Run `bun run dev` to start Vite and the API; open the URL printed by Vite. Keep `.env` private.

## Production

Run `bun run build` and `bun run start`, or build the included Dockerfile. Configure `PUBLIC_ORIGIN`, `CONTACT_WEBHOOK_URL`, and `CONTACT_SECRET` as server environment variables. Route HTTPS traffic to the configured `PORT` (3000 by default).

The server forwards validated inquiries to n8n using `X-Contact-Secret` and expects JSON with `status: "success"` after the lead is saved. A browser cooldown reduces accidental repeat submissions; it does not prevent abuse. Configure per-client limiting at the trusted proxy as well as the existing application limit. See [the development log](docs/DEVELOPMENT.md) for deployment details.

The `production` Git tag identifies the production release. Configure Dokploy to deploy from that tag if tag-based deployment is desired. Moving or pushing the tag can trigger a production deployment when the corresponding Dokploy trigger is configured; verify the target commit before updating it.
