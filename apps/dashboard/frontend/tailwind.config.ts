import type { Config } from 'tailwindcss';
export default { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#0D0D0D', panel:'#171717', raised:'#202020', accent:'#FF7A00', muted:'#A1A1AA', line:'#303030' }, fontFamily:{sans:['Inter','Arial','sans-serif'],heading:['Manrope','Arial','sans-serif']} } }, plugins: [] } satisfies Config;
