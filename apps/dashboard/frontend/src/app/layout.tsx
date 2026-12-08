import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LayoutDashboard, GraduationCap, ChartNoAxesCombined, GitCompareArrows, Goal, FileText } from 'lucide-react';
export const metadata: Metadata = { title: 'Academic Performance Dashboard | Janidu Madawa', description: 'Personal academic performance record and analytics.' };
const links = [['Overview', '/', LayoutDashboard],
['Semester Results', '/semesters', GraduationCap],
['Analytics', '/analytics', ChartNoAxesCombined],
['Compare', '/compare', GitCompareArrows],
['Degree Progress', '/degree', Goal],
['Reports', '/reports', FileText]] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><div className="shell"><aside className="sidebar"><Link href="/" className="brand flex items-center gap-3 mb-10"><span className="w-8 h-8 rounded-lg bg-accent text-black grid place-items-center font-black">JM</span><span>Academic<span className="text-accent">.</span></span></Link><div className="side-caption eyebrow px-3 mb-2">Workspace</div><nav>{links.map(([label, href, Icon]) => <Link key={href} href={href} className="navlink"><Icon size={17} /><span>{label}</span></Link>)}</nav><div className="sidebar-bottom mt-auto"><div className="border-t border-line pt-5 px-3"><div className="w-9 h-9 rounded-full bg-raised border border-line grid place-items-center text-accent font-bold mb-3">JM</div><div className="profile-name text-sm font-semibold">Janidu Madawa</div><div className="profile-name text-xs muted mt-1">BSc (Hons) Information Technology</div></div></div></aside><main className="main">{children}<footer className="disclaimer">Self-maintained personal academic record. This is not an official SLIIT transcript.</footer></main></div></body></html> }
