import records from '../../backend/data/academic-records.json';
import { calculateCumulative, calculateSemester, degreeCredits, eligibleSemesters, progression } from '@academic/academic-core';
export const data=records as any;
export const completed=eligibleSemesters(data);
export const cumulative=calculateCumulative(data);
export const progress=progression(data);
export const latest=completed[completed.length-1];
export const fmt=(n:number|null|undefined,d=2)=>n==null?'—':n.toFixed(d);
export const completedCredits=degreeCredits(data);
export function semesterCalc(s:any){return calculateSemester(s,data.gradingScale)}
export function gradeCounts(){const counts:Record<string,number>={};completed.flatMap((s:any)=>s.modules).forEach((m:any)=>{if(m.grade)counts[m.grade]=(counts[m.grade]||0)+1});return Object.entries(counts).map(([grade,count])=>({grade,count}));}
