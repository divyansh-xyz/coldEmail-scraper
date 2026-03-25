"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function LandingNav() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'hero') {
              setActiveSection('');
            } else {
              setActiveSection(entry.target.id);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (window.scrollY < 100) setActiveSection('');
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full bg-[#050505]/80 backdrop-blur-2xl shadow-[0_0_40px_rgba(244,26,26,0.05)] border-b border-transparent transition-all duration-500">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6 w-full">
        <Link href="/" className="text-2xl font-black tracking-[-0.05em] text-white uppercase hover:text-[#F41A1A] transition-colors duration-300">Leadex</Link>
        <div className="hidden md:flex items-center space-x-8 font-medium tracking-[-0.02em]">
          <Link 
            className={`transition-all duration-300 pb-1 border-b-2 ${activeSection === 'features' ? 'text-[#F41A1A] border-[#F41A1A] drop-shadow-[0_0_8px_rgba(244,26,26,1)]' : 'text-[#A3A3A3] border-transparent hover:text-white hover:scale-105 hover:border-white/30'}`} 
            href="#features"
          >
            Features
          </Link>
          <Link 
            className={`transition-all duration-300 pb-1 border-b-2 ${activeSection === 'pricing' ? 'text-[#F41A1A] border-[#F41A1A] drop-shadow-[0_0_8px_rgba(244,26,26,1)]' : 'text-[#A3A3A3] border-transparent hover:text-white hover:scale-105 hover:border-white/30'}`} 
            href="#pricing"
          >
            Pricing
          </Link>
          <Link 
            className={`transition-all duration-300 pb-1 border-b-2 ${activeSection === 'about' ? 'text-[#F41A1A] border-[#F41A1A] drop-shadow-[0_0_8px_rgba(244,26,26,1)]' : 'text-[#A3A3A3] border-transparent hover:text-white hover:scale-105 hover:border-white/30'}`} 
            href="#about"
          >
            About
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/sign-in" className="px-6 py-2.5 rounded-full border border-[#2A2A2A] text-[#A3A3A3] text-sm font-medium hover:text-white hover:border-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:scale-[1.02] active:scale-95">
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}
