'use client';
import { useState } from 'react';
import DashboardFooter from "@/components/DashboardFooter";

const MOCK_TEMPLATES = [
  {
    id: '1',
    name: 'Intro Sequence',
    status: 'ACTIVE',
    preview: 'Hi {{first_name}}, reaching out regarding...',
    subjectHtml: 'Transforming outreach at <span class="variable-tag">{{company}}</span>',
    bodyHtml: '<p class="mb-4">Hi <span class="variable-tag">{{first_name}}</span>,</p><p class="mb-4">I’ve been following the progress <span class="variable-tag">{{company}}</span> has been making in the <span class="variable-tag">{{industry}}</span> sector, specifically your recent expansion into cloud-native automation.</p><p class="mb-4">Most tactical teams in your space struggle with lead fatigue and inconsistent pipeline velocity. At Leadex, we’ve developed a &quot;Command-Center&quot; approach that allows operators to scale personalized outreach without losing the human touch.</p><p class="mb-4">I’d love to show you how we helped similar firms in <span class="variable-tag">{{industry}}</span> increase their meeting set rate by 42% over the last quarter.</p><p class="mb-4">Do you have 10 minutes next Tuesday for a brief strategic overview?</p><p class="mt-12">Best regards,</p><p class="text-white font-bold">Alex Hunter</p><p class="text-[0.75rem]">Tactical Lead | Leadex Tactical</p>'
  },
  {
    id: '2',
    name: 'Follow up',
    status: '',
    preview: 'Just circling back on my last email...',
    subjectHtml: 'Following up on my last email',
    bodyHtml: '<p class="mb-4">Hi <span class="variable-tag">{{first_name}}</span>,</p><p class="mb-4">Just circling back on my last email. Wanted to make sure it didn\'t get buried.</p><p class="mb-4">Are you still open to a quick chat this week?</p><p class="mt-12">Best regards,</p><p class="text-white font-bold">Alex Hunter</p>'
  },
  {
    id: '3',
    name: 'Re-engagement',
    status: '',
    preview: 'It\'s been a while since we spoke...',
    subjectHtml: 'Checking in on your Q4 goals',
    bodyHtml: '<p class="mb-4">Hi <span class="variable-tag">{{first_name}}</span>,</p><p class="mb-4">It\'s been a while since we spoke. I noticed <span class="variable-tag">{{company}}</span> is scaling up its sales team.</p><p class="mb-4">We just released a new feature that perfectly aligns with this. Thoughts on reconnecting?</p><p class="mt-12">Best regards,</p><p class="text-white font-bold">Alex Hunter</p>'
  },
  {
    id: '4',
    name: 'Case Study',
    status: '',
    preview: 'Thought you might find this relevant...',
    subjectHtml: 'How we helped Acme Corp scale their pipeline',
    bodyHtml: '<p class="mb-4">Hi <span class="variable-tag">{{first_name}}</span>,</p><p class="mb-4">Thought you might find this relevant. We recently helped Acme Corp achieve a 3x ROI on their outbound pipeline using our exact methodology.</p><p class="mb-4">Would love to share the framework with you.</p><p class="mt-12">Best regards,</p><p class="text-white font-bold">Alex Hunter</p>'
  }
];


