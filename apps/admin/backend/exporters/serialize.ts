import type { AcademicDataset } from '@academic/academic-core';
export function serializeAcademicDataset(dataset: AcademicDataset): string { return JSON.stringify(dataset, null, 2); }
export function flattenAcademicDataset(dataset: AcademicDataset) {
  return dataset.semesters.flatMap(semester => semester.modules.map(module => ({
    'Semester ID': semester.id, 'Academic Year': semester.academicYear, 'Semester': semester.semesterNumber,
    'Period': semester.period, 'Status': semester.status, 'Module Code': module.code, 'Module Name': module.name,
    'Credits': module.credits, 'Grade': module.grade ?? '', 'Marks': module.marks ?? ''
  })));
}
