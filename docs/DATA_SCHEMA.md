# Academic data schema

The published source is `apps/dashboard/backend/data/academic-records.json`.

Top-level fields:

- `schemaVersion`: schema version string.
- `profile`: public profile and degree configuration. `totalDegreeCredits` is `null` until the requirement is known.
- `disclaimer`: required statement shown in the dashboard and reports.
- `gradingScale`: configurable grade-to-GPV and marks mapping.
- `semesters`: ordered semester records. Array order is the intended chronological display order. Do not sort by semester number alone because the supplied record sequence contains Year 3 Semester 2 before Year 3 Semester 1.

Semester fields:

- `id`: stable unique ID.
- `academicYear`, `semesterNumber`, `label`, `period`.
- `status`: `completed`, `pending` or `draft`.
- `approved`: only `completed` and approved semesters appear publicly.
- `modules`: module result records.
- `sourceTotals` (optional): source spreadsheet credits, grade points and GPA. The validation audit compares calculated semester totals with these preserved source values when present.

Module fields:

- `id`, `code`, `name`, `credits`.
- `grade`: final grade string or `null` for pending results.
- `marks`: optional final mark from 0 to 100.
- `gpv`, `gradePoints`: calculated/display convenience values. The shared calculation package resolves GPV from the configured scale and calculates points from GPV × credits.
- `status`: `final`, `pending` or `pass-fail`.
- `attempt`: attempt number, initially 1 for the supplied historical results.
- `includeInGpa`, `includeInDegreeCredits`: separate inclusion flags.

Example module:

```json
{
  "id": "it4000",
  "code": "IT4000",
  "name": "Example module",
  "credits": 3,
  "grade": "B+",
  "marks": null,
  "gpv": 3.3,
  "gradePoints": 9.9,
  "status": "final",
  "attempt": 1,
  "includeInGpa": true,
  "includeInDegreeCredits": true
}
```

Keep IDs stable for existing records. A pending module must use `grade: null` and `status: "pending"`. Do not encode an unknown result as grade E or as zero points.
