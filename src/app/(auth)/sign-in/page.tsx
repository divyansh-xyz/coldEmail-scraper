import Link from 'next/link';

export default function SigninPage() {
  return (
    <div className="w-full min-h-screen bg-[#050505] text-[#A3A3A3] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Aesthetic Void Background Element */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 left-0 w-full h-[512px] bg-gradient-to-t from-[#050505] to-transparent opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F41A1A] opacity-[0.03] blur-[150px] rounded-full"></div>
      </div>

      <main className="relative z-10 w-full max-w-[480px] p-4">
        {/* Login Card */}
        <div className="bg-[#121212]/80 backdrop-blur-md border border-[#2A2A2A] rounded-2xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Light Spill */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#F41A1A]/10 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Brand Wordmark */}
            <div className="mb-10">
              <Link href="/" className="text-white font-extrabold tracking-tighter text-3xl uppercase hover:text-[#F41A1A] transition-colors">
                Leadex
              </Link>
            </div>
            
            {/* Header Section */}
            <div className="w-full mb-10 text-center">
              <h1 className="text-white text-3xl font-extrabold tracking-tight mb-3">Welcome back</h1>
              <p className="text-[#A3A3A3] text-sm font-medium">Sign in to continue analyzing your outreach.</p>
            </div>
            
            {/* Form Section */}
            <form className="w-full space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-[0.6875rem] uppercase tracking-[0.1em] font-bold text-[#A3A3A3] px-1">Email</label>
                <input className="w-full bg-[#050505] border border-[#2A2A2A] rounded-lg px-4 py-3.5 text-white placeholder-[#474746] focus:ring-2 focus:ring-[#F41A1A] focus:border-transparent transition-all outline-none" placeholder="name@company.com" type="email" />
              </div>
              
              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="block text-[0.6875rem] uppercase tracking-[0.1em] font-bold text-[#A3A3A3]">Password</label>
                  <Link href="#" className="text-[0.6875rem] uppercase tracking-[0.1em] font-bold text-[#A3A3A3] hover:text-[#F41A1A] transition-colors">Forgot Password?</Link>
                </div>
                <input className="w-full bg-[#050505] border border-[#2A2A2A] rounded-lg px-4 py-3.5 text-white placeholder-[#474746] focus:ring-2 focus:ring-[#F41A1A] focus:border-transparent transition-all outline-none" placeholder="••••••••" type="password" />
              </div>
              
              {/* Options Row */}
              <div className="flex items-center">
                <label className="flex items-center cursor-pointer group">
                  <input className="w-4 h-4 rounded border-[#2A2A2A] bg-[#121212] flex-shrink-0 text-[#F41A1A] focus:ring-1 focus:ring-[#F41A1A] focus:ring-offset-0 transition-all outline-none" type="checkbox" />
                  <span className="ml-2 text-sm text-[#A3A3A3] group-hover:text-white transition-colors">Remember me</span>
                </label>
              </div>
              
              {/* CTA Button */}
              <button className="w-full py-4 rounded-full bg-[#F41A1A] text-white font-bold text-sm uppercase tracking-widest transition-all duration-300 hover:bg-[#D01515] hover:shadow-[0_0_20px_rgba(244,26,26,0.4)] hover:scale-[1.02] active:scale-95 mt-4" type="submit">
                  SIGN IN
              </button>
            </form>
            
            {/* Footer Link */}
            <div className="mt-8 text-sm text-[#A3A3A3]">
                Don&apos;t have an account? <Link href="/sign-up" className="text-[#F41A1A] font-bold hover:underline ml-1">Sign Up</Link>
            </div>
          </div>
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