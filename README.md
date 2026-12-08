# Academic Performance Dashboard

A data-driven public academic results website and a separate local-only administration application. The public dashboard reads an approved JSON dataset. The admin edits a local browser draft and exports a replacement JSON file for publishing.

## Applications

- **Public dashboard:** Next.js App Router at `http://localhost:3000`. Deploy this app only.
- **Local admin:** Next.js App Router at `http://localhost:4000`. Keep this app on your own computer. It has no hosted API, database, login route, or automatic publishing.
- **Shared core:** `packages/academic-core` contains grading, GPA/CGPA calculations and validation used by the apps.

## Technology

Next.js 15, React 19, TypeScript, Tailwind CSS, Recharts, Lucide React, jsPDF, jspdf-autotable, SheetJS (xlsx), Vitest, npm workspaces.

## Requirements and installation

Use Node.js 20.11+ (Node 22 LTS recommended) and npm 10+. The bundled lockfile has workspace metadata but dependency resolutions could not be fetched in the generation environment. Run `npm install` with registry access to resolve the full lockfile before using `npm ci` or deploying. See `docs/VERIFICATION.md`.

```bash
npm install
```

## Run locally

Open two terminals from the repository root:

```bash
npm run dev:dashboard
```

```bash
npm run dev:admin
```

The public dashboard runs on port 3000. The local admin runs on port 4000. They are independent applications.

## Public dashboard

The public data source is `apps/dashboard/backend/data/academic-records.json`. The dashboard imports this JSON at build time. Only semesters with `status: "completed"` and `approved: true` are public. Pending semesters and pending module results are excluded from public calculations and pages. Internal assessment marks are not included in the published dataset.

Pages: Overview, Semester Results, Analytics, Semester Comparison, Degree Progress and Reports. PDF reports are generated in the browser with a monochrome A4 layout.

## Local admin

Run `npm run dev:admin`, then visit `http://localhost:4000`. The admin starts with the seed dataset in `apps/admin/backend/config/seed.json`. Changes are kept as a browser-local draft in localStorage. Export JSON regularly as a backup.

The admin supports semester management, module add/edit/delete, grade entry, optional final marks, grading scale configuration, degree credit configuration, validation audit, JSON import/export, CSV/XLSX import/export and a public data preview via export. Spreadsheet imports should use the headings in `templates/academic-import-template.csv` or the formatted `templates/academic-import-template.xlsx`. JSON imports accept the complete dataset shape.

### Publishing changes

1. In admin, use **Import / export → Export complete JSON dataset**.
2. Back up the existing `apps/dashboard/backend/data/academic-records.json`.
3. Replace it with the exported `academic-records.json`.
4. Review the public dashboard locally.
5. Commit and deploy the public dashboard. Admin is not part of the public deployment.

There is intentionally no direct write from the browser admin to the dashboard source tree. The exported file is the explicit publish boundary.

## Academic JSON structure

See `docs/DATA_SCHEMA.md`. The dataset contains profile configuration, a grading scale, semester records and module records. Semester and module IDs should remain stable when editing existing records. All public metrics are calculated from eligible records at runtime.

## GPA rules

See `docs/GPA_CALCULATION.md`. Module grade points are `GPV × credits`. Semester GPA and CGPA use only records included in GPA calculations. Pending results are not zero. Zero-credit modules remain visible but add no credits or grade points. The grade bands in the dataset are the supplied working reference and are configurable in admin. They are not represented as independently verified current SLIIT regulations.

## Import/export

- JSON: full dataset import/export.
- CSV/XLSX: flat module rows using the template column names.
- Import previews records before application. Merge keeps existing module-code conflicts. Replace mode asks before replacing matching records. A downloadable JSON backup is created before applying an import.
- Exports: JSON, XLSX and CSV.

## Validation

The shared validation package checks missing module identifiers/names, negative credits, duplicate module codes within a semester, invalid grades, marks outside 0–100, pending results in completed semesters and empty eligible GPA totals. Warnings and errors are shown in the admin audit panel. Incomplete/pending results are not treated as zero.

## Testing and quality checks

```bash
npm test
npm run typecheck
npm run lint
npm run build:dashboard
npm run build:admin
```

## Vercel deployment

Deploy only `apps/dashboard/frontend` as the Vercel project root. Because it depends on the workspace package and JSON data, use the repository root as the install/build context where supported, and set the build command to `cd ../.. && npm install && npm run build:dashboard` if the Vercel project configuration requires a custom command. A root-level `vercel.json` is included as a starting point. Do not create a Vercel project for `apps/admin/frontend`. The admin application is intended for local use only.

## Initial data notes

The initial six completed semesters total 100 eligible credits and 267.90 grade points, giving CGPA 2.679 (2.68 displayed). The earlier university Student Performance Profile reported 99 credits and 265.20 grade points, while showing the same rounded 2.68 CGPA. This discrepancy is documented and intentionally not reconciled in the dataset. Year 4 Semester 1 is retained as pending/current. IT4030 has a final B result, while IT4090 is pending. The spreadsheet's partial 1.50 ratio is not treated as semester GPA.

The CSV also includes a zero-credit Employability Skills Development record in Year 2 Semester 2. The separate 1-credit Employability Skills Development result in Year 3 Semester 1 has no module code in the source, so its code is intentionally left blank and the admin validation panel flags it for correction. Both are kept as distinct records because their source semester context differs.
