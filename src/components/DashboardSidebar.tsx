"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function DashboardSidebar() {
  const pathname = usePathname();

  const links = [
    { name: 'Command Center', href: '/command-center', icon: 'dashboard' },
    { name: 'Analytics', href: '/analytics', icon: 'monitoring' },
    { name: 'Campaigns', href: '/campaigns', icon: 'send' },
    { name: 'Prospects', href: '/prospects', icon: 'group' },
    { name: 'Settings', href: '/settings', icon: 'settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col h-screen w-64 bg-[#0E0E0E] z-50 border-r border-white/5">
      <div className="p-8">
        <h1 className="text-2xl font-black tracking-tighter text-white uppercase mb-1">LEADEX</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={
                isActive
                  ? "flex items-center gap-3 p-3 rounded-lg font-['Inter'] font-medium tracking-tight text-sm text-white bg-[#2A2A2A] border-r-4 border-[#F41A1A] active-nav-glow transition-all duration-200"
                  : "flex items-center gap-3 p-3 rounded-lg font-['Inter'] font-medium tracking-tight text-sm text-[#A0A0A0] hover:text-white hover:bg-[#201F1F] transition-colors duration-200"
              }
            >
              <span className="material-symbols-outlined" data-icon={link.icon}>{link.icon}</span>
              {link.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-[#2A2A2A] space-y-2 mb-4">
        <Link href="/strike/new" className="block relative overflow-hidden w-full bg-[#1A0505] border border-[#F41A1A]/30 text-[#F41A1A] font-bold py-3 px-4 rounded-lg text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-300 active:scale-95 hover:bg-[#F41A1A]/10 hover:border-[#F41A1A] hover:shadow-[0_0_20px_rgba(244,26,26,0.3)] group cursor-pointer">
          <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-[#F41A1A]/40 to-transparent -translate-x-full group-hover:animate-radar-sweep pointer-events-none"></div>
          <span className="material-symbols-outlined text-sm transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110 drop-shadow-[0_0_5px_rgba(244,26,26,0.8)]" data-icon="my_location">my_location</span>
          <span className="relative z-10 text-white group-hover:text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.4)]">New Strike</span>
          <div className="absolute right-3 hidden group-hover:flex items-center justify-center bg-[#F41A1A]/20 border border-[#F41A1A]/50 rounded px-1.5 py-0.5 text-[8px] font-mono text-[#F41A1A]">⌘K</div>
        </Link>
        <div className="pt-4 space-y-1">
          <Link className="flex items-center gap-3 p-2 text-[#A0A0A0] text-xs font-medium hover:text-white" href="#">
            <span className="material-symbols-outlined text-sm" data-icon="help">help</span>
            Support
          </Link>
          <Link className="flex items-center gap-3 p-2 text-[#A0A0A0] text-xs font-medium hover:text-white" href="#">
            <span className="material-symbols-outlined text-sm" data-icon="sensors">sensors</span>
            System Status
          </Link>
        </div>
      </div>
    </aside>
  );
}
