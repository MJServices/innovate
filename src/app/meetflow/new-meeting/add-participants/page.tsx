"use client";

import React from "react";
import Link from "next/link";
import {
    Video,
    FileText,
    Users,
    Sparkles,
    Mail
} from "lucide-react";

export default function AddParticipantsPage() {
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
                        <Link href="/meetflow/new-meeting/add-participants" className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 font-bold text-[13px] relative shadow-[0_0_15px_rgba(250,84,49,0.05)]">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#FA5431] rounded-r-full" />
                            <Users className="w-4 h-4" /> Participants
                        </Link>
                        <Link href="/meetflow/new-meeting/agenda-notes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors font-medium text-[13px]">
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
                <div className="w-full max-w-[1000px] mx-auto px-6 sm:px-8 lg:px-12 py-16 flex flex-col h-full">

                    <h1 className="text-2xl sm:text-3xl font-bold mb-1 tracking-tight">Add Participants</h1>
                    <p className="text-[14px] text-zinc-500 font-medium mb-10">Invite team members and external guests to your meeting.</p>

                    <div className="bg-[#141414] border border-white/5 rounded-[24px] p-6 sm:p-8 flex flex-col gap-8 shadow-sm">
                        {/* Add via email */}
                        <div className="flex flex-col gap-3">
                            <label className="text-[10px] font-bold text-zinc-400">Add via Email</label>
                            <div className="flex flex-col sm:flex-row items-center gap-3">
                                <div className="relative flex-1 w-full">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-zinc-500" />
                                    <input
                                        type="text"
                                        placeholder="Enter name or email address..."
                                        className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl pl-12 pr-4 py-3.5 text-[13px] text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FA5431]/50 focus:bg-[#1C1C1E] transition-colors"
                                    />
                                </div>
                                <button className="w-full sm:w-auto bg-[#FA5431] hover:bg-[#E04524] text-white px-8 py-3.5 rounded-full font-bold text-[13px] transition-all shadow-[0_4px_15px_rgba(250,84,49,0.3)] shrink-0">
                                    Invite
                                </button>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="w-full h-[1px] bg-white/5 hidden" />

                        {/* Content */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-2">
                            {/* Left Column: Invited */}
                            <div className="flex flex-col gap-5">
                                <div className="flex items-center justify-between pl-1">
                                    <h3 className="text-[14px] font-bold text-white">Invited (3)</h3>
                                    <span className="text-[9px] font-bold text-[#FA5431]">Active List</span>
                                </div>

                                <div className="flex flex-col gap-5">
                                    <div className="flex items-center gap-3">
                                        <img src="https://i.pravatar.cc/150?u=a" className="w-[36px] h-[36px] rounded-full object-cover border border-white/10" alt="Sarah Johnson" />
                                        <div className="flex flex-col flex-1">
                                            <span className="text-[13px] font-bold text-zinc-200">Sarah Johnson</span>
                                            <span className="text-[11px] font-medium text-zinc-500">sarah.j@company.com</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <img src="https://i.pravatar.cc/150?u=b" className="w-[36px] h-[36px] rounded-full object-cover border border-white/10" alt="Marcus Chen" />
                                        <div className="flex flex-col flex-1">
                                            <span className="text-[13px] font-bold text-zinc-200">Marcus Chen</span>
                                            <span className="text-[11px] font-medium text-zinc-500">marcus@ssgi.io</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <img src="https://i.pravatar.cc/150?u=c" className="w-[36px] h-[36px] rounded-full object-cover border border-white/10" alt="Elena Rodriguez" />
                                        <div className="flex flex-col flex-1">
                                            <span className="text-[13px] font-bold text-zinc-200">Elena Rodriguez</span>
                                            <span className="text-[11px] font-medium text-zinc-500">elena.r@techhub.com</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Suggested */}
                            <div className="flex flex-col gap-5">
                                <h3 className="text-[14px] font-bold text-white pl-1">Suggested Team Members</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-transparent border border-white/5 rounded-[20px] p-4 flex flex-col items-center justify-center text-center hover:border-[#FA5431]/30 transition-colors group cursor-pointer shadow-sm">
                                        <img src="https://i.pravatar.cc/150?u=d" className="w-10 h-10 rounded-full object-cover mb-2 border border-white/10" alt="David Kim" />
                                        <span className="text-[12px] font-bold text-zinc-200">David Kim</span>
                                        <span className="text-[10px] text-zinc-500 font-medium mb-3">Product Lead</span>
                                        <button className="w-full py-1.5 rounded-full border border-[#FA5431]/30 text-[#FA5431] text-[10px] font-bold group-hover:bg-[#FA5431]/10 transition-colors">Add</button>
                                    </div>
                                    <div className="bg-transparent border border-white/5 rounded-[20px] p-4 flex flex-col items-center justify-center text-center hover:border-[#FA5431]/30 transition-colors group cursor-pointer shadow-sm">
                                        <img src="https://i.pravatar.cc/150?u=e" className="w-10 h-10 rounded-full object-cover mb-2 border border-white/10" alt="Lisa Wong" />
                                        <span className="text-[12px] font-bold text-zinc-200">Lisa Wong</span>
                                        <span className="text-[10px] text-zinc-500 font-medium mb-3">UX Designer</span>
                                        <button className="w-full py-1.5 rounded-full border border-[#FA5431]/30 text-[#FA5431] text-[10px] font-bold group-hover:bg-[#FA5431]/10 transition-colors">Add</button>
                                    </div>
                                    <div className="bg-transparent border border-white/5 rounded-[20px] p-4 flex flex-col items-center justify-center text-center hover:border-[#FA5431]/30 transition-colors group cursor-pointer shadow-sm">
                                        <img src="https://i.pravatar.cc/150?u=f" className="w-10 h-10 rounded-full object-cover mb-2 border border-white/10" alt="Tom Harris" />
                                        <span className="text-[12px] font-bold text-zinc-200">Tom Harris</span>
                                        <span className="text-[10px] text-zinc-500 font-medium mb-3">Backend Dev</span>
                                        <button className="w-full py-1.5 rounded-full border border-[#FA5431]/30 text-[#FA5431] text-[10px] font-bold group-hover:bg-[#FA5431]/10 transition-colors">Add</button>
                                    </div>
                                    <div className="bg-transparent border border-white/5 rounded-[20px] p-4 flex flex-col items-center justify-center text-center hover:border-[#FA5431]/30 transition-colors group cursor-pointer shadow-sm">
                                        <img src="https://i.pravatar.cc/150?u=g" className="w-10 h-10 rounded-full object-cover mb-2 border border-white/10" alt="Priya Das" />
                                        <span className="text-[12px] font-bold text-zinc-200">Priya Das</span>
                                        <span className="text-[10px] text-zinc-500 font-medium mb-3">QA Engineer</span>
                                        <button className="w-full py-1.5 rounded-full border border-[#FA5431]/30 text-[#FA5431] text-[10px] font-bold group-hover:bg-[#FA5431]/10 transition-colors">Add</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar Outside Card */}
                    <div className="mt-8 flex items-center justify-between w-full mb-10">
                        <button className="text-[13px] font-bold text-zinc-400 hover:text-white transition-colors" onClick={() => window.location.href = '/meetflow/new-meeting'}>
                            Back
                        </button>
                        <span className="text-[11px] font-medium text-zinc-500">Step 2 of 4</span>
                        <button className="bg-[#FA5431] hover:bg-[#E04524] text-white px-8 py-3 rounded-full font-bold text-[13px] transition-all shadow-[0_4px_15px_rgba(250,84,49,0.3)]">
                            Continue
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
}
