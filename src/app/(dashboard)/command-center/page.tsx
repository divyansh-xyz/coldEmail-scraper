import DashboardFooter from "@/components/DashboardFooter";

export default function DashboardPage() {
  return (
    <div className="w-full bg-[#050505] text-[#A3A3A3]">
      

{/* TopNavBar */}
<header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 z-40 bg-[#131313]/60 backdrop-blur-xl flex justify-between items-center px-8">
          {/* Search Bar */}
          <div className="flex items-center justify-between bg-[#070707] px-4 py-2.5 rounded-lg border border-[#2A2A2A] focus-within:border-[#F41A1A]/60 focus-within:ring-1 focus-within:ring-[#F41A1A]/30 transition-all w-96 group shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]">
            <input className="bg-transparent border-none outline-none text-white text-xs font-bold tracking-widest uppercase w-full placeholder:text-[#5E3F3A] leading-none" placeholder="SEARCH_OPERATIONS..." type="text"/>
            <span className="material-symbols-outlined text-[#A3A3A3] text-lg ml-3 group-focus-within:text-[#F41A1A] group-focus-within:drop-shadow-[0_0_8px_rgba(244,26,26,0.6)] transition-colors flex items-center justify-center leading-none" style={{"fontVariationSettings":"'FILL' 0, 'wght' 600"}}>search</span>
          </div>
<div className="flex items-center gap-6">
<button className="text-[#A3A3A3] hover:text-white transition-colors">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button className="text-[#A3A3A3] hover:text-white transition-colors">
<span className="material-symbols-outlined" data-icon="help_outline">help_outline</span>
</button>
</div>
</header>
{/* Main Content */}
<main className="ml-64 pt-24 px-12 pb-12 min-h-screen">
{/* Header Section */}
<div className="mb-12">
<h1 className="font-headline font-extrabold text-5xl tracking-[-0.05em] mb-2 uppercase">Command Center</h1>
<p className="text-on-surface-variant max-w-2xl font-medium">Real-time intelligence and campaign execution monitoring. Kinetic data acquisition in progress.</p>
</div>
{/* Metrics Row */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
{/* Metric 1 */}
<div className="bg-surface-container-high kinetic-blur rounded-DEFAULT p-8 border border-outline-variant flex flex-col gap-4 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-all"></div>
<div className="flex justify-between items-start">
<span className="text-[11px] uppercase tracking-[0.2em] font-bold text-on-surface-variant">Total Scrapes</span>
<div className="flex items-center text-primary text-xs font-bold bg-primary/10 px-2 py-1 rounded-full">
<span className="material-symbols-outlined text-[14px] mr-1" data-icon="trending_up">trending_up</span>
                        14%
                    </div>
</div>
<div className="flex items-baseline gap-2">
<span className="text-4xl font-extrabold text-white tracking-tighter">12,482</span>
<span className="text-[10px] text-[#5E3F3A] font-bold uppercase tracking-widest">Leads</span>
</div>
</div>
{/* Metric 2 */}
<div className="bg-surface-container-high kinetic-blur rounded-DEFAULT p-8 border border-outline-variant flex flex-col gap-4 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-all"></div>
<div className="flex justify-between items-start">
<span className="text-[11px] uppercase tracking-[0.2em] font-bold text-on-surface-variant">Emails Drafted</span>
<div className="flex items-center text-primary text-xs font-bold bg-primary/10 px-2 py-1 rounded-full">
<span className="material-symbols-outlined text-[14px] mr-1" data-icon="trending_up">trending_up</span>
                        8.2%
                    </div>
</div>
<div className="flex items-baseline gap-2">
<span className="text-4xl font-extrabold text-white tracking-tighter">3,105</span>
<span className="text-[10px] text-[#5E3F3A] font-bold uppercase tracking-widest">Drafts</span>
</div>
</div>
{/* Metric 3 */}
<div className="bg-surface-container-high kinetic-blur rounded-DEFAULT p-8 border border-outline-variant flex flex-col gap-4 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-all"></div>
<div className="flex justify-between items-start">
<span className="text-[11px] uppercase tracking-[0.2em] font-bold text-on-surface-variant">Reply Rate</span>
<div className="flex items-center text-primary text-xs font-bold bg-primary/10 px-2 py-1 rounded-full">
<span className="material-symbols-outlined text-[14px] mr-1" data-icon="expand_less">expand_less</span>
                        2.4%
                    </div>
</div>
<div className="flex items-baseline gap-2">
<span className="text-4xl font-extrabold text-white tracking-tighter">18.2%</span>
<span className="text-[10px] text-[#5E3F3A] font-bold uppercase tracking-widest">Engagement</span>
</div>
</div>
</div>
{/* Visual Activity Feed */}
<div className="bg-surface-container-high kinetic-blur rounded-DEFAULT border border-outline-variant p-10">
<div className="flex justify-between items-center mb-10">
<h2 className="font-headline font-bold text-2xl tracking-tight flex items-center gap-3">
<span className="w-2 h-8 bg-primary rounded-full"></span>
                    KINETIC ACTIVITY FEED
                </h2>
<div className="flex gap-2">
<button className="px-4 py-2 rounded-full bg-surface-container-lowest text-[10px] font-bold uppercase tracking-widest text-[#A3A3A3] border border-outline-variant/30 hover:border-primary/50 transition-all">Live Feed</button>
<button className="px-4 py-2 rounded-full bg-surface-container-lowest text-[10px] font-bold uppercase tracking-widest text-[#A3A3A3] border border-outline-variant/30 hover:border-primary/50 transition-all">Export logs</button>
</div>
</div>
<div className="relative space-y-0">
{/* Vertical Timeline Line */}
<div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-primary via-outline-variant to-transparent opacity-30"></div>
{/* Activity Item 1 */}
<div className="relative pl-16 pb-12 last:pb-0 group">
<div className="absolute left-0 top-0 w-14 h-14 flex items-center justify-center">
<div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_rgba(244,26,26,0.8)] z-10"></div>
</div>
<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-surface-container-lowest/40 rounded-2xl border border-transparent group-hover:border-outline-variant/50 transition-all duration-500">
<div>
<div className="flex items-center gap-3 mb-1">
<span className="text-white font-bold tracking-tight">Scraped CEO of TechCorp</span>
<span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-tighter">Scraped</span>
</div>
<p className="text-on-surface-variant text-sm">Target acquisition successful. CRM profile generated for Marcus Aurelius.</p>
</div>
<div className="text-right">
<span className="text-[10px] text-primary font-bold tracking-[0.1em] uppercase">14:22:05 PST</span>
</div>
</div>
</div>
{/* Activity Item 2 */}
<div className="relative pl-16 pb-12 last:pb-0 group">
<div className="absolute left-0 top-0 w-14 h-14 flex items-center justify-center">
<div className="w-3 h-3 bg-[#A3A3A3] rounded-full z-10 opacity-50"></div>
</div>
<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-surface-container-lowest/40 rounded-2xl border border-transparent group-hover:border-outline-variant/50 transition-all duration-500">
<div>
<div className="flex items-center gap-3 mb-1">
<span className="text-white font-bold tracking-tight">Drafted email to Marketing Lead</span>
<span className="px-3 py-1 bg-white/5 text-[#A3A3A3] text-[10px] font-bold rounded-full uppercase tracking-tighter">Drafted</span>
</div>
<p className="text-on-surface-variant text-sm">Hyper-personalized template &apos;Q3 Outreach&apos; applied to 24 candidates.</p>
</div>
<div className="text-right">
<span className="text-[10px] text-primary font-bold tracking-[0.1em] uppercase">13:45:12 PST</span>
</div>
</div>
</div>
{/* Activity Item 3 */}
<div className="relative pl-16 pb-12 last:pb-0 group">
<div className="absolute left-0 top-0 w-14 h-14 flex items-center justify-center">
<div className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.2)] z-10"></div>
</div>
<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-surface-container-lowest/40 rounded-2xl border border-transparent group-hover:border-outline-variant/50 transition-all duration-500">
<div>
<div className="flex items-center gap-3 mb-1">
<span className="text-white font-bold tracking-tight">Campaign &apos;North Star&apos; Deployment</span>
<span className="px-3 py-1 border border-outline-variant text-white text-[10px] font-bold rounded-full uppercase tracking-tighter">Sent</span>
</div>
<p className="text-on-surface-variant text-sm">Wave 1 sequence dispatched to 150 high-intent domains.</p>
</div>
<div className="text-right">
<span className="text-[10px] text-primary font-bold tracking-[0.1em] uppercase">12:01:44 PST</span>
</div>
</div>
</div>
{/* Activity Item 4 */}
<div className="relative pl-16 pb-12 last:pb-0 group">
<div className="absolute left-0 top-0 w-14 h-14 flex items-center justify-center">
<div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_rgba(244,26,26,0.8)] z-10"></div>
</div>
<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-surface-container-lowest/40 rounded-2xl border border-transparent group-hover:border-outline-variant/50 transition-all duration-500">
<div>
<div className="flex items-center gap-3 mb-1">
<span className="text-white font-bold tracking-tight">Domain Discovery Phase Complete</span>
<span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-tighter">Scraped</span>
</div>
<p className="text-on-surface-variant text-sm">Extracted 842 potential decision makers from LinkedIn Sales Nav.</p>
</div>
<div className="text-right">
<span className="text-[10px] text-primary font-bold tracking-[0.1em] uppercase">10:30:00 PST</span>
</div>
</div>
</div>
</div>
</div>
<DashboardFooter />
</main>
{/* Contextual FAB (Hidden on Dashboard based on Relevance Check, but logic provided in code) */}
{/* <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(244,26,26,0.4)] hover:scale-105 transition-transform z-50">
        <span className="material-symbols-outlined" data-icon="add">add</span>
    </button> */}

    </div>
  );
}