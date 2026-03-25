'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function StrikeCommander() {
    const [activeOrigin, setActiveOrigin] = useState('LinkedIn');
    const [activeStep, setActiveStep] = useState(1);
    const [requireEmails, setRequireEmails] = useState(true);
    const [strictMatching, setStrictMatching] = useState(false);
    const [emailDrafts, setEmailDrafts] = useState<Record<number, string>>({
        1: `Hi {{firstName}},\n\nI noticed you're leading the engineering efforts at {{companyName}}.\n\nWe're currently helping teams in the {{industry}} space scale their development pipelines by automating routine deployments. Would you be open to a quick 5-minute chat next week to see if this aligns with your current technical roadmap?\n\nBest,\nMarcus`,
        2: `Hi {{firstName}},\n\nJust bubbling this up to the top of your inbox. Are you currently exploring any optimizations for your team's deployment cycle?`,
        3: `Hi {{firstName}},\n\nLast email from me — assuming automating this workflow isn't a priority right now, but feel free to reach out if things change!`
    });

    const handleEmailChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setEmailDrafts({ ...emailDrafts, [activeStep]: e.target.value });
    };

    return (
        <div className="ml-64 min-h-screen bg-[#050505] flex flex-col font-['Inter'] relative text-white">
            {/* Header */}
            <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 shrink-0 relative z-10 bg-[#0E0E0E]/80 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                    <Link href="/command-center" className="text-[#A3A3A3] hover:text-[#F41A1A] transition-colors flex items-center justify-center p-2 rounded-lg hover:bg-[#F41A1A]/10">
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                    </Link>
                    <div className="h-4 w-px bg-white/10"></div>
                    <span className="font-mono text-xs text-[#A3A3A3] tracking-widest uppercase">Operation:</span>
                    <h1 className="font-extrabold text-sm tracking-widest uppercase flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#F41A1A] animate-pulse drop-shadow-[0_0_8px_rgba(244,26,26,0.8)]"></span>
                        Alpha Strike Protocol
                    </h1>
                </div>
                <div className="flex gap-4 items-center">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A3A3A3]">Status: <span className="text-white">DRAFT</span></span>
                    <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2 rounded text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer">Save Draft</button>
                    <button className="bg-[#1A0505] border border-[#F41A1A]/40 hover:bg-[#F41A1A]/10 hover:border-[#F41A1A] hover:shadow-[0_0_20px_rgba(244,26,26,0.3)] text-[#F41A1A] hover:text-white px-8 py-2 rounded text-[10px] font-bold tracking-[0.2em] uppercase transition-all flex items-center gap-2 group cursor-pointer relative overflow-hidden">
                        <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-[#F41A1A]/20 to-transparent -translate-x-full group-hover:animate-radar-sweep pointer-events-none"></div>
                        <span className="relative z-10">Deploy payload</span>
                        <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] relative z-10" data-icon="rocket_launch">rocket_launch</span>
                    </button>
                </div>
            </header>

            {/* Split Screen Container */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Panel: Target Vector */}
                <div className="w-1/2 border-r border-[#2A2A2A] relative overflow-y-auto custom-scrollbar bg-[#050505]">
                    {/* Background Texture */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(244,26,26,0.03)_0%,transparent_50%)] pointer-events-none"></div>
                    
                    <div className="p-12 pb-32">
                        <div className="flex items-center gap-3 mb-10">
                            <span className="material-symbols-outlined text-[#F41A1A] text-2xl drop-shadow-[0_0_8px_rgba(244,26,26,0.4)]" style={{ fontVariationSettings: "'FILL' 1" }}>radar</span>
                            <h2 className="text-3xl font-black tracking-tighter uppercase">Target Vector</h2>
                        </div>

                        <div className="space-y-12">
                            {/* Data Sources */}
                            <section>
                                <h3 className="text-[10px] text-[#A3A3A3] tracking-[0.2em] font-bold uppercase mb-4">Signal Origin</h3>
                                <div className="grid grid-cols-3 gap-4">
                                    {['LinkedIn', 'Apollo', 'ZoomInfo'].map((source) => (
                                        <button 
                                            key={source} 
                                            onClick={() => setActiveOrigin(source)}
                                            className={`p-4 rounded-xl border ${activeOrigin === source ? 'bg-[#F41A1A]/10 border-[#F41A1A] text-white shadow-[inset_0_0_20px_rgba(244,26,26,0.15)]' : 'bg-[#121212] border-[#2A2A2A] text-[#A3A3A3] hover:border-white/20 hover:text-white'} flex justify-between items-center transition-all group cursor-pointer`}
                                        >
                                            <span className="font-bold text-xs tracking-widest uppercase">{source}</span>
                                            {activeOrigin === source && <span className="material-symbols-outlined text-[#F41A1A] text-sm">check_circle</span>}
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {/* Filters */}
                            <section>
                                <h3 className="text-[10px] text-[#A3A3A3] tracking-[0.2em] font-bold uppercase mb-4">Extraction Parameters</h3>
                                <div className="space-y-10">
                                    <div className="flex flex-col gap-3 group">
                                        <label className="text-[10px] tracking-[0.2em] uppercase text-[#A3A3A3] font-bold group-focus-within:text-[#F41A1A] transition-colors">Job Titles & Keywords</label>
                                        <input type="text" className="w-full bg-transparent border-b border-[#2A2A2A] focus:border-[#F41A1A] pb-3 text-sm font-medium text-white placeholder-[#5E3F3A] outline-none transition-colors" placeholder="e.g. Chief Technology Officer, VP Dev"/>
                                    </div>
                                    <div className="flex flex-col gap-3 group pt-2">
                                        <label className="text-[10px] tracking-[0.2em] uppercase text-[#A3A3A3] font-bold group-focus-within:text-[#F41A1A] transition-colors">Geographic Bounds</label>
                                        <input type="text" className="w-full bg-transparent border-b border-[#2A2A2A] focus:border-[#F41A1A] pb-3 text-sm font-medium text-white placeholder-[#5E3F3A] outline-none transition-colors" placeholder="e.g. San Francisco, Tech Hubs"/>
                                    </div>
                                    
                                    {/* Advanced Toggles */}
                                    <div className="pt-4 grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-3">
                                            <div onClick={() => setRequireEmails(!requireEmails)} className={`relative w-10 h-5 rounded-full cursor-pointer transition-colors ${requireEmails ? 'bg-[#2A2A2A] border border-[#F41A1A]/50 shadow-[inset_0_0_4px_rgba(244,26,26,0.2)]' : 'bg-[#121212] border border-[#2A2A2A]'}`}>
                                                <div className={`absolute top-1 w-3 h-3 rounded-full transition-all ${requireEmails ? 'left-1 translate-x-5 bg-[#F41A1A] shadow-[0_0_10px_rgba(244,26,26,0.8)]' : 'left-1 bg-[#5E3F3A]'}`}></div>
                                            </div>
                                            <span className={`text-[10px] tracking-widest font-bold uppercase ${requireEmails ? 'text-white' : 'text-[#A3A3A3]'}`}>Require Emails</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div onClick={() => setStrictMatching(!strictMatching)} className={`relative w-10 h-5 rounded-full cursor-pointer transition-colors ${strictMatching ? 'bg-[#2A2A2A] border border-[#F41A1A]/50 shadow-[inset_0_0_4px_rgba(244,26,26,0.2)]' : 'bg-[#121212] border border-[#2A2A2A]'}`}>
                                                <div className={`absolute top-1 w-3 h-3 rounded-full transition-all ${strictMatching ? 'left-1 translate-x-5 bg-[#F41A1A] shadow-[0_0_10px_rgba(244,26,26,0.8)]' : 'left-1 bg-[#5E3F3A]'}`}></div>
                                            </div>
                                            <span className={`text-[10px] tracking-widest font-bold uppercase ${strictMatching ? 'text-white' : 'text-[#A3A3A3]'}`}>Strict Matching</span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Volume Scanner */}
                            <section className="p-6 rounded-2xl bg-[#0E0E0E] border border-white/5 relative overflow-hidden group">
                                <div className="absolute right-0 top-0 w-64 h-full bg-[linear-gradient(90deg,transparent,rgba(244,26,26,0.05),transparent)] -translate-x-full animate-[radar-sweep_2s_linear_infinite]"></div>
                                <div className="relative z-10 flex justify-between items-end">
                                    <div>
                                        <h3 className="text-[10px] text-[#A3A3A3] tracking-[0.2em] font-bold uppercase mb-1">Estimated Payload</h3>
                                        <div className="text-4xl font-black tracking-tighter text-white drop-shadow-[0_0_4px_rgba(244,26,26,0.3)]">4,200<span className="text-lg text-[#F41A1A] ml-1">+</span></div>
                                    </div>
                                    <button className="text-[10px] text-[#F41A1A] font-bold tracking-widest uppercase hover:text-white hover:drop-shadow-[0_0_4px_rgba(255,255,255,0.6)] transition-all flex items-center gap-1 cursor-pointer">
                                        Verify Scope
                                        <span className="material-symbols-outlined text-xs">arrow_forward</span>
                                    </button>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Sequence Payload */}
                <div className="w-1/2 bg-[#0A0A0A] relative overflow-y-auto custom-scrollbar flex flex-col shadow-[inset_10px_0_30px_rgba(0,0,0,0.4)]">
                    <div className="p-12 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-10">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#F41A1A] text-2xl drop-shadow-[0_0_8px_rgba(244,26,26,0.4)]" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
                                <h2 className="text-3xl font-black tracking-tighter uppercase">Sequence Payload</h2>
                            </div>
                            <div className="flex gap-2 bg-[#121212] p-1 rounded-lg border border-[#2A2A2A] overflow-x-auto custom-scrollbar">
                                {[1, 2, 3].map(step => (
                                    <button 
                                        key={step}
                                        onClick={() => setActiveStep(step)}
                                        className={`px-4 py-1.5 text-[10px] rounded font-bold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${activeStep === step ? 'bg-[#202020] text-[#F41A1A] shadow-sm border border-[#F41A1A]/30' : 'text-[#A3A3A3] hover:text-white border border-transparent'}`}
                                    >
                                        Step {step}
                                    </button>
                                ))}
                                {activeStep === 4 && (
                                    <button className="px-4 py-1.5 text-[10px] bg-[#202020] text-[#F41A1A] rounded font-bold tracking-widest uppercase shadow-sm border border-[#F41A1A]/30 cursor-pointer whitespace-nowrap">Step 4</button>
                                )}
                                <button onClick={() => setActiveStep(4)} className={`px-2 py-1.5 text-[10px] rounded font-bold transition-colors cursor-pointer ${activeStep === 4 ? 'hidden' : 'text-[#A3A3A3] hover:text-[#F41A1A]'}`}>
                                    <span className="material-symbols-outlined text-xs">add</span>
                                </button>
                            </div>
                        </div>

                        {/* Editor Canvas */}
                        <div className="flex-1 flex flex-col bg-[#121212] rounded-xl border border-[#2A2A2A] overflow-hidden ring-1 ring-inset ring-transparent focus-within:ring-[#F41A1A]/30 focus-within:border-[#F41A1A]/50 transition-all shadow-inner relative group">
                            {/* Editor Header */}
                            <div className="border-b border-[#2A2A2A] bg-[#171717] px-6 py-4 flex gap-4 items-center">
                                <span className="text-[10px] text-[#A3A3A3] font-bold tracking-[0.2em] uppercase shrink-0">Subject:</span>
                                <input type="text" className="w-full bg-transparent outline-none text-white text-sm font-medium placeholder-[#5E3F3A]" defaultValue="Quick question regarding {{companyName}}'s engineering team"/>
                            </div>
                            
                            {/* Variable Injection Bar */}
                            <div className="px-6 py-3 border-b border-[#2A2A2A] bg-[#0E0E0E] flex gap-2 items-center overflow-x-auto custom-scrollbar">
                                <span className="text-[10px] text-[#A3A3A3] font-bold tracking-widest uppercase mr-2 shrink-0">Inject:</span>
                                {['{{firstName}}', '{{companyName}}', '{{role}}', '{{industry}}'].map(v => (
                                    <button key={v} className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#F41A1A] hover:bg-[#F41A1A]/10 text-[#A3A3A3] hover:text-[#F41A1A] text-[10px] px-3 py-1 font-mono rounded transition-colors shrink-0 cursor-pointer">
                                        {v}
                                    </button>
                                ))}
                            </div>

                            {/* Text Area */}
                            <textarea 
                                className="flex-1 w-full bg-transparent p-6 outline-none text-[#A3A3A3] focus:text-white text-sm leading-relaxed resize-none custom-scrollbar"
                                value={emailDrafts[activeStep] || ''}
                                onChange={handleEmailChange}
                                placeholder="Write your sequence payload here..."
                            />
                            
                            {/* AI Copilot Footer */}
                            <div className="p-4 bg-[linear-gradient(to_bottom,transparent,rgba(244,26,26,0.03))] flex items-center justify-between border-t border-[#2A2A2A] relative overflow-hidden group-focus-within:bg-[linear-gradient(to_bottom,transparent,rgba(244,26,26,0.08))] transition-colors">
                                <div className="absolute right-0 bottom-0 text-[120px] font-black text-white/[0.02] leading-none pointer-events-none transform translate-x-4 translate-y-4">AI</div>
                                <div className="flex items-center gap-3 relative z-10">
                                    <span className="material-symbols-outlined text-[#F41A1A] animate-pulse">model_training</span>
                                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#F41A1A]">Kinetic Copilot Active</span>
                                </div>
                                <button className="bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#F41A1A] hover:bg-[#F41A1A]/10 text-white hover:text-[#F41A1A] text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded transition-all relative z-10 cursor-pointer shadow-md">
                                    Refine Copy
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Global Styles snippet for the custom scrollbar in this view */}
            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                    height: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #2A2A2A;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background-color: #F41A1A;
                }
            `}</style>
        </div>
    );
}
