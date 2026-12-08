export interface FlatImportRow { [key: string]: unknown }
export interface NormalizedImportRow { semesterId: string; academicYear: number; semesterNumber: number; period: string; status: string; code: string; name: string; credits: number; grade: string | null; marks: number | null }
const value = (row: FlatImportRow, ...keys: string[]) => { for (const key of keys) if (row[key] !== undefined && row[key] !== '') return row[key]; return undefined; };
export function normalizeFlatRows(rows: FlatImportRow[]): NormalizedImportRow[] {
  return rows.map(row => ({
    semesterId: String(value(row, 'Semester ID', 'semesterId') ?? '').trim(),
    academicYear: Number(value(row, 'Academic Year', 'academicYear') ?? 1),
    semesterNumber: Number(value(row, 'Semester', 'semester') ?? 1),
    period: String(value(row, 'Period', 'period') ?? ''),
    status: String(value(row, 'Status', 'status') ?? 'pending'),
    code: String(value(row, 'Module Code', 'code') ?? '').trim(),
    name: String(value(row, 'Module Name', 'name') ?? '').trim(),
    credits: Number(value(row, 'Credits', 'credits') ?? 0),
    grade: String(value(row, 'Grade', 'grade') ?? '').trim() || null,
    marks: value(row, 'Marks', 'marks') === undefined ? null : Number(value(row, 'Marks', 'marks'))
  }));
}
