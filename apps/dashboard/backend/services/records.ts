import records from '../data/academic-records.json';
import type { AcademicDataset } from '@academic/academic-core';
/** Build-time source for the public dashboard. Only approved completed semesters are rendered publicly. */
export function getPublishedAcademicRecords(): AcademicDataset {
  return records as AcademicDataset;
}
