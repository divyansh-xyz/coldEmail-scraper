import DashboardFooter from "@/components/DashboardFooter";
import Image from 'next/image';


export default function ProfilePage() {
  return (
    <div className="w-full bg-[#050505] text-[#A3A3A3]">
      

{/* Shared TopNavBar */}
<header className="flex justify-between items-center w-full px-8 py-4 ml-64 max-w-[calc(100%-16rem)] border-b border-white/10 bg-[#0E0E0E]/60 backdrop-blur-xl sticky top-0 z-40">
<div className="flex items-center gap-8">
<h2 className="text-xl font-black text-white tracking-tight">Leadex</h2>
<nav className="flex md:hidden w-full overflow-x-auto items-center gap-6 absolute top-full left-0 px-8 py-3 bg-[#0E0E0E]/95 backdrop-blur-xl border-b border-white/5 z-30 scrollbar-hide">
<a className="text-[#F41A1A] border-b-2 border-[#F41A1A] pb-1 font-['Inter'] text-[10px] font-medium tracking-tight whitespace-nowrap uppercase tracking-widest" href="#profile">Profile</a>
<a className="text-[#A3A3A3] hover:text-white font-['Inter'] text-[10px] font-medium tracking-tight transition-opacity whitespace-nowrap uppercase tracking-widest" href="#security">Security</a>
<a className="text-[#A3A3A3] hover:text-white font-['Inter'] text-[10px] font-medium tracking-tight transition-opacity whitespace-nowrap uppercase tracking-widest" href="#billing">Billing</a>
<a className="text-[#A3A3A3] hover:text-white font-['Inter'] text-[10px] font-medium tracking-tight transition-opacity whitespace-nowrap uppercase tracking-widest" href="#api">API</a>
</nav>
</div>
<div className="flex items-center gap-6">
<div className="flex items-center gap-4 text-[#A3A3A3]">
<span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors" data-icon="notifications">notifications</span>
<span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors" data-icon="settings">settings</span>
</div>
<button className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-bold text-white uppercase tracking-wider hover:bg-white/10 transition-all active:scale-95">
                Upgrade Plan
            </button>
<Image alt="User Avatar" className="w-10 h-10 rounded-full border border-primary/30 object-cover" width={40} height={40} src="/profile.jpg"/>
</div>
</header>
{/* Main Content Area */}
<main className="ml-64 p-10 max-w-6xl space-y-10">
{/* Profile Header Section */}
<section id="profile" className="flex flex-col md:flex-row items-center justify-between gap-8 bg-[#121212] p-8 rounded-[1rem] border border-white/5 shadow-2xl scroll-mt-24">
<div className="flex items-center gap-8">
<div className="relative">
<Image alt="User Avatar Large" className="w-32 h-32 rounded-full border-2 border-primary object-cover" width={128} height={128} src="/profile.jpg"/>
<div className="absolute bottom-1 right-1 bg-primary p-1.5 rounded-full border-4 border-[#121212]">
<span className="material-symbols-outlined text-white text-xs" style={{"fontVariationSettings":"'FILL' 1"}}>verified</span>
</div>
</div>
<div className="space-y-1">
<h3 className="text-3xl font-black text-white tracking-tight">Marcus Thorne</h3>
<p className="text-secondary text-lg">marcus.thorne@leadex.io</p>
<div className="flex items-center gap-2 pt-2">
<span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border border-primary/20 flex items-center gap-1">
<span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span> Account Verified
                        </span>
</div>
</div>
</div>
<button className="px-6 py-3 border border-white/15 text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-white/5 transition-all">
                View Public Profile
            </button>
</section>
{/* Bento Grid Layout for Settings */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
{/* Account Details */}
<div id="security" className="glass-card p-8 rounded-[1rem] border border-white/10 flex flex-col space-y-6 scroll-mt-24">
<div className="flex items-center gap-3">
<div className="w-1.5 h-6 bg-primary"></div>
<h4 className="text-white font-black text-lg uppercase tracking-wider">Account Details</h4>
</div>
<div className="space-y-5">
<div className="space-y-2">
<label className="block text-[#A3A3A3] text-[10px] font-bold uppercase tracking-widest px-1">Full Name</label>
<input className="w-full bg-[#121212] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white focus:border-primary transition-all" type="text" defaultValue="Marcus Thorne"/>
</div>
<div className="space-y-2">
<label className="block text-[#A3A3A3] text-[10px] font-bold uppercase tracking-widest px-1">Job Title</label>
<input className="w-full bg-[#121212] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white focus:border-primary transition-all" type="text" defaultValue="Growth Operator"/>
</div>
<div className="pt-4">
<button className="w-full py-3 bg-white/5 border border-white/10 text-white rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                            Save Changes
                        </button>
</div>
</div>
</div>
{/* API Key Management */}
<div id="api" className="glass-card p-8 rounded-[1rem] border border-white/10 flex flex-col space-y-6 scroll-mt-24">
<div className="flex items-center gap-3">
<div className="w-1.5 h-6 bg-primary"></div>
<h4 className="text-white font-black text-lg uppercase tracking-wider">API Integration</h4>
</div>
<div className="space-y-4">
<div className="p-4 bg-[#121212] border border-[#2A2A2A] rounded-lg flex items-center justify-between group">
<div className="space-y-1">
<span className="text-[10px] text-[#A3A3A3] font-bold uppercase tracking-widest">Public Key</span>
<div className="text-white font-mono text-sm tracking-wider">LX_LIVE_8372...921</div>
</div>
<button className="text-[#A3A3A3] hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="content_copy">content_copy</span>
</button>
</div>
<div className="p-4 bg-[#121212] border border-[#2A2A2A] rounded-lg flex items-center justify-between group">
<div className="space-y-1">
<span className="text-[10px] text-[#A3A3A3] font-bold uppercase tracking-widest">Secret Key</span>
<div className="text-white font-mono text-sm tracking-wider">••••••••••••••••••••••</div>
</div>
<button className="text-[#A3A3A3] hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="visibility">visibility</span>
</button>
</div>
<p className="text-[10px] text-[#A3A3A3] italic opacity-60">Never share your secret key in public repositories.</p>
</div>
</div>
{/* Billing Status */}
<div id="billing" className="glass-card p-8 rounded-[1rem] border border-white/10 flex flex-col space-y-6 lg:col-span-1 scroll-mt-24">
<div className="flex items-center gap-3">
<div className="w-1.5 h-6 bg-primary"></div>
<h4 className="text-white font-black text-lg uppercase tracking-wider">Billing Status</h4>
</div>
<div className="flex items-start justify-between bg-primary/5 p-6 rounded-lg border border-primary/20">
<div>
<span className="text-[10px] text-primary font-black uppercase tracking-[0.2em]">Current Tier</span>
<h5 className="text-white text-3xl font-black mt-1">Enterprise</h5>
<p className="text-secondary text-sm mt-2">Next renewal: Oct 12, 2023</p>
</div>
<div className="text-right">
<h5 className="text-white text-3xl font-black">$499<span className="text-sm font-medium text-secondary">/mo</span></h5>
<button className="mt-4 px-6 py-2 bg-gradient-to-br from-[#F41A1A] to-[#FF5545] text-white rounded-full font-bold text-xs uppercase tracking-widest kinetic-glow transition-all">
                            Upgrade Plan
                        </button>
</div>
</div>
<div className="space-y-4">
<h6 className="text-[#A3A3A3] text-[10px] font-bold uppercase tracking-widest">Recent Invoices</h6>
<div className="space-y-2">
<div className="flex items-center justify-between py-2 border-b border-white/5">
<span className="text-white text-sm">INV-2023-09</span>
<div className="flex items-center gap-4">
<span className="text-[#A3A3A3] text-sm">Sep 12, 2023</span>
<span className="material-symbols-outlined text-sm text-[#A3A3A3] hover:text-white cursor-pointer" data-icon="download">download</span>
</div>
</div>
<div className="flex items-center justify-between py-2 border-b border-white/5">
<span className="text-white text-sm">INV-2023-08</span>
<div className="flex items-center gap-4">
<span className="text-[#A3A3A3] text-sm">Aug 12, 2023</span>
<span className="material-symbols-outlined text-sm text-[#A3A3A3] hover:text-white cursor-pointer" data-icon="download">download</span>
</div>
</div>
</div>
</div>
</div>
{/* Danger Zone */}
<div className="p-8 rounded-[1rem] bg-[#0A0A0A] border border-[#F41A1A]/20 shadow-[0_0_40px_-10px_rgba(244,26,26,0.15)] flex flex-col space-y-8 lg:col-span-1 relative overflow-hidden group">
  <div className="absolute top-0 right-0 w-64 h-64 bg-[#F41A1A]/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-[#F41A1A]/10 transition-all pointer-events-none"></div>
  <div className="flex items-center gap-4 relative z-10">
    <div className="w-2 h-8 bg-[#F41A1A] shadow-[0_0_10px_rgba(244,26,26,0.8)] rounded-full"></div>
    <h4 className="text-white font-extrabold text-2xl uppercase tracking-widest text-shadow-sm">Danger Zone</h4>
  </div>
  <div className="space-y-4 relative z-10">
    <div className="p-6 bg-[#131313] border border-white/5 hover:border-[#F41A1A]/30 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between transition-all group/item gap-4 sm:gap-0">
      <div>
        <h6 className="text-white font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px] text-[#A3A3A3] group-hover/item:text-[#F41A1A] transition-colors">shield_lock</span>
          Security Lockdown
        </h6>
        <p className="text-[#A3A3A3] text-xs mt-1">Terminate all current active sessions across all devices.</p>
      </div>
      <button className="px-5 py-2.5 bg-transparent border border-[#A3A3A3]/30 text-[#A3A3A3] hover:text-white hover:border-white hover:bg-white/5 text-[10px] font-black uppercase tracking-widest rounded transition-all whitespace-nowrap">
        Log out all
      </button>
    </div>
    <div className="p-6 bg-[#1A0A0A] border border-[#F41A1A]/40 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-[inset_0_0_20px_rgba(244,26,26,0.05)] transition-all group/item gap-4 sm:gap-0">
      <div>
        <h6 className="text-[#F41A1A] font-bold text-sm flex items-center gap-2 drop-shadow-[0_0_8px_rgba(244,26,26,0.5)]">
          <span className="material-symbols-outlined text-[16px]">warning</span>
          Delete Account
        </h6>
        <p className="text-[#A3A3A3] text-xs mt-1">Permanently remove all campaign data and lead lists.</p>
      </div>
      <button className="px-5 py-2.5 bg-[#F41A1A]/10 border border-[#F41A1A]/50 text-[#F41A1A] hover:bg-[#F41A1A] hover:text-white hover:shadow-[0_0_20px_rgba(244,26,26,0.4)] text-[10px] font-black uppercase tracking-widest rounded transition-all whitespace-nowrap">
        Delete Account
      </button>
    </div>
  </div>
</div>
</div>
<DashboardFooter />
</main>

    </div>
  );
}