"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    Video,
    FileText,
    Users,
    Sparkles,
    MonitorPlay,
    ListTodo,
    Languages,
    Activity,
    Mic,
    Check
} from "lucide-react";

export default function AISettingsPage() {
    const [autoRecord, setAutoRecord] = useState(true);
    const [actionItems, setActionItems] = useState(true);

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
                        <Link href="/meetflow/new-meeting/agenda-notes" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors font-medium text-[13px]">
                            <FileText className="w-4 h-4" /> Agenda &amp; Notes
                        </Link>
                        <Link href="/meetflow/new-meeting/ai-settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 font-bold text-[13px] relative shadow-[0_0_15px_rgba(250,84,49,0.05)]">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#FA5431] rounded-r-full" />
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
                <div className="w-full max-w-[840px] mx-auto px-6 sm:px-8 lg:px-12 py-16 flex flex-col h-full">

                    <h1 className="text-2xl sm:text-3xl font-bold mb-1 tracking-tight">AI &amp; Recording Configuration</h1>
                    <p className="text-[14px] text-zinc-500 font-medium mb-10">Tailor how our AI handles your meeting transcription, summaries, and action items.</p>

                    <div className="flex flex-col gap-6">

                        {/* Auto-enable Recording */}
                        <div className="bg-[#141414] border border-white/5 rounded-[24px] p-6 lg:p-8 flex items-start justify-between gap-6 shadow-sm">
                            <div className="flex flex-col">
                                <h3 className="text-[15px] font-bold text-white flex items-center gap-2 mb-2">
                                    <MonitorPlay className="w-[18px] h-[18px] text-[#FA5431]" /> Auto-enable Recording
                                </h3>
                                <p className="text-[13px] text-zinc-500 font-medium leading-relaxed max-w-[600px]">
                                    Automatically record and transcribe this meeting once it starts. The AI will begin processing the moment the first attendee joins.
                                </p>
                            </div>

                            {/* Toggle */}
                            <button
                                onClick={() => setAutoRecord(!autoRecord)}
                                className={`w-12 h-6 rounded-full relative flex items-center shrink-0 transition-colors px-1 ${autoRecord ? 'bg-[#1A1C30] border border-[#2563EB]/30' : 'bg-zinc-800 border border-white/5'}`}
                            >
                                <div className={`w-[18px] h-[18px] rounded-full absolute transition-all flex items-center justify-center shadow-sm ${autoRecord ? 'right-1 bg-[#2563EB]' : 'left-1 bg-zinc-400'}`}>
                                    {autoRecord && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                                </div>
                            </button>
                        </div>

                        {/* Middle Settings Block */}
                        <div className="bg-[#141414] border border-white/5 rounded-[24px] p-6 lg:p-8 flex flex-col shadow-sm">

                            {/* Summary Detail Slider */}
                            <div className="flex flex-col mb-12">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-[15px] font-bold text-white flex items-center gap-2">
                                        <FileText className="w-[18px] h-[18px] text-[#FA5431]" /> AI Summary Detail
                                    </h3>
                                    <span className="text-[10px] font-bold text-[#FA5431] uppercase tracking-widest">BALANCED</span>
                                </div>

                                <div className="relative w-full px-2">
                                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1.5 bg-white/5 rounded-full" />
                                    <div className="absolute top-1/2 -translate-y-1/2 left-0 w-1/2 h-1.5 bg-[#FA5431] rounded-l-full shadow-[0_0_10px_rgba(250,84,49,0.3)]" />
                                    <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[18px] h-[18px] rounded-full bg-[#FA5431] border-[4px] border-[#141414] shadow-[0_0_8px_rgba(250,84,49,0.6)] cursor-pointer hover:scale-110 transition-transform" />

                                    <div className="flex items-center justify-between mt-6 text-[10px] font-bold text-zinc-600 uppercase tracking-widest px-1">
                                        <span>BRIEF</span>
                                        <span className="text-white">BALANCED</span>
                                        <span>DETAILED</span>
                                    </div>
                                </div>
                            </div>

                            {/* Transcription Accuracy Slider */}
                            <div className="flex flex-col mb-12">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-[15px] font-bold text-white flex items-center gap-2">
                                        <Mic className="w-[18px] h-[18px] text-[#FA5431]" /> Transcription Accuracy
                                    </h3>
                                    <span className="text-[10px] font-bold text-[#FA5431] uppercase tracking-widest">HIGH ACCURACY</span>
                                </div>

                                <div className="relative w-full px-2">
                                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1.5 bg-white/5 rounded-full" />
                                    <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-1.5 bg-[#FA5431] rounded-full shadow-[0_0_10px_rgba(250,84,49,0.3)]" />
                                    <div className="absolute left-full top-1/2 -translate-y-1/2 -translate-x-full w-[18px] h-[18px] rounded-full bg-[#FA5431] border-[4px] border-[#141414] shadow-[0_0_8px_rgba(250,84,49,0.6)] cursor-pointer hover:scale-110 transition-transform" />

                                    <div className="flex items-center justify-between mt-6 px-1">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest leading-tight">STANDARD</span>
                                            <span className="text-[9px] text-zinc-600 font-medium">Faster processing</span>
                                        </div>
                                        <div className="flex flex-col items-end text-right">
                                            <span className="text-[10px] font-bold text-white uppercase tracking-widest leading-tight">HIGH ACCURACY</span>
                                            <span className="text-[9px] text-zinc-500 font-medium">Deep neural processing (longer)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Items Segment */}
                            <div className="flex items-start justify-between gap-6 bg-[#1A1A1A] p-5 lg:p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className="flex flex-col">
                                    <h3 className="text-[14px] font-bold text-white flex items-center gap-2 mb-2">
                                        <ListTodo className="w-4 h-4 text-[#FA5431]" /> Identify Action Items
                                    </h3>
                                    <p className="text-[12px] text-zinc-500 font-medium leading-relaxed">
                                        Smart Extraction: Automatically identify and assign action items from the transcript.
                                    </p>
                                </div>

                                {/* Toggle */}
                                <button
                                    onClick={() => setActionItems(!actionItems)}
                                    className={`w-10 h-[22px] rounded-full relative flex items-center shrink-0 transition-colors px-1 mt-1 ${actionItems ? 'bg-[#1A1C30] border border-[#2563EB]/30' : 'bg-zinc-800 border border-white/5'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full absolute transition-all flex items-center justify-center shadow-sm ${actionItems ? 'right-1 bg-[#2563EB]' : 'left-1 bg-zinc-400'}`}>
                                        {actionItems && <Check className="w-[10px] h-[10px] text-white" strokeWidth={3} />}
                                    </div>
                                </button>
                            </div>

                        </div>

                        {/* Bottom Feature Toggles */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                            <div className="bg-[#141414] border border-white/5 hover:border-white/10 transition-colors rounded-[20px] p-5 flex items-center justify-between cursor-pointer group">
                                <div className="flex items-center gap-3 text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                    <Languages className="w-4 h-4" />
                                    <span className="text-[13px] font-bold">Real-time Translation</span>
                                </div>
                                <span className="bg-white/5 text-zinc-400 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-white/10 group-hover:bg-white/10 transition-colors">BETA</span>
                            </div>

                            <div className="bg-[#141414] border border-white/5 hover:border-white/10 transition-colors rounded-[20px] p-5 flex items-center justify-between cursor-pointer group">
                                <div className="flex items-center gap-3 text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                    <Activity className="w-4 h-4" />
                                    <span className="text-[13px] font-bold">Sentiment Analysis</span>
                                </div>
                                <span className="bg-[#FA5431]/10 text-[#FA5431] text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-[#FA5431]/20 group-hover:bg-[#FA5431]/20 transition-colors">PRO</span>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Action Bar */}
                    <div className="mt-auto flex items-center justify-between w-full pt-10">
                        <Link href="/meetflow/new-meeting/agenda-notes" className="text-[13px] font-bold text-zinc-400 hover:text-white transition-colors">
                            Back
                        </Link>

                        <button className="bg-[#FA5431] hover:bg-[#E04524] text-white px-8 py-3.5 rounded-full font-bold text-[13px] transition-all shadow-[0_4px_15px_rgba(250,84,49,0.3)]">
                            Save &amp; Continue
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
}
