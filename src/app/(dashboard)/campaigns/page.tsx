'use client';

import { useState } from 'react';
import Image from 'next/image';

import DashboardFooter from "@/components/DashboardFooter";

export default function ScraperPage() {
  const [selectedCount, setSelectedCount] = useState(0);

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedCount(prev => e.target.checked ? prev + 1 : Math.max(0, prev - 1));
  };

  return (
    <div className="w-full bg-[#050505] text-[#A3A3A3]">
      

{/* Main Canvas */}
<main className="flex-1 ml-64 p-12 flex flex-col gap-12 relative pb-32">
{/* Header Zone */}
<header className="flex justify-between items-end">
<div>
<h2 className="text-4xl font-black text-on-surface tracking-[-0.05em] uppercase leading-none">Scraper Engine</h2>
<p className="text-on-surface-variant mt-2 max-w-lg font-medium">Extract high-fidelity lead data from professional networks and domain infrastructures in real-time.</p>
</div>
<div className="flex items-center gap-4">
</div>
</header>
{/* Input Zone */}
<section className="w-full">
<div className="relative group">
<div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl blur opacity-25 group-focus-within:opacity-100 transition duration-1000"></div>
<div className="relative flex items-center bg-[#131313]/90 border border-[#F41A1A]/30 rounded-2xl p-2 pl-6 focus-within:border-[#F41A1A] focus-within:bg-black transition-all duration-300 kinetic-glow shadow-[0_0_20px_rgba(244,26,26,0.1)]">
<span className="material-symbols-outlined text-[#F41A1A] mr-4 opacity-70" data-icon="bolt">bolt</span>
<input className="bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-white placeholder-[#A3A3A3] w-full text-base font-medium tracking-wide min-w-0" placeholder="TARGET URLS, DOMAINS, OR LINKEDIN PROFILES..." type="text"/>
<button className="bg-[#F41A1A] text-white px-6 py-2 rounded-lg font-black uppercase tracking-widest neon-button hover:scale-[1.02] active:scale-95 transition-all text-xs shadow-[0_0_15px_rgba(244,26,26,0.5)] whitespace-nowrap">
                        EXTRACT
                    </button>
</div>
</div>
</section>
{/* Results Table (Glassmorphic Card) */}
<section className="flex-1">
<div className="glass-card border border-[#2A2A2A]/40 rounded-[1rem] overflow-hidden shadow-2xl">
<div className="p-6 border-b border-[#2A2A2A]/40 flex justify-between items-center bg-[#1E1E1E]/50">
<h3 className="text-sm font-black uppercase tracking-[0.1em] text-on-surface">Extraction Queue <span className="text-primary ml-2">247 Records</span></h3>
<div className="flex gap-2">
<button className="p-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-white transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
</button>
<button className="p-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-white transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="download">download</span>
</button>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-lowest/50">
<th className="py-4 px-6 border-b border-[#2A2A2A]/40">
<input onChange={(e) => {
  const checkboxes = document.querySelectorAll('tbody input[type="checkbox"]');
  checkboxes.forEach((cb) => (cb as HTMLInputElement).checked = e.target.checked);
  setSelectedCount(e.target.checked ? Array.from(checkboxes).length : 0);
}} className="rounded border-[#2A2A2A] bg-transparent text-primary focus:ring-primary/20" type="checkbox"/>
</th>
<th className="py-4 px-6 border-b border-[#2A2A2A]/40 text-[10px] tracking-[0.2em] font-black uppercase text-on-surface-variant">Name</th>
<th className="py-4 px-6 border-b border-[#2A2A2A]/40 text-[10px] tracking-[0.2em] font-black uppercase text-on-surface-variant">Title</th>
<th className="py-4 px-6 border-b border-[#2A2A2A]/40 text-[10px] tracking-[0.2em] font-black uppercase text-on-surface-variant">Email</th>
<th className="py-4 px-6 border-b border-[#2A2A2A]/40 text-[10px] tracking-[0.2em] font-black uppercase text-on-surface-variant">Company</th>
<th className="py-4 px-6 border-b border-[#2A2A2A]/40 text-[10px] tracking-[0.2em] font-black uppercase text-on-surface-variant text-right">Action</th>
</tr>
</thead>
<tbody className="divide-y divide-[#2A2A2A]/20">
{/* Row 1 */}
<tr className="hover:bg-primary/5 transition-colors group">
<td className="py-4 px-6">
<input onChange={handleCheckboxChange} className="rounded border-[#2A2A2A] bg-transparent text-[#F41A1A] focus:ring-[#F41A1A]/20" type="checkbox"/>
</td>
<td className="py-4 px-6">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden">
<Image alt="Profile" className="w-full h-full object-cover" width={32} height={32} src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu06u0mDGn9AwJErF2_rHeQaq8n99-WN2wZF5qdJt-RM_2tc5nteVf1hQubvCzwcTfghL0PeqGgaKIJRsuWpXlR9ujsKZXdJ7IRXXw7kP0O-xsvUxqwAzLhS0ci0D3shAhw_TViaPkjNn_Q5NVc05hT6YMCdmTSvVlCeYUGY6zOhAdHGuLXrEsvKJwmidIiTWAvLn0ZfCixZd1IGhQjVOpHNgFX62FVY9Cb4CRp3yGiTVtOEwewP4AmZtjf-MOS8i--iAIcwdEmLHM"/>
</div>
<span className="text-sm font-bold text-on-surface">Marcus Thorne</span>
</div>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">Chief Strategy Officer</td>
<td className="py-4 px-6">
<span className="text-sm font-medium text-primary/80 flex items-center gap-2">
                                        m.thorne@cyberdyne.io
                                        <span className="material-symbols-outlined text-[12px]" data-icon="verified" style={{"fontVariationSettings":"'FILL' 1"}}>verified</span>
</span>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">Cyberdyne Systems</td>
<td className="py-4 px-6 text-right">
<a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
<span className="material-symbols-outlined text-xl" data-icon="open_in_new">open_in_new</span>
</a>
</td>
</tr>
{/* Row 2 */}
<tr className="hover:bg-primary/5 transition-colors group">
<td className="py-4 px-6">
<input onChange={handleCheckboxChange} className="rounded border-[#2A2A2A] bg-transparent text-[#F41A1A] focus:ring-[#F41A1A]/20" type="checkbox"/>
</td>
<td className="py-4 px-6">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden">
<Image alt="Profile" className="w-full h-full object-cover" width={32} height={32} src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMn9GPCvOJ5E2CiYmdwW2k_riQQBtfk85ZHh32d30UdbayXOj0vw4mfFeCxl9k6cjx3fbzAlcvMTkUdlECCBHBDeTq7rocAVuWyGMi-1VBj6wk-5Ct88oO1kFaXRLkL1jC1TrK7pZQywn6tZWJaUyJvCpq-mSg2MXnpPK9PzkQoOhn8RGF3khCumJPJBukIy3Bk0R6T4hjmS2Z5yCO06meD5IEDZYALyi2TIySlEmvbQR693OzmHEtgzOpL8bSZxHry0x8yxC2Ai4R"/>
</div>
<span className="text-sm font-bold text-on-surface">Elena Rodriguez</span>
</div>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">VP Engineering</td>
<td className="py-4 px-6">
<span className="text-sm font-medium text-primary/80 flex items-center gap-2">
                                        elena.r@neuralink.com
                                        <span className="material-symbols-outlined text-[12px]" data-icon="verified" style={{"fontVariationSettings":"'FILL' 1"}}>verified</span>
</span>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">Neuralink</td>
<td className="py-4 px-6 text-right">
<a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
<span className="material-symbols-outlined text-xl" data-icon="open_in_new">open_in_new</span>
</a>
</td>
</tr>
{/* Row 3 */}
<tr className="hover:bg-primary/5 transition-colors group">
<td className="py-4 px-6">
<input onChange={handleCheckboxChange} className="rounded border-[#2A2A2A] bg-transparent text-[#F41A1A] focus:ring-[#F41A1A]/20" type="checkbox"/>
</td>
<td className="py-4 px-6">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden">
<Image alt="Profile" className="w-full h-full object-cover" width={32} height={32} src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB2LG09KCUt41FZLyjwWILFUoNCnafcAen3MXUcXCF0OQ4MVeENh4ukg2ypTxjtXSVd75JtUsWDrdrIAdhJ11B1wPRHLqKrJRL5ODGjznukoFSoIyyLsr3O_dFyoSpvr_ETIx7_tuViIqN12oVv7bcDzwtj2g22Eugq0K-9Hl5cBYGjG24cpn6-4lFRjLoQ8tyXGEaqgUquR3YC-_6GGOLPJMRueJHeSicuGET054X-UV16z5dMDHsGMWoommdsFpthow68sFSWwS4"/>
</div>
<span className="text-sm font-bold text-on-surface">Julian Vance</span>
</div>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">Founder &amp; CEO</td>
<td className="py-4 px-6">
<span className="text-sm font-medium text-on-surface-variant italic">Finding email...</span>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">Vance Logic</td>
<td className="py-4 px-6 text-right">
<a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
<span className="material-symbols-outlined text-xl" data-icon="open_in_new">open_in_new</span>
</a>
</td>
</tr>
{/* Row 4 */}
<tr className="hover:bg-primary/5 transition-colors group">
<td className="py-4 px-6">
<input onChange={handleCheckboxChange} className="rounded border-[#2A2A2A] bg-transparent text-[#F41A1A] focus:ring-[#F41A1A]/20" type="checkbox"/>
</td>
<td className="py-4 px-6">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden">
<Image alt="Profile" className="w-full h-full object-cover" width={32} height={32} src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzRrcpL2OLN_2307Ryeg36Lr_J8DfCFX9aCIY1qul8pWV24eTX_lZkZ_GUvMMuotbULa5I0dx6nDcmi7Do4RbCcNshinX0AxBK3YJVNJXR1pWsQf5qd5So4dKtQd5Csk0uMnpKkRwiPIMcXVrGSwk4rOXrQgACvrrM4XYqyivR2EQ6qzKh7tyCkt2-PPFi8bpz-VkC_arLFk7uUnTUI3xPeRTFvfLX-pa2eWiYT1hj_mQdl__QGuCo5WRp9UemiTSvp0eMBHxA-n8c"/>
</div>
<span className="text-sm font-bold text-on-surface">Sarah Jenkins</span>
</div>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">Operations Director</td>
<td className="py-4 px-6">
<span className="text-sm font-medium text-primary/80 flex items-center gap-2">
                                        s.jenkins@globex.corp
                                        <span className="material-symbols-outlined text-[12px]" data-icon="verified" style={{"fontVariationSettings":"'FILL' 1"}}>verified</span>
</span>
</td>
<td className="py-4 px-6 text-sm text-on-surface-variant">Globex Corporation</td>
<td className="py-4 px-6 text-right">
<a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
<span className="material-symbols-outlined text-xl" data-icon="open_in_new">open_in_new</span>
</a>
</td>
</tr>
</tbody>
</table>
</div>
{/* Pagination/Footer */}
<div className="p-4 flex justify-between items-center bg-surface-container-lowest/30">
<span className="text-[10px] tracking-widest font-black text-[#5E3F3A] uppercase">Showing 1-4 of 247 records</span>
<div className="flex gap-1">
<button className="w-8 h-8 flex items-center justify-center rounded bg-surface-container-highest text-on-surface border border-outline-variant active:scale-90 transition-transform">
<span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span>
</button>
<button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-white border border-primary active:scale-90 transition-transform">
<span className="text-xs font-bold">1</span>
</button>
<button className="w-8 h-8 flex items-center justify-center rounded bg-surface-container-highest text-on-surface-variant border border-outline-variant hover:text-white transition-colors">
<span className="text-xs font-bold">2</span>
</button>
<button className="w-8 h-8 flex items-center justify-center rounded bg-surface-container-highest text-on-surface border border-outline-variant active:scale-90 transition-transform">
<span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</div>
</section>
{/* Floating Action Bar */}
{selectedCount > 0 && (
<div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4">
<div className="bg-[#131313] border border-[#F41A1A]/50 rounded-full px-8 py-4 flex items-center gap-6 shadow-[0_0_30px_rgba(244,26,26,0.3)] min-w-[500px] justify-between z-50">
<div className="flex items-center gap-3 border-r border-[#2A2A2A] pr-6">
<span className="w-3 h-3 bg-[#F41A1A] rounded-full animate-pulse shadow-[0_0_10px_rgba(244,26,26,0.8)]"></span>
<span className="text-xs font-black uppercase tracking-widest text-[#FFFFFF]">{selectedCount} Selected</span>
</div>
<div className="flex items-center gap-6">
<button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors group">
<span className="material-symbols-outlined text-base group-hover:scale-110 transition-transform group-hover:text-[#F41A1A]" data-icon="auto_fix_high">auto_fix_high</span>
                        Enrich
                    </button>
<button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors group">
<span className="material-symbols-outlined text-base group-hover:scale-110 transition-transform group-hover:text-[#F41A1A]" data-icon="mail">mail</span>
                        Draft Emails
                    </button>
<button className="text-[#5E3F3A] hover:text-[#F41A1A] transition-colors ml-2">
<span className="material-symbols-outlined" data-icon="delete">delete</span>
</button>
</div>
</div>
</div>
)}
<DashboardFooter />
</main>

    </div>
  );
}