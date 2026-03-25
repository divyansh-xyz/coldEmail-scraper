import Link from 'next/link';
import { LandingNav } from '@/components/LandingNav';

export default function LandingPage() {
  return (
    <div className="bg-[#050505] text-[#A3A3A3] selection:bg-[#F41A1A] selection:text-white min-h-screen">
      <LandingNav />

      <main className="relative pt-32">
        <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuBCe_L2CdwS_7_qlyt7NnEKYXn5Iw-xMu1PUxpyHXGnJe82IW4AAG3ofPd8qvzpsaESbyt9FnhU7S3ZxpuNWlQimvZz5glJiCYkntxdvAM6Gld4lySCwvk4OAw6u8vZcJZsGF9FHks0Xt3FCOngEEsbW7_64mLRoHSRjZXhUBumPh3Ra22QgntEU7Ur-cexF5HtcqYnRkBBh6vWxzghaMYSDcmyzRZXQ1zwOXwWqjHO0yQr4yCFnbtkH8Urx79lE9ZAXCxtjMnqiHnR')] opacity-[0.03] pointer-events-none"></div>
        {/* Hero Section */}
        <section id="hero" className="relative px-8 pt-20 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            {/* Glowing Orbital Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F41A1A]/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="relative z-10 mb-6">
              <span className="inline-block py-1 px-4 rounded-full border border-[#F41A1A]/20 bg-[#F41A1A]/5 text-[#F41A1A] text-[10px] font-bold tracking-[0.2em] uppercase">
                High-Performance Data Mining
              </span>
            </div>
            <h1 className="relative z-10 text-6xl md:text-8xl font-black text-white tracking-tight leading-[0.95] mb-8 max-w-4xl">
              EXTRACT THE <br/>
              <span className="text-[#F41A1A] italic">UNREACHABLE.</span>
            </h1>
            <p className="relative z-10 text-lg md:text-xl text-[#A3A3A3] max-w-2xl mb-12 leading-relaxed">
              Leadex bypasses the noise. Scrape high-intent cold email data from the darkest corners of the web with military precision.
            </p>
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
              <Link href="/sign-up" className="px-10 py-4 bg-[#F41A1A] text-white rounded-full font-bold text-lg shadow-[0_0_15px_rgba(244,26,26,0.5)] hover:scale-105 active:scale-95 transition-all duration-300">
                Start Scraping for Free
              </Link>
              <button className="flex items-center gap-2 text-[#A3A3A3] hover:text-white transition-colors group">
                <span className="material-symbols-outlined shrink-0" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>play_circle</span>
                <span className="font-medium">Watch Intelligence Briefing</span>
              </button>
            </div>
            {/* Visual Asset - Abstract Animated Data Core */}
            <div className="relative mt-24 w-full max-w-4xl mx-auto group perspective-[2000px]">
              <div className="absolute inset-0 bg-gradient-to-t from-[#F41A1A]/20 to-transparent blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-700"></div>
              
              <div className="relative h-[400px] w-full rounded-2xl border border-[#2A2A2A] bg-[#121212]/80 backdrop-blur-xl overflow-hidden flex items-center justify-center transition-transform duration-700 hover:rotate-x-[2deg] hover:scale-[1.01] shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                
                {/* Animated Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(42,42,42,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(42,42,42,0.5)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)] opacity-50"></div>
                
                {/* Data Streams / Beams */}
                <div className="absolute inset-x-0 bottom-0 h-full flex justify-around items-end opacity-20">
                    <div className="w-[2px] h-[80%] bg-gradient-to-t from-[#F41A1A] to-transparent animate-pulse duration-700"></div>
                    <div className="w-[1px] h-[100%] bg-gradient-to-t from-[#F41A1A] to-transparent animate-pulse delay-150"></div>
                    <div className="w-[2px] h-[60%] bg-gradient-to-t from-[#F41A1A] to-transparent animate-pulse delay-300"></div>
                    <div className="w-[1px] h-[90%] bg-gradient-to-t from-[#F41A1A] to-transparent animate-pulse delay-100"></div>
                </div>

                {/* Central Core Element */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full border border-[#F41A1A]/40 flex items-center justify-center bg-[#F41A1A]/5 shadow-[0_0_40px_rgba(244,26,26,0.2)] animate-[spin_10s_linear_infinite]">
                     <div className="w-24 h-24 rounded-full border border-[#F41A1A]/60 border-dashed animate-[spin_8s_linear_infinite_reverse]"></div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="material-symbols-outlined text-[#F41A1A] text-5xl animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
                  </div>
                </div>

                {/* Floating Data Stream UI */}
                <div className="absolute top-8 right-8 w-64 p-4 rounded-xl bg-[#050505]/95 border border-[#2A2A2A] backdrop-blur-md text-left transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.02] shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#F41A1A]">Live Feed</span>
                    <div className="w-2 h-2 rounded-full bg-[#F41A1A] animate-pulse"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-col gap-1 border-b border-white/5 pb-2">
                      <span className="text-[9px] text-[#A3A3A3] font-mono tracking-tighter">14:22:01</span>
                      <span className="text-xs text-white truncate">Scraping LinkedIn/CEO_Target...</span>
                    </div>
                    <div className="flex flex-col gap-1 border-b border-white/5 pb-2">
                      <span className="text-[9px] text-[#A3A3A3] font-mono tracking-tighter">14:21:55</span>
                      <span className="text-xs text-[#F41A1A] truncate">Success: 84 leads extracted.</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] text-[#A3A3A3] font-mono tracking-tighter">14:21:42</span>
                      <span className="text-xs text-white truncate">AI filtering: Removing noise...</span>
                    </div>
                  </div>
                </div>
                
                {/* Secondary Abstract Layer */}
                <div className="absolute bottom-8 left-8 w-48 p-4 rounded-xl bg-[#050505]/95 border border-[#2A2A2A] backdrop-blur-md text-left transition-transform duration-700 group-hover:translate-y-2 group-hover:scale-[1.02] shadow-2xl">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#A3A3A3]" style={{ fontVariationSettings: "'FILL' 0" }}>memory</span>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#A3A3A3]">Engine Load</span>
                      <span className="text-sm font-bold text-white">Optimal (12ms)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="relative px-8 py-32 bg-[#131313]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">ENGINEERED FOR <span className="text-[#F41A1A] italic underline decoration-2 underline-offset-8">DOMINANCE</span>.</h2>
                <p className="text-[#A3A3A3] leading-relaxed">Traditional scrapers hit walls. Leadex scales through them. Our kinetic architecture ensures 99.9% uptime on even the most restricted domains.</p>
              </div>
              <div className="text-right">
                <span className="text-8xl font-black text-white/5 select-none leading-none">01-03</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group relative p-8 rounded-[1rem] bg-[#1E1E1E]/40 border border-[#2A2A2A] hover:border-[#F41A1A]/50 transition-all duration-500 backdrop-blur-md">
                <div className="mb-8 w-12 h-12 flex items-center justify-center rounded-full bg-[#F41A1A]/10 text-[#F41A1A] group-hover:bg-[#F41A1A] group-hover:text-white transition-all duration-300">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>target</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Hyper-Targeted Intelligence</h3>
                <p className="text-[#A3A3A3] leading-relaxed mb-8">Drill down into specific niches with surgical precision. Identify decision-makers before they even know they need your service.</p>
                <div className="h-1 w-0 group-hover:w-full bg-[#F41A1A] transition-all duration-500 rounded-full"></div>
              </div>
              {/* Card 2 */}
              <div className="group relative p-8 rounded-[1rem] bg-[#1E1E1E]/40 border border-[#2A2A2A] hover:border-[#F41A1A]/50 transition-all duration-500 backdrop-blur-md">
                <div className="mb-8 w-12 h-12 flex items-center justify-center rounded-full bg-[#F41A1A]/10 text-[#F41A1A] group-hover:bg-[#F41A1A] group-hover:text-white transition-all duration-300">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>psychology</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">AI-Driven Personalization</h3>
                <p className="text-[#A3A3A3] leading-relaxed mb-8">Our proprietary LLM analyzes scraped metadata to draft bespoke opening lines that feel 100% human and increase response rates by 4x.</p>
                <div className="h-1 w-0 group-hover:w-full bg-[#F41A1A] transition-all duration-500 rounded-full"></div>
              </div>
              {/* Card 3 */}
              <div className="group relative p-8 rounded-[1rem] bg-[#1E1E1E]/40 border border-[#2A2A2A] hover:border-[#F41A1A]/50 transition-all duration-500 backdrop-blur-md">
                <div className="mb-8 w-12 h-12 flex items-center justify-center rounded-full bg-[#F41A1A]/10 text-[#F41A1A] group-hover:bg-[#F41A1A] group-hover:text-white transition-all duration-300">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>monitoring</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Actionable Insights</h3>
                <p className="text-[#A3A3A3] leading-relaxed mb-8">Data is useless without direction. We provide real-time enrichment and validation so you only spend energy on high-value leads.</p>
                <div className="h-1 w-0 group-hover:w-full bg-[#F41A1A] transition-all duration-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="relative px-8 py-32 bg-[#050505] overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#F41A1A]/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col items-center text-center mb-24">
              <span className="inline-block py-1 px-4 rounded-full border border-[#F41A1A]/20 bg-[#F41A1A]/5 text-[#F41A1A] text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
                Pricing Tiers
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6 uppercase">SCALABLE <span className="text-[#F41A1A] italic">EXTRACTION</span></h2>
              <p className="text-[#A3A3A3] text-lg max-w-2xl">From tactical scraping to unlimited firehose access. Choose the architecture that fits your operational tempo.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
              {/* Tier 1 */}
              <div className="group relative p-8 rounded-3xl bg-[#1E1E1E]/40 border border-[#2A2A2A] hover:border-[#F41A1A]/30 transition-all duration-500 backdrop-blur-md">
                <div className="mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#A3A3A3] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>public</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Proxy Starter</h3>
                </div>
                <p className="text-[#A3A3A3] text-sm mb-6 min-h-[40px]">Essential extraction. Basic enrichment. Shared residential IPs.</p>
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">$499</span>
                  <span className="text-[#A3A3A3] text-sm">/month</span>
                </div>
                <button className="w-full py-4 rounded-xl bg-[#2A2A2A] text-white font-bold text-sm hover:bg-[#3A3A3A] hover:text-[#F41A1A] transition-all duration-300 mb-8">
                  Choose this plan
                </button>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 text-white">
                    <span className="material-symbols-outlined text-[#A3A3A3] text-[18px]">dns</span>
                    <span>2 concurrent threads</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <span className="material-symbols-outlined text-[#A3A3A3] text-[18px]">cloud_queue</span>
                    <span>100k rows/month limit</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A3A3A3] pt-4 border-t border-[#2A2A2A]">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>Standard support</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A3A3A3]">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>Basic filtering</span>
                  </div>
                </div>
              </div>
              
              {/* Tier 2 (Highlighted) */}
              <div className="group relative p-10 rounded-3xl bg-gradient-to-b from-[#1E1E1E] to-[#050505] border border-[#F41A1A]/50 hover:border-[#F41A1A] transition-all duration-500 shadow-[0_0_40px_rgba(244,26,26,0.15)] md:-translate-y-4">
                <div className="absolute top-0 right-8 -translate-y-1/2">
                  <span className="bg-[#F41A1A] text-white text-[10px] font-bold tracking-[0.1em] uppercase py-2 px-6 rounded-full shadow-[0_0_15px_rgba(244,26,26,0.5)]">
                    Most Popular
                  </span>
                </div>
                <div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-[#F41A1A]/10 to-transparent pointer-events-none rounded-t-3xl blur-2xl"></div>
                
                <div className="mb-6 flex items-center gap-3 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-[#F41A1A]/20 flex items-center justify-center border border-[#F41A1A]/30">
                    <span className="material-symbols-outlined text-[#F41A1A] text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>token</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Node Enterprise</h3>
                </div>
                <p className="text-[#A3A3A3] text-sm mb-6 min-h-[40px] relative z-10">Dedicated private IPs. Real-time AI validation. Deep semantic enrichment.</p>
                <div className="mb-6 relative z-10">
                  <span className="text-5xl font-black text-white">$1,499</span>
                  <span className="text-[#A3A3A3] text-sm">/month</span>
                </div>
                <button className="relative z-10 w-full py-4 rounded-xl bg-[#F41A1A] text-white font-bold text-sm shadow-[0_0_20px_rgba(244,26,26,0.3)] hover:bg-[#D01515] hover:scale-[1.02] active:scale-95 transition-all duration-300 mb-8">
                  Choose this plan
                </button>
                <div className="space-y-4 text-sm relative z-10">
                  <div className="flex items-center gap-3 text-white font-medium">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[18px]">dns</span>
                    <span>10 concurrent threads</span>
                  </div>
                  <div className="flex items-center gap-3 text-white font-medium">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[18px]">cloud_done</span>
                    <span>1M rows/month limit</span>
                  </div>
                  
                  <div className="pt-6 relative">
                    <div className="absolute top-3 w-full h-[1px] bg-gradient-to-r from-transparent via-[#2A2A2A] to-transparent"></div>
                    <div className="text-center mb-4 relative z-10">
                      <span className="bg-[#121212] px-3 py-1 rounded-full border border-[#2A2A2A] text-[9px] uppercase tracking-widest text-[#A3A3A3] font-bold">Proxy Starter +</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[#A3A3A3] group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>Zero-rate-limit architecture</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A3A3A3] group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>Proprietary AI email drafting</span>
                    <span className="ml-auto text-[9px] font-mono border border-[#444] px-1.5 py-0.5 rounded bg-black text-[#A3A3A3]">LLM</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A3A3A3] group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>Priority Slack channel</span>
                  </div>
                </div>
              </div>
              
              {/* Tier 3 */}
              <div className="group relative p-8 rounded-3xl bg-[#1E1E1E]/40 border border-[#2A2A2A] hover:border-[#F41A1A]/30 transition-all duration-500 backdrop-blur-md">
                <div className="mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#A3A3A3] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>all_inclusive</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Infinite Mesh</h3>
                </div>
                <p className="text-[#A3A3A3] text-sm mb-6 min-h-[40px]">Full raw firehose access. Custom LLM fine-tuning. On-premise deployment.</p>
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">Custom</span>
                </div>
                <button className="w-full py-4 rounded-xl bg-[#2A2A2A] text-white font-bold text-sm hover:bg-[#3A3A3A] hover:text-[#F41A1A] transition-all duration-300 mb-8">
                  Contact Sales
                </button>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 text-white">
                    <span className="material-symbols-outlined text-[#A3A3A3] text-[18px]">dns</span>
                    <span>Unlimited concurrency</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <span className="material-symbols-outlined text-[#A3A3A3] text-[18px]">storage</span>
                    <span>Unmetered extraction</span>
                  </div>
                  
                  <div className="pt-6 relative">
                    <div className="absolute top-3 w-full h-[1px] bg-gradient-to-r from-transparent via-[#2A2A2A] to-transparent"></div>
                    <div className="text-center mb-4 relative z-10">
                      <span className="bg-[#121212] px-3 py-1 rounded-full border border-[#2A2A2A] text-[9px] uppercase tracking-widest text-[#A3A3A3] font-bold">Node Enterprise +</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[#A3A3A3]">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>Dedicated data engineer</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A3A3A3]">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>White-label API access</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A3A3A3]">
                    <span className="material-symbols-outlined text-[#F41A1A] text-[16px]">check_circle</span>
                    <span>Enterprise SLA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="about" className="relative px-8 py-32 overflow-hidden">
          <div className="max-w-5xl mx-auto rounded-[2rem] bg-gradient-to-br from-[#8B1010] to-[#050505] p-12 md:p-24 text-center relative border border-white/5">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <span className="material-symbols-outlined text-[10rem]">bolt</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 leading-[1]">READY TO LIGHT <br/>THE FUSE?</h2>
            <p className="text-[#A3A3A3] text-lg mb-12 max-w-xl mx-auto">Join the 4,000+ elite growth teams who leverage Leadex to automate their entire outbound pipeline.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-up" className="w-full sm:w-auto px-10 py-4 bg-white text-black rounded-full font-bold hover:bg-[#A3A3A3] transition-colors">Start Your Mission</Link>
              <button className="w-full sm:w-auto px-10 py-4 bg-transparent border border-[#2A2A2A] text-white rounded-full font-bold hover:bg-white/5 transition-colors">Request API Docs</button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] w-full py-12 border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="text-lg font-extrabold text-white tracking-tighter uppercase">Leadex</div>
            <p className="text-[0.875rem] font-['Inter'] text-[#A3A3A3]">© 2024 Leadex. Kinetic Noir Architecture.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <Link className="text-[0.875rem] text-[#A3A3A3] hover:text-[#F41A1A] transition-colors" href="#">Features</Link>
            <Link className="text-[0.875rem] text-[#A3A3A3] hover:text-[#F41A1A] transition-colors" href="#">Pricing</Link>
            <Link className="text-[0.875rem] text-[#A3A3A3] hover:text-[#F41A1A] transition-colors" href="#">About</Link>
            <Link className="text-[0.875rem] text-[#A3A3A3] hover:text-[#F41A1A] transition-colors" href="#">Privacy</Link>
            <Link className="text-[0.875rem] text-[#A3A3A3] hover:text-[#F41A1A] transition-colors" href="#">Terms</Link>
          </div>
          <div className="flex gap-4">
            <Link className="w-10 h-10 rounded-full bg-[#1E1E1E] flex items-center justify-center text-[#A3A3A3] hover:text-[#F41A1A] transition-all border border-[#2A2A2A]" href="#">
              <span className="material-symbols-outlined text-xl">share</span>
            </Link>
            <Link className="w-10 h-10 rounded-full bg-[#1E1E1E] flex items-center justify-center text-[#A3A3A3] hover:text-[#F41A1A] transition-all border border-[#2A2A2A]" href="#">
              <span className="material-symbols-outlined text-xl">hub</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
