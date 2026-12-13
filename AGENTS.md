# AGENTS

Guidance for AI coding agents and contributors working in this repository.

## Project Snapshot

- Framework: Docusaurus 3.10
- Package manager in practice: npm (lockfile is present)
- Node requirement: >=20
- Core docs/blog content is under docs and blog

## Deployment (checked 13 Dec 2026)

- Host: Cloudflare Pages, project `osamata-com`, connected to GitHub `osama-ata/osamata-com`.
- **A push to `main` publishes to production** (https://osamata.com) automatically. There is no separate approval or CI gate.
- Pushes to other branches create Cloudflare preview deployments.
- Pages runs `npm run build` and serves `build/`. Node version comes from `.nvmrc` (22).
- Domains: `osamata.com` and `osamata-com.pages.dev`; `www.osamata.com` redirects to the apex.
- Build settings live in the Cloudflare dashboard, not in this repo (no Wrangler config or GitHub Actions workflow).
- Do not use `npm run deploy` (`docusaurus deploy`) or the GitHub Pages steps in `README.md`; they are Docusaurus boilerplate and not how this site ships.
- To verify a release, check the Cloudflare Pages check run on the commit, then the live page.

## Expected Workflow

1. `git pull --ff-only` first; the local checkout can lag behind `origin/main`.
2. Make focused, minimal edits.
3. Validate with a production build before handing off:
   - `npm run build`
4. If needed, preview output locally:
   - `npm run serve`
5. Commit or push only when the author asks, since pushing `main` deploys.

## What goes where

- osamata.com `/docs`: the author's practitioner guides, one task each.
- `ccm-bok` repo: the reference body of knowledge. Do not rebuild it here.
- ontology.awesome-aeco.org: terms and links between standards.

Guide rules: write in original words, cite standards by name and clause, never copy contract or book text, and keep `draft: true` in the front matter until the author has reviewed the guide. Draft pages show in `npm run start` and are left out of production builds.

## Content and MDX Conventions

- Prefer `.mdx` for files that contain MDX/JSX syntax.
- Use strict MDX-compatible patterns:
  - JSX comments, for example: `{/* truncate */}`
  - Bracketed admonition titles, for example: `:::info[Title]`
- Keep content portable and parser-friendly.

## AI-Friendly Output

- llms artifacts are generated during build and served from the build output:
  - `build/llms.txt`
  - `build/llms-full.txt`
- Do not commit generated build output.

## Guardrails

- Do not commit secrets or environment-specific credentials.
- Avoid broad refactors unless explicitly requested.
- Preserve existing writing style and information architecture.
- No AI attribution in commit messages, pull requests or files.
