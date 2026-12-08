# Local admin guide

1. Run `npm run dev:admin` from the repository root.
2. Open `http://localhost:4000`.
3. Select a semester from the left column.
4. Edit module codes, names, credits or final grades directly in the table. Use Pending for an unknown final result.
5. Add modules using the form below the module table. A final mark can be entered instead of a grade to map it through the configured scale.
6. Change semester status and approval separately. A semester is public only when it is Completed and Approved.
7. Configure current academic year/semester and the total degree credits under Settings. Leave total credits blank if unknown.
8. Review the validation audit before publishing.
9. Export a full JSON backup. For spreadsheet exchange, use the template headers in `templates/academic-import-template.csv`.
10. Import files from Import / export. Review the preview, choose merge or replace, and confirm. A downloadable backup is created before the import is applied.
11. To publish, replace the dashboard JSON with the exported JSON file. The admin does not write into the dashboard source automatically.

Draft state is stored in localStorage for this browser profile. Export backups regularly. Reset seed restores the original initial dataset and discards the current local draft after confirmation.
