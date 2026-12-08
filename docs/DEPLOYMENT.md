# Deployment guide

## Vercel

Deploy only the public dashboard. The admin is a local application and must not be deployed.

Recommended monorepo setup:

- Repository: this project repository.
- Root directory: repository root, if the Vercel project supports the workspace configuration.
- Install command: `npm install`
- Build command: `npm run build:dashboard`
- Output: Next.js default output.

If configuring the Vercel project root as `apps/dashboard/frontend`, ensure the repository root remains the install/build context so npm workspaces and `packages/academic-core` are available. The public dashboard JSON is imported at build time from `apps/dashboard/backend/data/academic-records.json`.

The `vercel.json` file is a starting configuration. Review the Vercel monorepo root and build settings in the project dashboard before the first deployment.

## Local verification

```bash
npm install
npm run typecheck
npm test
npm run build:dashboard
```

Do not run or deploy the admin app on a public host. It has no authentication because it is designed to bind to localhost for the owner's own computer.
