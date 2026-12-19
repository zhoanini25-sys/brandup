# BrandUp deployment recommendation

**Recommended first deployment:** GitHub repository for source control + Cloudflare Pages for the static demonstration frontend.  
**Do not deploy BrandUp as a SaaS on GitHub Pages.** GitHub's published Pages policy says the service is not intended or permitted as free hosting for an online business or commercial SaaS. Vercel Hobby is also described as intended for personal/non-commercial projects. See the official links below.

## Why Cloudflare Pages for this stage

BrandUp's current website is a static HTML/CSS/JavaScript application. Cloudflare supports static HTML deployments and GitHub-connected builds. Git pushes can trigger deployments and preview URLs are available for branches and pull requests. The documented Free Pages limits currently include 500 builds/month, one concurrent build, and 20,000 files; review current quotas before launch.

### Build settings

| Setting | Value |
|---|---|
| Git provider | GitHub |
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm run deploy:build` |
| Output directory | `dist` |
| Node version | `22` |

The repository includes `scripts/build-static.cjs`, `npm run build`, `npm run deploy:build`, and a GitHub Actions verification workflow. The build copies only the public application shell, authentication pages, CSS/JS, public brand assets, icons and integration marks into `dist`; docs, tests and scripts are not shipped to the web root.

### First deployment checklist

1. Create a private GitHub repository for the source unless you intentionally want the demo public. Do not commit real credentials, user data or provider tokens.
2. Push the project to the `main` branch.
3. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git** and authorize the repository.
4. Choose no framework preset, set build command to `npm run deploy:build`, output folder to `dist`, and set `NODE_VERSION=22`.
5. Deploy the first build and test the generated `pages.dev` URL: login, register, password reset demo, dashboard navigation, all themes, all languages, all locally bundled icons and brand exports.
6. Add a custom domain later, once DNS and ownership are ready.
7. Keep preview deployments for testing; merge only verified changes to `main`.

## What this does not host

Cloudflare Pages is the static frontend host. It does not, by itself, give this project a persistent FastAPI service, Postgres/PostGIS database, background workers, Playwright browser farm, changedetection workers, LangGraph/OpenWorker execution workers, WeasyPrint/PPTX rendering worker or durable queue. The frontend is already structured to call a future same-origin `/api/v1` service, but that service must be deployed separately (or intentionally implemented in Cloudflare Workers where the runtime fits).

For the planned workload, start backend development locally with Docker Compose and SQLite/Postgres, and keep expensive workers optional/off by default. Once real users and load requirements are understood, choose a small VPS or managed container/database setup. AWS is powerful but adds IAM, networking, database and cost-control complexity; it is not the easiest zero-budget first step. Do not assume a production-grade, always-on FastAPI + PostGIS + browser-worker stack can be run indefinitely for free.

## Important demo safety warning

The local graduation runner does authenticate against the FastAPI backend using a database-backed session and workspace membership. Its seeded owner account (`user` / `BrandUpDemo!2026`) is a fixed demonstration credential and must never be exposed on a public host. The standalone Cloudflare Pages static build does not deploy the FastAPI service, database, or persistent backend identity layer; a separate backend deployment and same-origin routing/API configuration are required. Registration, password reset delivery, email verification, MFA, durable workers, live social publishing and public operator recovery are not complete. Provider profiles and server-side encrypted credentials are implemented in the connected backend, but the current demo encryption key management is not a managed production KMS deployment. Do not enter real customer data or production credentials. Before public use, complete the production gates in `FINAL_HARDENING_SECURITY_ASSESSMENT_ITERATION_9.md`, replace the demo bootstrap account, and perform an independent security review.

## Official hosting references

- [GitHub Pages usage policy](https://github.com/github/docs/blob/main/content/site-policy/github-terms/github-terms-for-additional-products-and-features.md#pages)
- [Cloudflare Pages static HTML deployment](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