export default function TemplatesPage() {
  const [activeTemplate, setActiveTemplate] = useState<typeof MOCK_TEMPLATES[0] | 'new' | null>(null);

  return (
    <div className="w-full bg-[#050505] text-[#A3A3A3]">
      
{/* Main Content Area */}
<main className="ml-64 flex-1 flex flex-col min-w-0 bg-[#050505] min-h-screen relative overflow-hidden">
{/* Ambient Background Glow */}
<div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#F41A1A] opacity-[0.03] blur-[120px] pointer-events-none"></div>
<div className="absolute bottom-[-5%] left-[10%] w-[30%] h-[30%] bg-[#F41A1A] opacity-[0.02] blur-[100px] pointer-events-none"></div>
{/* TopNavBar Component */}
<header className="flex items-center justify-between px-8 w-full sticky top-0 z-40 h-16 bg-[#0E0E0E] mb-0 border-b border-white/5">
<div className="flex items-center flex-1 max-w-xl">
<div className="relative w-full">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3] text-lg">search</span>
<input className="w-full bg-[#050505] border-none rounded-sm py-2 pl-10 pr-4 text-[0.875rem] text-white focus:ring-1 focus:ring-[#F41A1A]/50 transition-all" placeholder="Search templates..." type="text"/>
</div>
</div>
<div className="flex items-center gap-6">
<div className="flex items-center gap-4 text-[#A3A3A3]">
<span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors" data-icon="notifications">notifications</span>
<span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors" data-icon="history">history</span>
</div>
<div className="h-6 w-[1px] bg-white/10"></div>
<div className="flex items-center gap-3">
<button className="px-5 py-2 text-[0.875rem] font-bold text-white hover:text-[#F41A1A] transition-colors">Test Content</button>
<button className="rounded-full px-6 py-2 bg-[#F41A1A] text-white font-bold text-[0.875rem] hover:bg-[#8B1010] active:scale-[0.98] transition-all">Save Template</button>
</div>
</div>
</header>
{/* Editor Layout Wrapper */}
<div className="flex-1 flex overflow-hidden p-6 gap-6 z-10">
{/* Left Inner Sidebar: Template List */}
<section className="w-72 flex flex-col bg-[#0E0E0E] rounded-lg overflow-hidden border border-white/5">
<div className="p-4 border-b border-white/5 bg-[#131313]">
<h3 className="text-[0.6875rem] uppercase tracking-[0.1rem] text-white font-bold">Saved Templates</h3>
</div>
<div className="flex-1 overflow-y-auto p-3 space-y-2">
{MOCK_TEMPLATES.map(template => (
  <div 
    key={template.id} 
    onClick={() => setActiveTemplate(template)}
    className={`p-4 bg-[#1E1E1E] border-l-2 ${activeTemplate !== 'new' && activeTemplate?.id === template.id ? 'border-[#F41A1A] bg-[#252525]' : 'border-transparent'} rounded-sm group cursor-pointer hover:bg-[#252525] transition-all`}
  >
    <div className="flex justify-between items-start mb-1">
      <h4 className="text-white text-[0.875rem] font-bold">{template.name}</h4>
      {template.status && <span className="text-[10px] text-[#F41A1A] font-bold px-1.5 py-0.5 bg-[#F41A1A]/10 rounded">{template.status}</span>}
    </div>
    <p className="text-[0.75rem] text-[#A3A3A3] line-clamp-1">{template.preview}</p>
  </div>
))}
</div>
<div className="p-3 bg-[#131313] border-t border-white/5">
<button onClick={() => setActiveTemplate('new')} className="w-full py-2 border border-dashed border-white/20 text-[#A3A3A3] text-[0.75rem] rounded-sm hover:border-[#F41A1A] hover:text-white transition-all flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-sm">add</span> New Template
                    </button>
</div>
</section>
{/* Right Editor Workspace */}
{!activeTemplate ? (
  <section className="flex-1 flex flex-col items-center justify-center bg-[#121212] rounded-[24px] border border-[#2A2A2A] overflow-hidden shadow-2xl relative">
    <span className="material-symbols-outlined text-[4rem] text-[#2A2A2A] mb-4">edit_document</span>
    <h3 className="text-white text-xl font-bold mb-2">No Template Selected</h3>
    <p className="text-[#A3A3A3] text-sm mb-6 max-w-sm text-center">Select an existing template from the sidebar or start fresh with a new one.</p>
    <button onClick={() => setActiveTemplate('new')} className="rounded-full px-6 py-3 bg-[#F41A1A] text-white font-bold text-[0.875rem] hover:bg-[#8B1010] active:scale-[0.98] transition-all flex items-center gap-2">
      <span className="material-symbols-outlined text-sm">add</span> Create New Template
    </button>
  </section>
) : (
  <section className="flex-1 flex flex-col bg-[#121212] rounded-[24px] border border-[#2A2A2A] overflow-hidden shadow-2xl relative">
    {/* Editor Toolbar */}
    <div className="h-12 border-b border-[#2A2A2A] flex items-center px-6 gap-6 bg-[#121212]">
      <div className="flex items-center gap-3">
        <button className="text-[#A3A3A3] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">format_bold</span></button>
        <button className="text-[#A3A3A3] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">format_italic</span></button>
        <button className="text-[#A3A3A3] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">link</span></button>
      </div>
      <div className="w-[1px] h-4 bg-[#2A2A2A]"></div>
      <div className="flex items-center gap-3">
        <button className="text-[#A3A3A3] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">format_list_bulleted</span></button>
        <button className="text-[#A3A3A3] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">attach_file</span></button>
        <button className="text-[#A3A3A3] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">image</span></button>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <span className="text-[0.6875rem] uppercase tracking-widest text-[#F41A1A] font-bold flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F41A1A] animate-pulse"></span> Draft Mode
        </span>
      </div>
    </div>
    {/* Rich Text Content Area */}
    <div className="flex-1 p-12 overflow-y-auto font-['Inter']">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Subject Line Field */}
        <div className="border-b border-[#2A2A2A] pb-4">
          <span className="text-[0.6875rem] uppercase tracking-widest text-[#F41A1A] font-bold block mb-1">Subject Line</span>
          <div 
            className="text-white text-xl font-medium outline-none" 
            contentEditable="true"
            suppressContentEditableWarning
            dangerouslySetInnerHTML={{ __html: activeTemplate === 'new' ? '' : activeTemplate.subjectHtml }}
          />
        </div>
        {/* Email Body */}
        <div 
          className="text-[0.875rem] leading-relaxed text-[#A3A3A3] outline-none min-h-[400px]" 
          contentEditable="true"
          suppressContentEditableWarning
          dangerouslySetInnerHTML={{ __html: activeTemplate === 'new' ? '' : activeTemplate.bodyHtml }}
        />
      </div>
    </div>
    {/* Editor Footer Metadata */}
    <div className="p-6 bg-[#0E0E0E] border-t border-[#2A2A2A] flex justify-between items-center">
      {activeTemplate === 'new' ? (
        <span className="text-[0.75rem] text-[#A3A3A3] italic font-medium">Start drafting your new template...</span>
      ) : (
        <>
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-[0.625rem] text-[#F41A1A] uppercase tracking-widest font-bold">Estimated Reading Time</span>
              <span className="text-white text-[0.875rem]">45 Seconds</span>
            </div>
            <div className="w-[1px] h-6 bg-[#2A2A2A]"></div>
            <div className="flex flex-col">
              <span className="text-[0.625rem] text-[#F41A1A] uppercase tracking-widest font-bold">Personalization Score</span>
              <span className="text-white text-[0.875rem]">High (4 Variables)</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-[0.75rem] font-bold text-[#A3A3A3] hover:text-white transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">visibility</span> Preview
            </button>
            <button className="px-4 py-2 text-[0.75rem] font-bold text-[#A3A3A3] hover:text-white transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">copy_all</span> Duplicate
            </button>
          </div>
        </>
      )}
    </div>
  </section>
)}
</div>
<DashboardFooter />
</main>

    </div>
  );
}