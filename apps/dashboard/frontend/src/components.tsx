'use client';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar, Legend } from 'recharts';
export function Metric({ label, value, sub }: { label: string; value: string; sub?: string }) { return <div className="card"><div className="eyebrow">{label}</div><div className="metric mt-3">{value}</div>{sub && <div className="muted text-xs mt-2">{sub}</div>}</div> }
export function TrendChart({ data }: { data: any[] }) { return <div className="chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 12, right: 10, left: -18, bottom: 4 }}><CartesianGrid stroke="#303030" strokeDasharray="3 3" /><XAxis dataKey="label" tick={{ fill: '#A1A1AA', fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis domain={[0, 4]} tick={{ fill: '#A1A1AA', fontSize: 10 }} axisLine={false} tickLine={false} />
<Tooltip
  formatter={(value) =>
    typeof value === 'number' ? value.toFixed(2) : value
  }
  contentStyle={{
    background: '#202020',
    border: '1px solid #393939',
    borderRadius: 8,
    color: '#fff',
  }}
/>

<Line type="monotone" dataKey="gpa" name="Semester GPA" stroke="#FF7A00" strokeWidth={2.5} dot={{ r: 4, fill: '#FF7A00' }} /></LineChart></ResponsiveContainer></div> }
export function CreditChart({ data }: { data: any[] }) { return <div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 4 }}><CartesianGrid stroke="#303030" strokeDasharray="3 3" /><XAxis dataKey="label" tick={{ fill: '#A1A1AA', fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: '#A1A1AA', fontSize: 10 }} axisLine={false} tickLine={false} />

<Tooltip
  contentStyle={{
    background: '#202020',
    border: '1px solid #393939',
    borderRadius: 8,
    color: '#fff',
  }}
/>
<Bar dataKey="credits" name="Eligible credits" fill="#FF7A00" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></div> }