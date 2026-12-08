# Verification record

Verification was performed in the project-generation environment on 7 December 2026.

## Checks that ran successfully

- Shared `academic-core` TypeScript source check: passed.
- TypeScript/TSX syntax transpilation across 30 source files: no syntax diagnostics.
- Direct runtime checks against the actual shared calculation package and supplied dataset: 10/10 assertions passed.
- All six semester GPAs matched the supplied source totals.
- Cumulative result matched 100 credits, 267.90 grade points and 2.679 CGPA.
- Pending Year 4 Semester 1 remained outside completed public totals.
- The missing module code from the source CSV was reported by validation rather than invented.
- ZIP integrity test: passed.

## Checks blocked by environment dependency access

The environment could not resolve `registry.npmjs.org` (`EAI_AGAIN`) during `npm install`. As a result, third-party dependencies could not be installed here.

Consequently:

- The Vitest suite is included but was not executed. `vitest` was unavailable.
- ESLint was not executed. `next` was unavailable.
- Production builds for the dashboard and admin were not executed. `next` was unavailable.
- The bundled `package-lock.json` contains the workspace manifest entries, but dependency resolution and integrity metadata could not be generated offline. Run `npm install` in an environment with npm registry access to resolve and complete the lockfile before using `npm ci` or deployment.

Do not treat the successful shared-core checks as a substitute for installing dependencies and running the full commands in the README.
