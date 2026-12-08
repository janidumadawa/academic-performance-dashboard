# GPA calculation rules

## Grade points

For a module included in GPA calculations:

`Module grade points = configured GPV × module credits`

The configured grade scale is loaded from the dataset. The initial scale is the working reference supplied for this project, not an independently verified statement of current SLIIT policy.

## Semester GPA

`Semester GPA = sum of eligible module grade points ÷ sum of eligible module credits`

A module is eligible when it has a final grade, has a valid grade band and `includeInGpa` is true. Pending modules are skipped. A zero-credit module may be displayed but contributes zero credits and zero grade points.

## CGPA

`CGPA = cumulative eligible grade points ÷ cumulative eligible credits`

Only semesters with both `status: "completed"` and `approved: true` are included. Semester ordering follows the JSON array order. Calculations retain JavaScript number precision internally. Dashboard values are displayed to two decimal places. PDF detail tables and summaries use four decimal places for GPA/CGPA.

## Other rules

- Missing results are not zero.
- Pending semesters do not affect public GPA, CGPA or completed-credit totals.
- `includeInGpa` and `includeInDegreeCredits` are independent.
- `totalDegreeCredits: null` means degree progress percentage is unavailable and must be shown as “Not configured”.
- Repeat attempts are represented by separate records with an `attempt` field. The initial data uses Attempt 1. No repeat replacement policy is inferred.
- Pass/fail records can be represented with `status: "pass-fail"` and the inclusion flags configured explicitly. The initial academic data does not invent pass/fail records.

## Verified initial totals

The six completed semesters total 100 credits and 267.90 grade points. The calculated CGPA is 2.679, displayed as 2.68. The earlier Student Performance Profile values (99 credits and 265.20 grade points) are retained as a documented discrepancy and are not used to overwrite spreadsheet module data.
