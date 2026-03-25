import React from 'react';

export default function DashboardFooter() {
    return (
        <footer className="w-full py-8 mt-16 bg-transparent flex flex-col md:flex-row justify-between items-center px-12 border-t border-t-[#F41A1A]/30 shadow-[0_-10px_40px_-15px_rgba(244,26,26,0.15)] pb-12 z-10 relative">
            <p className="text-[10px] tracking-[0.2em] font-medium uppercase text-[#A3A3A3] mb-4 md:mb-0">
                © 2024 LEADEX KINETIC NOIR
            </p>
            <div className="flex gap-8">
                <span className="text-[10px] tracking-[0.2em] font-medium uppercase text-[#5E3F3A] hover:text-[#F41A1A] hover:drop-shadow-[0_0_8px_rgba(244,26,26,0.8)] transition-all duration-300 cursor-pointer">Privacy Policy</span>
                <span className="text-[10px] tracking-[0.2em] font-medium uppercase text-[#5E3F3A] hover:text-[#F41A1A] hover:drop-shadow-[0_0_8px_rgba(244,26,26,0.8)] transition-all duration-300 cursor-pointer">Terms of Service</span>
                <span className="text-[10px] tracking-[0.2em] font-medium uppercase text-[#5E3F3A] hover:text-[#F41A1A] hover:drop-shadow-[0_0_8px_rgba(244,26,26,0.8)] transition-all duration-300 cursor-pointer">API Docs</span>
            </div>
        </footer>
    );
}
