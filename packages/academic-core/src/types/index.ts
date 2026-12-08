export type SemesterStatus = 'completed' | 'pending' | 'draft';
export type ModuleResultStatus = 'final' | 'pending' | 'pass-fail';
export interface GradeBand { grade: string; gpv: number; minMarks: number; maxMarks: number; pass: boolean }
export interface AcademicModule {
  id: string; code: string; name: string; credits: number; grade: string | null; marks?: number | null;
  gpv?: number | null; gradePoints?: number | null; status: ModuleResultStatus; attempt: number;
  includeInGpa: boolean; includeInDegreeCredits: boolean; assessmentNotes?: string;
}
export interface Semester {
  id: string; academicYear: number; semesterNumber: number; label: string; period: string;
  status: SemesterStatus; approved: boolean; modules: AcademicModule[]; sourceTotals?: { credits: number; gradePoints: number; gpa: number };
}
export interface AcademicDataset {
  schemaVersion: string; profile: { name: string; institution: string; degree: string; specialisation: string; expectedGraduation: number; currentAcademicYear: number; currentSemester: number; totalDegreeCredits: number | null };
  disclaimer: string; gradingScale: GradeBand[]; semesters: Semester[];
}
export interface ModuleCalculation { gpv: number | null; gradePoints: number | null }
export interface SemesterCalculation { credits: number; gradePoints: number; gpa: number | null; completedModules: number }
