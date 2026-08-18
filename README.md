# Roof Cover Masters Website

One-page Roof Cover Masters website built with vinext and prepared for Cloudflare Workers. It includes the responsive website, custom brand assets, Johannesburg service-area messaging, WhatsApp integration, and automatic GitHub deployment.

## Important deployment files

- `worker/index.ts` — Cloudflare Worker entry point.
- `wrangler.jsonc` — Worker name and Cloudflare runtime configuration.
- `vite.config.ts` — creates the Cloudflare-compatible production build.
- `.github/workflows/deploy-cloudflare.yml` — deploys automatically after a push to `main`.
- `.node-version` — pins the Node.js version used by GitHub Actions.

## Deploy through GitHub Actions

1. Create a new empty GitHub repository.
2. Upload every file and folder from this package. Make sure the hidden `.github` folder is included.
3. In Cloudflare, create an API token using the **Edit Cloudflare Workers** template.
4. Copy your Cloudflare Account ID from the Cloudflare dashboard.
5. In GitHub, open **Settings → Secrets and variables → Actions**.
6. Add these repository secrets:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
7. Push or merge the files to the `main` branch.

The GitHub workflow will install, build, and deploy the website automatically. The Cloudflare Worker will be named `roof-cover-masters`.

## Connect GitHub directly from Cloudflare

When using Cloudflare Workers Builds with the GitHub repository, use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Node.js version: `22.13.0` or newer

No output directory is required because the Cloudflare Vite integration prepares the Worker deployment.

The Cloudflare build is fully independent of Codex Sites metadata and does not require the hidden `.openai` folder. It will work whether GitHub is populated through a normal push or through the browser uploader.

## Local development

```bash
npm ci
npm run dev
```

## Manual Cloudflare deployment

After running `npx wrangler login` locally:

```bash
npm run deploy
```
