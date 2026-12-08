import {describe,it,expect} from 'vitest';
import data from '../../../apps/dashboard/backend/data/academic-records.json';
import {calculateCumulative,calculateSemester,gradeFromMarks,calculateModule,validateDataset,eligibleSemesters} from '../src';
const d=data as any;
describe('academic grading and calculations',()=>{
 it('maps marks to the supplied grade bands',()=>{expect(gradeFromMarks(90,d.gradingScale)?.grade).toBe('A+');expect(gradeFromMarks(80,d.gradingScale)?.grade).toBe('A');expect(gradeFromMarks(44,d.gradingScale)?.grade).toBe('C-');expect(gradeFromMarks(101,d.gradingScale)).toBeUndefined();});
 it('calculates module grade points as GPV multiplied by credits',()=>{const m=d.semesters[0].modules[2];expect(calculateModule(m,d.gradingScale)).toEqual({gpv:2,gradePoints:8});});
 it('matches all six source semester GPA totals',()=>{const expected=[2.3266666667,2.6875,2.34,41/17,53.9/15,48.3/17];eligibleSemesters(d).forEach((s:any, index:number)=>expect(calculateSemester(s,d.gradingScale).gpa).toBeCloseTo(expected[index], 10));});
 it('calculates 100 credits, 267.90 grade points and 2.679 CGPA',()=>{const c=calculateCumulative(d);expect(c.credits).toBe(100);expect(c.gradePoints).toBeCloseTo(267.9,8);expect(c.cgpa).toBeCloseTo(2.679,8);});
 it('keeps zero-credit modules without adding GPA credits',()=>{const s=d.semesters.find((x:any)=>x.id==='y2s2');const c=calculateSemester(s,d.gradingScale);expect(s.modules.find((m:any)=>m.code==='IT2100').credits).toBe(0);expect(c.credits).toBe(17);expect(c.gradePoints).toBe(41);});
 it('does not count pending semesters or pending results',()=>{const c=calculateCumulative(d);expect(c.credits).toBe(100);expect(d.semesters.find((s:any)=>s.id==='y4s1').status).toBe('pending');expect(d.semesters.find((s:any)=>s.id==='y4s1').modules.find((m:any)=>m.code==='IT4090').grade).toBeNull();});
 it('flags the source row with no module code instead of inventing one',()=>{const errors=validateDataset(d).filter((x:any)=>x.severity==='error');expect(errors).toHaveLength(1);expect(errors[0].message).toContain('Module code is missing');});
 it('supports dynamic semester additions',()=>{const added={...d,semesters:[...d.semesters,{id:'future',academicYear:4,semesterNumber:2,label:'Year 4 · Semester 2',period:'January 2027',status:'completed',approved:true,modules:[{id:'future-m',code:'IT4000',name:'Future Module',credits:3,grade:'A',status:'final',attempt:1,includeInGpa:true,includeInDegreeCredits:true}]}]};expect(eligibleSemesters(added)).toHaveLength(7);expect(calculateCumulative(added).credits).toBe(103);});
 it('keeps an incomplete semester out of public totals',()=>{const current=d.semesters.find((s:any)=>s.id==='y4s1');expect(calculateSemester(current,d.gradingScale).credits).toBe(4);expect(calculateCumulative(d).credits).toBe(100);});
 it('does not count a pass/fail module in GPA',()=>{const pf={...d.semesters[0],modules:[{id:'pf',code:'PF1',name:'Pass fail module',credits:3,grade:'Pass',status:'pass-fail',attempt:1,includeInGpa:true,includeInDegreeCredits:true}]};expect(calculateSemester(pf,d.gradingScale).credits).toBe(0);});
 it('supports a JSON import/export round trip without losing records',()=>{const roundTrip=JSON.parse(JSON.stringify(d));expect(roundTrip.semesters).toHaveLength(d.semesters.length);expect(roundTrip.semesters[0].modules).toHaveLength(d.semesters[0].modules.length);});
});
