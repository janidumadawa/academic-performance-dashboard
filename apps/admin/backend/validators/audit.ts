import { validateDataset } from '@academic/academic-core';
import type { AcademicDataset } from '@academic/academic-core';
export function auditAcademicDataset(dataset: AcademicDataset) { return validateDataset(dataset); }
