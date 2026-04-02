"use client";

import React from "react";
import Link from "next/link";
import {
    Video,
    FileText,
    Users,
    Sparkles,
    Bold,
    Italic,
    Underline,
    List,
    ListOrdered,
    FileUp,
    ArrowLeft
} from "lucide-react";

export default function AgendaNotesPage() {
    return (
        <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500/30">
            {/* Left Sidebar */}
            <aside className="w-[260px] border-r border-white/5 flex-col hidden lg:flex shrink-0">
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-10 cursor-pointer" onClick={() => window.location.href = '/meetflow/dashboard'}>
                        <div className="w-8 h-8 bg-[#FA5431] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.3)]">
                            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">MeetFlow</span>
                    </div>

                    <nav className="flex flex-col gap-1.5">
                        <Link href="/meetflow/new-meeting" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors font-medium text-[13px]">
                            <Video className="w-4 h-4" /> Meeting Info
                        </Link>
                        <Link href="/meetflow/new-meeting/add-participants" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors font-medium text-[13px]">
                            <Users className="w-4 h-4" /> Participants
                        </Link>
                        <Link href="/meetflow/new-meeting/agenda-notes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 font-bold text-[13px] relative shadow-[0_0_15px_rgba(250,84,49,0.05)]">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#FA5431] rounded-r-full" />
                            <FileText className="w-4 h-4" /> Agenda &amp; Notes
                        </Link>
                        <Link href="/meetflow/new-meeting/ai-settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors font-medium text-[13px]">
                            <Sparkles className="w-4 h-4" /> AI Settings
                        </Link>
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-white/5">
                    <div className="flex items-center gap-3 cursor-pointer group">
                        <img src="https://i.pravatar.cc/150?u=a042581f4e" className="w-[38px] h-[38px] rounded-full object-cover border border-white/10 group-hover:border-[#FA5431]/30 transition-colors" alt="Alex Chen" />
                        <div className="flex flex-col">
                            <span className="text-[13px] font-bold group-hover:text-[#FA5431] transition-colors">Alex Chen</span>
                            <span className="text-[11px] font-medium text-zinc-500">Admin</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Area */}
            <main className="flex-1 flex flex-col h-screen overflow-y-auto w-full relative">
                <div className="w-full max-w-[900px] mx-auto px-6 sm:px-8 lg:px-12 py-16 flex flex-col h-full">

                    <h1 className="text-2xl sm:text-3xl font-bold mb-1 tracking-tight">Agenda &amp; Preparation</h1>
                    <p className="text-[14px] text-zinc-500 font-medium mb-10">Outline your meeting goals and attach relevant documents for the team.</p>

                    <div className="flex flex-col gap-6">

                        {/* Meeting Agenda Block */}
                        <div className="bg-[#141414] border border-white/5 rounded-[24px] p-6 sm:p-8 flex flex-col shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-[15px] font-bold text-white flex items-center gap-2">
                                    <FileText className="w-[18px] h-[18px] text-[#FA5431]" /> Meeting Agenda
                                </h2>
                                <span className="text-[10px] font-bold text-[#FA5431] uppercase tracking-widest bg-[#FA5431]/10 px-3 py-1.5 rounded-full">Draft Auto saved</span>
                            </div>

                            <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl overflow-hidden flex flex-col focus-within:border-[#FA5431]/50 focus-within:bg-[#1C1C1E] transition-colors">
                                {/* Editor Toolbar */}
                                <div className="flex items-center gap-1.5 px-5 py-4 border-b border-black/50 bg-[#151518]">
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                                        <Bold className="w-[15px] h-[15px]" />
                                    </button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                                        <Italic className="w-[15px] h-[15px]" />
                                    </button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                                        <Underline className="w-[15px] h-[15px]" />
                                    </button>
                                    <div className="w-[1px] h-5 bg-white/10 mx-2"></div>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-[#FA5431] bg-[#FA5431]/10 transition-colors">
                                        <List className="w-[15px] h-[15px]" />
                                    </button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                                        <ListOrdered className="w-[15px] h-[15px]" />
                                    </button>
                                </div>
                                {/* Editor Area */}
                                <div className="relative flex-1 flex flex-col">
                                    <textarea
                                        placeholder="Start typing the agenda items here..."
                                        className="w-full min-h-[300px] h-full bg-transparent border-none p-6 text-[14px] font-medium text-white placeholder:text-zinc-600 focus:outline-none resize-none leading-relaxed pb-12"
                                    ></textarea>
                                    <div className="absolute flex items-center justify-end w-full bottom-0 right-0 p-5 pointer-events-none">
                                        <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                                            FOCUS MODE ACTIVE
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Two Blocks */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Resources & Files */}
                            <div className="bg-[#141414] border border-white/5 rounded-[24px] p-6 sm:p-8 flex flex-col shadow-sm">
                                <h2 className="text-[15px] font-bold text-white flex items-center gap-2 mb-6">
                                    <div className="w-[18px] h-[2px] bg-[#FA5431]"></div> Resources &amp; Files
                                </h2>

                                <div className="border border-dashed border-white/10 hover:border-[#FA5431]/50 rounded-2xl flex flex-col items-center justify-center h-[180px] bg-[#1A1A1A]/50 transition-colors cursor-pointer group">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 group-hover:bg-[#FA5431]/10 group-hover:text-[#FA5431] group-hover:border-[#FA5431]/20 flex items-center justify-center text-zinc-500 mb-4 transition-colors">
                                        <FileUp className="w-5 h-5" />
                                    </div>
                                    <span className="text-[13px] font-bold text-white mb-1">
                                        Drag and drop or <span className="text-[#FA5431]">Browse</span>
                                    </span>
                                    <span className="text-[10px] text-zinc-500 font-medium">PDF, DOCX, PNG (Max 10MB)</span>
                                </div>
                            </div>

                            {/* Pre-meeting Context */}
                            <div className="bg-[#141414] border border-white/5 rounded-[24px] p-6 sm:p-8 flex flex-col shadow-sm">
                                <h2 className="text-[15px] font-bold text-zinc-300 flex items-center gap-2 mb-6">
                                    <div className="w-[18px] h-[18px] rounded-full border-[1.5px] border-[#FA5431] flex items-center justify-center text-[#FA5431] text-[10px] font-bold">i</div> Pre-meeting Context
                                </h2>

                                <textarea
                                    placeholder="Add any additional context or reading material here..."
                                    className="w-full h-[120px] bg-[#1A1A1A] border border-white/5 rounded-2xl p-5 text-[13px] font-medium text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FA5431]/50 focus:bg-[#1C1C1E] resize-none transition-colors mb-4"
                                ></textarea>

                                <p className="text-[10px] text-zinc-600 font-medium mt-auto">
                                    This information will be visible to all invitees in their calendar invite.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="mt-10 flex items-center justify-between w-full mb-10 pt-2">
                        <Link href="/meetflow/new-meeting/add-participants" className="flex items-center gap-2 text-[12px] font-bold text-zinc-400 hover:text-white transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Back to Participants
                        </Link>

                        <div className="flex items-center gap-4">
                            <button className="bg-transparent border border-white/10 hover:border-white/20 hover:bg-white/5 text-white px-6 py-3 rounded-full font-bold text-[13px] transition-colors">
                                Save Draft
                            </button>
                            <button className="bg-[#FA5431] hover:bg-[#E04524] text-white px-8 py-3 rounded-full font-bold text-[13px] transition-all shadow-[0_4px_15px_rgba(250,84,49,0.3)]">
                                Review Summary
                            </button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
