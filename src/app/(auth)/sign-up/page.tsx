import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="w-full min-h-screen bg-[#050505] text-[#A3A3A3] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Aesthetic Void Background Element */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 left-0 w-full h-[512px] bg-gradient-to-t from-[#050505] to-transparent opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F41A1A] opacity-[0.03] blur-[150px] rounded-full"></div>
      </div>

      <main className="relative z-10 w-full max-w-[480px] p-4">
        {/* Logo Anchor */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="text-3xl font-black tracking-tighter text-white uppercase font-headline hover:text-[#F41A1A] transition-colors">
            Leadex
          </Link>
        </div>
        
        {/* Auth Card */}
        <div className="bg-[#121212]/80 backdrop-blur-md border border-[#2A2A2A] rounded-2xl p-8 md:p-10 flex flex-col gap-8 shadow-2xl relative overflow-hidden">
          {/* Subtle Radial Gradient Background */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#F41A1A] opacity-10 blur-[60px] rounded-full point-events-none"></div>
          
          <header className="text-center relative z-10">
            <h1 className="text-3xl font-extrabold tracking-tighter text-white mb-2">
              Create your account
            </h1>
            <p className="text-[#A3A3A3] text-sm">
              Start scraping and enriching leads today.
            </p>
          </header>
          
          <form className="flex flex-col gap-4 relative z-10">
            <div className="space-y-1">
              <label className="text-[0.65rem] uppercase tracking-[0.15em] font-bold text-[#A3A3A3] px-1">Full Name</label>
              <input className="w-full bg-[#050505] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white placeholder-[#474746] focus:ring-2 focus:ring-[#F41A1A] focus:border-transparent transition-all outline-none text-sm" placeholder="John Doe" type="text" />
            </div>
            <div className="space-y-1">
              <label className="text-[0.65rem] uppercase tracking-[0.15em] font-bold text-[#A3A3A3] px-1">Email</label>
              <input className="w-full bg-[#050505] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white placeholder-[#474746] focus:ring-2 focus:ring-[#F41A1A] focus:border-transparent transition-all outline-none text-sm" placeholder="operator@leadex.com" type="email" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[0.65rem] uppercase tracking-[0.15em] font-bold text-[#A3A3A3] px-1">Password</label>
                <input className="w-full bg-[#050505] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white placeholder-[#474746] focus:ring-2 focus:ring-[#F41A1A] focus:border-transparent transition-all outline-none text-sm" placeholder="••••••••" type="password" />
              </div>
              <div className="space-y-1">
                <label className="text-[0.65rem] uppercase tracking-[0.15em] font-bold text-[#A3A3A3] px-1">Repeat Password</label>
                <input className="w-full bg-[#050505] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white placeholder-[#474746] focus:ring-2 focus:ring-[#F41A1A] focus:border-transparent transition-all outline-none text-sm" placeholder="••••••••" type="password" />
              </div>
            </div>
            
            <div className="mt-4">
               <button className="w-full py-4 rounded-full bg-[#F41A1A] text-white font-bold text-sm uppercase tracking-widest transition-all duration-300 hover:bg-[#D01515] hover:shadow-[0_0_20px_rgba(244,26,26,0.4)] hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group" type="submit">
                <span>Create Account</span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform" style={{ fontVariationSettings: "'wght' 700" }}>arrow_forward</span>
              </button>
            </div>
          </form>
          
          <footer className="text-center pt-2 relative z-10">
            <p className="text-xs text-[#A3A3A3] tracking-wide">
              Already have an account? 
              <Link href="/sign-in" className="text-[#F41A1A] font-bold hover:underline ml-1">Sign In</Link>
            </p>
          </footer>
        </div>
      </main>

      {/* Global Footer - Fixed at Bottom */}
      <footer className="absolute bottom-0 w-full flex justify-between items-center px-12 py-8 bg-transparent pointer-events-none">
        <div className="text-[0.75rem] uppercase tracking-[0.1em] font-medium text-[#A3A3A3]">
            © 2024 Leadex Kinetic Noir
        </div>
        <nav className="flex gap-6 pointer-events-auto">
          <Link href="#" className="text-[0.75rem] uppercase tracking-[0.1em] font-medium text-[#A3A3A3] hover:text-white transition-all opacity-80 hover:opacity-100">Privacy Policy</Link>
          <Link href="#" className="text-[0.75rem] uppercase tracking-[0.1em] font-medium text-[#A3A3A3] hover:text-white transition-all opacity-80 hover:opacity-100">Terms of Service</Link>
        </nav>
      </footer>
    </div>
  );
}