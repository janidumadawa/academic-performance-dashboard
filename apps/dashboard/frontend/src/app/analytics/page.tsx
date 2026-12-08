import { Metric, TrendChart, CreditChart } from '../../components';
import {
  cumulative,
  progress,
  fmt,
  gradeCounts,
} from '../../lib';

export default function Analytics() {
  const gpas = progress.map((item: any) => item.gpa ?? 0);
  const average = gpas.reduce((total: number, value: number) => total + value, 0) / (gpas.length || 1);
  const highest = gpas.length ? Math.max(...gpas) : null;
  const lowest = gpas.length ? Math.min(...gpas) : null;
  const grades = gradeCounts();

  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow mb-2">Performance insights</div>
          <h1 className="section-title text-3xl">Academic analytics</h1>
          <p className="muted text-sm mt-2">
            Trends and summaries calculated from approved results.
          </p>
        </div>
      </div>

      <div className="grid-4">
        <Metric label="Average semester GPA" value={fmt(average)} />
        <Metric label="Highest semester GPA" value={fmt(highest)} />
        <Metric label="Lowest semester GPA" value={fmt(lowest)} />
        <Metric label="Cumulative CGPA" value={fmt(cumulative.cgpa)} />
      </div>

      <div className="grid-2 mt-5">
        <section className="card">
          <h2 className="font-semibold">GPA and CGPA progression</h2>
          <p className="muted text-xs mt-1 mb-4">
            Performance across completed semesters
          </p>
          <TrendChart data={progress} />
        </section>
        <section className="card">
          <h2 className="font-semibold">Eligible credits by semester</h2>
          <p className="muted text-xs mt-1 mb-4">
            Credit load for completed semesters
          </p>
          <CreditChart data={progress} />
        </section>
      </div>

      <section className="card mt-5">
        <h2 className="font-semibold mb-1">Grade distribution</h2>
        <p className="muted text-xs mb-4">
          Number of final module grades in each category
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {grades.map(({ grade, count }: { grade: string; count: number }) => (
            <div key={grade} className="bg-raised rounded-lg p-4">
              <div className="text-accent text-xl font-bold">{grade}</div>
              <div className="text-2xl font-bold mt-2">{count}</div>
              <div className="muted text-xs">Modules</div>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
