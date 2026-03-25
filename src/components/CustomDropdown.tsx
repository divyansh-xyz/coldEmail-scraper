"use client";
import React, { useState, useRef, useEffect } from 'react';

interface DropdownProps {
    options: string[];
    defaultOption?: string;
    icon: string;
}

export function CustomDropdown({ options, defaultOption, icon }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(defaultOption || options[0]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative group" ref={dropdownRef}>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center justify-between bg-[#0A0A0A] border ${isOpen ? 'border-[#F41A1A] ring-1 ring-[#F41A1A]/30 text-white' : 'border-[#2A2A2A] text-[#A3A3A3]'} hover:border-[#F41A1A]/50 rounded-lg pl-12 pr-4 py-2.5 text-[10px] font-bold tracking-widest uppercase focus:outline-none transition-all w-48 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]`}
            >
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-sm text-[#F41A1A] drop-shadow-[0_0_8px_rgba(244,26,26,0.6)]">{icon}</span>
                </div>
                <span>{selected}</span>
                <span className={`material-symbols-outlined text-sm transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#F41A1A]' : 'text-[#A3A3A3] group-hover:text-white'}`}>expand_more</span>
            </button>
            
            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-[#0A0A0A]/95 backdrop-blur-xl border border-[#2A2A2A] rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.8)] overflow-hidden z-50">
                    {options.map((option) => (
                        <div 
                            key={option} 
                            onClick={() => { setSelected(option); setIsOpen(false); }}
                            className={`px-4 py-3 text-[10px] font-bold tracking-widest uppercase cursor-pointer transition-all ${selected === option ? 'bg-[#F41A1A]/10 text-[#F41A1A] border-l-2 border-[#F41A1A]' : 'text-[#A3A3A3] hover:bg-[#1A1A1A] hover:text-white border-l-2 border-transparent hover:border-[#A3A3A3]'}`}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
