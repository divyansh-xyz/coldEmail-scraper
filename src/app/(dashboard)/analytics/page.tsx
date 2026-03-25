import DashboardFooter from "@/components/DashboardFooter";
import { CustomDropdown } from "@/components/CustomDropdown";


export default function AnalyticsPage() {
  return (
    <div className="w-full bg-[#050505] text-[#A3A3A3]">
      

{/* TopAppBar */}
<header className="fixed top-0 right-0 w-[calc(100%-16rem)] z-40 flex justify-between items-center px-8 h-16 bg-[#0E0E0E]/80 backdrop-blur-xl">
<div className="flex items-center gap-8">
<span className="text-xl font-black text-white">Leadex Analytics</span>
<nav className="flex md:hidden w-full overflow-x-auto gap-6 absolute top-full left-0 px-8 py-3 bg-[#0E0E0E]/95 backdrop-blur-xl border-b border-white/5 z-30 scrollbar-hide">
<a className="font-['Inter'] uppercase tracking-widest text-[10px] font-bold text-[#A0A0A0] hover:text-white transition-opacity whitespace-nowrap" href="#performance">Performance</a>
<a className="font-['Inter'] uppercase tracking-widest text-[10px] font-bold text-[#F41A1A] border-b-2 border-[#F41A1A] pb-1 whitespace-nowrap" href="#pipeline">Pipeline</a>
<a className="font-['Inter'] uppercase tracking-widest text-[10px] font-bold text-[#A0A0A0] hover:text-white transition-opacity whitespace-nowrap" href="#deliverability">Deliverability</a>
</nav>
</div>
<div className="flex items-center gap-6">
<div className="relative">
<input className="bg-surface-container-low border-none rounded-lg px-4 py-2 text-[10px] tracking-widest uppercase font-bold text-on-surface-variant focus:ring-1 focus:ring-[#F41A1A]/30 w-64" placeholder="SEARCH_OPERATIONS..." type="text"/>
<span className="material-symbols-outlined absolute right-3 top-2 text-sm text-[#F41A1A]" data-icon="search">search</span>
</div>
<div className="flex gap-4 items-center">
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-white" data-icon="notifications">notifications</span>
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-white" data-icon="history">history</span>
</div>
</div>
<div className="absolute bottom-0 left-0 bg-gradient-to-r from-[#F41A1A]/20 to-transparent h-px w-full"></div>
</header>
{/* Main Canvas */}
<main className="ml-64 pt-24 px-8 pb-12 min-h-screen">
{/* Filter Controls */}
<div className="flex flex-wrap items-center justify-between mb-10 gap-4">
<div>
<h1 className="font-headline font-extrabold text-5xl tracking-[-0.05em] mb-2 uppercase text-[#A3A3A3]">Operational Health</h1>
<p className="text-on-surface-variant max-w-2xl font-medium">Real-time engagement telemetry for active campaign vectors.</p>
</div>
<div className="flex gap-3">
<CustomDropdown icon="calendar_today" options={["LAST_24_HOURS", "LAST_7_DAYS", "MISSION_PERIOD"]} />
<CustomDropdown icon="filter_list" options={["ALL_CAMPAIGNS", "STRIKE_ALPHA", "OMEGA_OUTREACH"]} />
<button className="bg-surface-container-highest p-2 rounded-lg hover:bg-surface-bright transition-colors">
<span className="material-symbols-outlined text-white" data-icon="download">download</span>
</button>
</div>
</div>
{/* Bento Grid Visualizations */}
<div id="performance" className="grid grid-cols-12 gap-6 mb-8 scroll-mt-24">
{/* Central Line Chart (Glass Card) */}
<div className="col-span-12 lg:col-span-8 glass border border-[#2A2A2A] rounded-xl p-8 relative overflow-hidden group">
<div className="flex justify-between items-start mb-12">
<div>
<h3 className="text-white font-bold text-xs uppercase tracking-widest mb-1">Engagement Vector Analysis</h3>
<p className="text-on-surface-variant text-[10px] tracking-tight">OPEN_RATE VS REPLY_RATE (T-SERIES)</p>
</div>
<div className="flex gap-6">
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-full bg-[#F41A1A]"></div>
<span className="text-[10px] font-bold text-white uppercase tracking-tighter">Open Rate (42%)</span>
</div>
<div className="flex items-center gap-2">
<div className="w-3 h-3 rounded-full bg-white"></div>
<span className="text-[10px] font-bold text-white uppercase tracking-tighter">Reply Rate (12%)</span>
</div>
</div>
</div>
{/* Simulated Chart */}
<div className="h-64 w-full relative">
{/* Grid Lines */}
<div className="absolute inset-0 flex flex-col justify-between opacity-10">
<div className="border-b border-white w-full"></div>
<div className="border-b border-white w-full"></div>
<div className="border-b border-white w-full"></div>
<div className="border-b border-white w-full"></div>
</div>
{/* Red Line SVG */}
<svg className="absolute inset-0 w-full h-full drop-shadow-[0_0_8px_rgba(244,26,26,0.3)]" preserveAspectRatio="none" viewBox="0 0 1000 200">
<path d="M0,150 Q100,120 200,140 T400,80 T600,110 T800,40 T1000,60" fill="none" stroke="#F41A1A" strokeWidth="3"></path>
<path d="M0,150 Q100,120 200,140 T400,80 T600,110 T800,40 T1000,60 V200 H0 Z" fill="url(#gradRed)" opacity="0.1"></path>
<defs>
<linearGradient id="gradRed" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" style={{"stopColor":"#F41A1A","stopOpacity":"1"}}></stop>
<stop offset="100%" style={{"stopColor":"#F41A1A","stopOpacity":"0"}}></stop>
</linearGradient>
</defs>
</svg>
{/* White Line SVG */}
<svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 200">
<path d="M0,180 Q150,170 300,185 T500,150 T750,165 T1000,130" fill="none" stroke="white" strokeDasharray="4 4" strokeWidth="2"></path>
</svg>
</div>
<div className="flex justify-between mt-4 text-[9px] font-black text-on-surface-variant tracking-widest uppercase">
<span>06:00</span>
<span>10:00</span>
<span>14:00</span>
<span>18:00</span>
<span>22:00</span>
<span>02:00</span>
</div>
</div>
{/* Dial Meters Sidebar */}
<div id="deliverability" className="col-span-12 lg:col-span-4 flex flex-col gap-6 scroll-mt-24">
{/* Bounce Rate Meter */}
<div className="glass border border-[#2A2A2A] rounded-xl p-6 flex flex-col justify-between h-1/2 group">
<div className="flex justify-between items-start">
<h3 className="text-white font-bold text-xs uppercase tracking-widest">Bounce Telemetry</h3>
<span className="material-symbols-outlined text-[#F41A1A] text-lg animate-pulse" data-icon="warning">warning</span>
</div>
<div className="flex items-end justify-between">
<div>
<span className="text-4xl font-black text-white">0.82<span className="text-lg font-medium opacity-50">%</span></span>
<p className="text-[10px] text-green-500 font-bold uppercase tracking-widest mt-1">Status: SECURE</p>
</div>
<div className="relative w-16 h-16">
<svg className="w-full h-full transform -rotate-90">
<circle className="text-surface-container-highest" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
<circle className="text-[#F41A1A]" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="175" strokeDashoffset="150" strokeWidth="4"></circle>
</svg>
<span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">LVL1</span>
</div>
</div>
</div>
{/* Click Through Meter */}
<div className="glass border border-[#2A2A2A] rounded-xl p-6 flex flex-col justify-between h-1/2 group">
<div className="flex justify-between items-start">
<h3 className="text-white font-bold text-xs uppercase tracking-widest">Link Engagement</h3>
<span className="material-symbols-outlined text-white text-lg" data-icon="ads_click">ads_click</span>
</div>
<div className="flex items-end justify-between">
<div>
<span className="text-4xl font-black text-white">4.12<span className="text-lg font-medium opacity-50">%</span></span>
<p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1">2,104 TOTAL_CLICKS</p>
</div>
<div className="flex gap-1 h-12 items-end">
<div className="w-2 h-[40%] bg-surface-container-highest"></div>
<div className="w-2 h-[60%] bg-surface-container-highest"></div>
<div className="w-2 h-[90%] bg-white"></div>
<div className="w-2 h-[75%] bg-surface-container-highest"></div>
</div>
</div>
</div>
</div>
</div>
{/* Performance Table */}
<div id="pipeline" className="glass border border-[#2A2A2A] rounded-xl overflow-hidden scroll-mt-24">
<div className="px-8 py-6 border-b border-[#2A2A2A] flex justify-between items-center bg-[#151515]">
<h3 className="text-white font-black text-xs uppercase tracking-widest">Strike Operation Breakdown</h3>
<div className="flex gap-4">
<span className="text-[10px] font-bold text-on-surface-variant uppercase bg-surface-container px-2 py-1 rounded">SORT: VOLUME_DESC</span>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left">
<thead className="bg-[#0E0E0E]">
<tr>
<th className="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Campaign Name</th>
<th className="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Sent</th>
<th className="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Opened</th>
<th className="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Replied</th>
<th className="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Conversion %</th>
<th className="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Status</th>
</tr>
</thead>
<tbody className="divide-y divide-[#2A2A2A]">
<tr className="hover:bg-[#201F1F] transition-colors group">
<td className="px-8 py-5">
<div className="flex flex-col">
<span className="text-sm font-bold text-white group-hover:text-[#F41A1A] transition-colors">STRIKE_ALPHA_Q4</span>
<span className="text-[9px] text-on-surface-variant uppercase font-mono">ID: 9942-AX</span>
</div>
</td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">12,402</td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">5,210 <span className="text-[10px] text-on-surface-variant ml-1">(42%)</span></td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">1,401 <span className="text-[10px] text-on-surface-variant ml-1">(11%)</span></td>
<td className="px-8 py-5">
<div className="flex items-center gap-2">
<div className="w-16 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div className="bg-[#F41A1A] h-full w-[65%]"></div>
</div>
<span className="text-xs font-black text-white">8.2%</span>
</div>
</td>
<td className="px-8 py-5">
<span className="px-2 py-1 rounded text-[9px] font-black bg-secondary-container/20 text-on-secondary-container border border-secondary-container uppercase">Active</span>
</td>
</tr>
<tr className="hover:bg-[#201F1F] transition-colors group">
<td className="px-8 py-5">
<div className="flex flex-col">
<span className="text-sm font-bold text-white group-hover:text-[#F41A1A] transition-colors">OMEGA_RETARGET_V2</span>
<span className="text-[9px] text-on-surface-variant uppercase font-mono">ID: 8821-BC</span>
</div>
</td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">8,100</td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">3,142 <span className="text-[10px] text-on-surface-variant ml-1">(38%)</span></td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">982 <span className="text-[10px] text-on-surface-variant ml-1">(12%)</span></td>
<td className="px-8 py-5">
<div className="flex items-center gap-2">
<div className="w-16 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div className="bg-[#F41A1A] h-full w-[45%]"></div>
</div>
<span className="text-xs font-black text-white">5.1%</span>
</div>
</td>
<td className="px-8 py-5">
<span className="px-2 py-1 rounded text-[9px] font-black bg-[#2A2A2A] text-on-surface-variant border border-outline-variant/30 uppercase">Paused</span>
</td>
</tr>
<tr className="hover:bg-[#201F1F] transition-colors group">
<td className="px-8 py-5">
<div className="flex flex-col">
<span className="text-sm font-bold text-white group-hover:text-[#F41A1A] transition-colors">PHOENIX_REACH_ENTERPRISE</span>
<span className="text-[9px] text-on-surface-variant uppercase font-mono">ID: 1045-KL</span>
</div>
</td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">24,510</td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">14,201 <span className="text-[10px] text-on-surface-variant ml-1">(57%)</span></td>
<td className="px-8 py-5 text-sm font-medium text-white tabular-nums">3,412 <span className="text-[10px] text-on-surface-variant ml-1">(14%)</span></td>
<td className="px-8 py-5">
<div className="flex items-center gap-2">
<div className="w-16 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div className="bg-[#F41A1A] h-full w-[90%]"></div>
</div>
<span className="text-xs font-black text-white">12.8%</span>
</div>
</td>
<td className="px-8 py-5">
<span className="px-2 py-1 rounded text-[9px] font-black bg-secondary-container/20 text-on-secondary-container border border-secondary-container uppercase">Active</span>
</td>
</tr>
</tbody>
</table>
</div>
<div className="px-8 py-4 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-black text-on-surface-variant uppercase tracking-widest">
<span>Showing 1-10 of 42 operations</span>
<div className="flex gap-2">
<button className="px-3 py-1 bg-surface-container rounded hover:text-white transition-colors">Previous</button>
<button className="px-3 py-1 bg-[#F41A1A] text-white rounded">Next</button>
</div>
</div>
</div>
<DashboardFooter />
</main>
{/* Floating Global Metrics Overlay (Tactical HUD) */}
<div className="fixed bottom-6 right-8 bg-[#0E0E0E]/80 backdrop-blur-2xl border border-[#F41A1A]/40 rounded-xl p-5 flex gap-8 items-center z-50 shadow-[0_8px_32px_rgba(244,26,26,0.15)] ring-1 ring-white/5">
<div className="flex flex-col">
<span className="text-[8px] font-black text-on-surface-variant tracking-[0.2em] uppercase">SYSTEM_LOAD</span>
<div className="flex items-center gap-2">
<div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
<span className="text-xs font-black text-white">OPTIMAL</span>
</div>
</div>
<div className="h-8 w-px bg-outline-variant/30"></div>
<div className="flex flex-col">
<span className="text-[8px] font-black text-on-surface-variant tracking-[0.2em] uppercase">MAIL_DELIVERY</span>
<span className="text-xs font-black text-white">99.98<span className="opacity-50">%</span></span>
</div>
<div className="h-8 w-px bg-outline-variant/30"></div>
<div className="flex flex-col">
<span className="text-[8px] font-black text-[#F41A1A] tracking-[0.2em] uppercase">THREAT_LEVEL</span>
<span className="text-xs font-black text-white">ALPHA_1</span>
</div>
</div>

    </div>
  );
}