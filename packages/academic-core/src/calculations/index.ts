import type { AcademicDataset, AcademicModule, Semester, SemesterCalculation } from '../types';
import { gradeBand, gradeFromMarks } from '../grading';
export function calculateModule(module:AcademicModule, scale:AcademicDataset['gradingScale']):{gpv:number|null;gradePoints:number|null} {
 if(module.status==='pending'||!module.grade||!module.includeInGpa) return {gpv:null,gradePoints:null};
 const band=gradeBand(module.grade,scale); if(!band) return {gpv:null,gradePoints:null};
 return {gpv:band.gpv,gradePoints:band.gpv*module.credits};
}
export function calculateSemester(semester:Semester, scale:AcademicDataset['gradingScale']):SemesterCalculation {
 let credits=0,gradePoints=0,completedModules=0;
 for(const m of semester.modules){ if(m.status==='pending'||!m.grade||!m.includeInGpa) continue; const c=calculateModule(m,scale); if(c.gpv===null) continue; credits+=m.credits; gradePoints+=c.gradePoints??0; completedModules++; }
 return {credits,gradePoints,gpa:credits>0?gradePoints/credits:null,completedModules};
}
export function eligibleSemesters(data:AcademicDataset){return data.semesters.filter(s=>s.status==='completed'&&s.approved);}
export function calculateCumulative(data:AcademicDataset){let credits=0,gradePoints=0;for(const s of eligibleSemesters(data)){const c=calculateSemester(s,data.gradingScale);credits+=c.credits;gradePoints+=c.gradePoints;}return {credits,gradePoints,cgpa:credits?gradePoints/credits:null};}
export function progression(data:AcademicDataset){let credits=0,points=0;return eligibleSemesters(data).map(s=>{const c=calculateSemester(s,data.gradingScale);credits+=c.credits;points+=c.gradePoints;return {id:s.id,label:s.label,gpa:c.gpa,credits:c.credits,gradePoints:c.gradePoints,cgpa:credits?points/credits:null};});}
export function gradeForModule(m:AcademicModule, data:AcademicDataset){return m.marks===undefined||m.marks===null?m.grade:gradeFromMarks(m.marks,data.gradingScale)?.grade??null;}
export function latestCompletedSemester(data:AcademicDataset){return eligibleSemesters(data).at(-1)??null;}
export function degreeCredits(data:AcademicDataset){return eligibleSemesters(data).flatMap(s=>s.modules).filter(m=>m.status!=='pending'&&m.includeInDegreeCredits&&m.grade!==null).reduce((n,m)=>n+m.credits,0);}
