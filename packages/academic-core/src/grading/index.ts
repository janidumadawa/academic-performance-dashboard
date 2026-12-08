import type { GradeBand } from '../types';
export const DEFAULT_GRADING_SCALE: GradeBand[] = [
 {grade:'A+',gpv:4,minMarks:90,maxMarks:100,pass:true},{grade:'A',gpv:4,minMarks:80,maxMarks:89,pass:true},
 {grade:'A-',gpv:3.7,minMarks:75,maxMarks:79,pass:true},{grade:'B+',gpv:3.3,minMarks:70,maxMarks:74,pass:true},
 {grade:'B',gpv:3,minMarks:65,maxMarks:69,pass:true},{grade:'B-',gpv:2.7,minMarks:60,maxMarks:64,pass:true},
 {grade:'C+',gpv:2.3,minMarks:55,maxMarks:59,pass:true},{grade:'C',gpv:2,minMarks:45,maxMarks:54,pass:true},
 {grade:'C-',gpv:1.7,minMarks:40,maxMarks:44,pass:false},{grade:'D+',gpv:1.3,minMarks:35,maxMarks:39,pass:false},
 {grade:'D',gpv:1,minMarks:30,maxMarks:34,pass:false},{grade:'E',gpv:0,minMarks:0,maxMarks:29,pass:false}
];
export function gradeFromMarks(marks:number, scale:GradeBand[]=DEFAULT_GRADING_SCALE):GradeBand|undefined {
 if (!Number.isFinite(marks) || marks<0 || marks>100) return undefined;
 return scale.find(g=>marks>=g.minMarks && marks<=g.maxMarks);
}
export function gradeBand(grade:string, scale:GradeBand[]=DEFAULT_GRADING_SCALE){return scale.find(g=>g.grade.toUpperCase()===grade.trim().toUpperCase());}
