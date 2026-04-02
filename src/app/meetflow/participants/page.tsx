"use client";

import React from "react";
import {
    Settings, LayoutGrid, Mic, Video, Upload,
    Paperclip, Activity, MicOff, Search, ChevronDown
} from "lucide-react";
import Link from 'next/link';

export default function ParticipantsPage() {
    return (
        <div className="flex h-screen w-full bg-[#0A0A0B] text-white font-sans flex-col overflow-hidden selection:bg-[#FA5431]/30">
            {/* Top Navigation Bar */}
            <nav className="flex items-center justify-between px-6 h-[72px] border-b border-white/5 bg-[#0A0A0B] shrink-0">
                <div className="flex items-center gap-6 py-2">
                    {/* Logo & Product Name */}
                    <Link href="/meetflow/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 md:w-7 md:h-7 bg-[#FA5431] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.2)]">
                            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                            </svg>
                        </div>
                        <h1 className="text-lg font-bold tracking-tight hidden sm:block">MeetFlow</h1>
                    </Link>

                    {/* Divider vertical */}
                    <div className="hidden md:block w-[1px] h-5 bg-white/10 mx-2"></div>

                    {/* Meeting Title */}
                    <h2 className="text-sm font-medium text-zinc-400">Q3 Strategy Alignment Sync</h2>
                </div>

                <div className="flex items-center gap-4">
                    {/* Recording Tag */}
                    <div className="flex items-center gap-2 bg-[#FA5431]/10 border border-[#FA5431]/20 px-3 py-1.5 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-[#FA5431] animate-pulse"></div>
                        <span className="text-[10px] font-bold text-[#FA5431] tracking-widest uppercase">RECORDING</span>
                    </div>

                    {/* Timer */}
                    <div className="flex items-center gap-2 px-2">
                        <span className="text-xs font-bold text-zinc-300 font-mono tracking-wider">00:45:32</span>
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <div className="flex flex-1 overflow-hidden min-h-0 relative">

                {/* Left Sidebar Pane */}
                <aside className="w-[320px] lg:w-[340px] flex flex-col bg-[#0A0A0B] border-r border-white/5 shrink-0 z-10 overflow-hidden relative">

                    {/* Gradient separator in background (subtle) */}
                    <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-white/0 via-white/5 to-white/0 hidden"></div>

                    {/* Tabs Header */}
                    <div className="flex items-center border-b border-white/5 h-[56px] shrink-0">
                        <button className="flex-1 h-full text-[11px] font-bold text-white tracking-widest uppercase border-b-2 border-[#FA5431] bg-[#FA5431]/5 transition-colors">
                            Participants
                        </button>
                        <button className="flex-1 h-full text-[11px] font-bold text-zinc-500 hover:text-white tracking-widest uppercase border-b-2 border-transparent transition-colors">
                            AI Insights
                        </button>
                    </div>

                    {/* Scrollable List Column */}
                    <div className="flex-1 overflow-y-auto hide-scrollbar p-5 flex flex-col gap-6 w-full">

                        {/* SPEAKING BLOCK */}
                        <div className="flex flex-col gap-3">
                            <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Speaking</span>

                            <div className="bg-[#1C1613] border border-[#FA5431]/20 rounded-xl p-3 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full border-[2px] border-[#FA5431] shrink-0 overflow-hidden p-[2px] relative">
                                    <div className="w-full h-full rounded-full overflow-hidden bg-zinc-800">
                                        <img src="https://i.pravatar.cc/150?u=4" className="w-full h-full object-cover" alt="Sarah Chen" />
                                    </div>
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#FA5431] rounded-full border-2 border-[#1C1613] flex items-center justify-center hidden"></div>
                                </div>

                                <div className="flex flex-col flex-1 pl-1">
                                    <h4 className="text-xs font-bold text-white leading-tight">Sarah Chen <span className="text-zinc-500 font-medium">(You)</span></h4>
                                    <p className="text-[10px] text-[#FA5431] font-semibold tracking-wide">Active Speaker</p>
                                </div>

                                <Activity className="w-4 h-4 text-[#FA5431] shrink-0 mr-1" />
                            </div>
                        </div>

                        {/* WAITING BLOCK */}
                        <div className="flex flex-col gap-3">
                            <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Waiting (2)</span>

                            {/* Waiter 1 */}
                            <div className="p-3 flex items-center gap-3 hover:bg-white/5 rounded-xl transition-colors cursor-pointer group">
                                <div className="w-9 h-9 rounded-full shrink-0 overflow-hidden border border-white/5">
                                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-full h-full object-cover" alt="Alex Rivera" />
                                </div>
                                <div className="flex flex-col flex-1 pl-1">
                                    <h4 className="text-[11px] font-bold text-zinc-300 group-hover:text-white transition-colors">Alex Rivera</h4>
                                </div>
                                <MicOff className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors shrink-0 mr-1" />
                            </div>

                            {/* Waiter 2 */}
                            <div className="p-3 flex items-center gap-3 hover:bg-white/5 rounded-xl transition-colors cursor-pointer group">
                                <div className="w-9 h-9 rounded-full shrink-0 overflow-hidden border border-white/5">
                                    <img src="https://i.pravatar.cc/150?u=5" className="w-full h-full object-cover" alt="Jordan Smith" />
                                </div>
                                <div className="flex flex-col flex-1 pl-1">
                                    <h4 className="text-[11px] font-bold text-zinc-300 group-hover:text-white transition-colors">Jordan Smith</h4>
                                </div>
                                <MicOff className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors shrink-0 mr-1" />
                            </div>
                        </div>

                        {/* DETECTED DECISIONS BLOCK */}
                        <div className="flex flex-col gap-3 mt-4">
                            <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Detected Decisions</span>

                            <div className="bg-[#111113] border border-[#FA5431]/20 rounded-xl p-4 cursor-pointer hover:bg-[#FA5431]/5 transition-colors group">
                                <p className="text-[11px] leading-relaxed text-zinc-300 font-medium mb-3 italic">
                                    &quot;Finalize the Q4 marketing budget by EOD Friday.&quot;
                                </p>
                                <div className="inline-block px-1.5 py-[2px] border border-[#FA5431]/30 bg-[#FA5431]/10 rounded font-bold text-[8px] text-[#FA5431] uppercase tracking-wider">
                                    Decision
                                </div>
                            </div>
                        </div>

                    </div>
                </aside>

                {/* Main Video View Workspace */}
                <main className="flex-1 flex flex-col bg-[#0A0A0B] relative overflow-hidden">

                    {/* The Active Speaker Center View */}
                    <div className="flex-1 w-full h-full flex items-center justify-center p-6 sm:p-10 lg:p-16 relative overflow-hidden">

                        {/* Huge Orange Ring Background Decorative Glows */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full bg-[#FA5431] opacity-[0.03] blur-[100px] pointer-events-none"></div>

                        {/* Center Ring Display Wrapper */}
                        <div className="flex flex-col items-center justify-center -mt-16 sm:-mt-24">

                            {/* Layered Rings Avatar Container */}
                            <div className="relative w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] md:w-[280px] md:h-[280px] flex items-center justify-center group mb-6">

                                {/* Outer Thin Grey Ring */}
                                <div className="absolute inset-0 rounded-full border border-zinc-800 scale-110 opacity-50 group-hover:scale-[1.15] transition-transform duration-700 ease-out"></div>
                                {/* Outer Thick Orange Ring */}
                                <div className="absolute inset-1 sm:inset-3 rounded-full border-[1.5px] border-[#FA5431] shadow-[0_0_30px_rgba(250,84,49,0.2)]"></div>
                                {/* Inner Dark Padding Ring */}
                                <div className="absolute inset-4 sm:inset-6 rounded-full bg-[#0A0A0B]"></div>
                                {/* Center Image Circle */}
                                <div className="absolute inset-5 sm:inset-7 rounded-full overflow-hidden border-[1px] border-white/5 opacity-90 group-hover:opacity-100 transition-opacity duration-500 z-10">
                                    <img src="https://i.pravatar.cc/300?u=4" className="w-full h-full object-cover scale-110" alt="Sarah Chen Speaking" />
                                </div>

                                {/* Simulated Audio Ripple */}
                                <div className="absolute inset-0 rounded-full bg-[#FA5431] opacity-0 group-hover:animate-ping z-0 pointer-events-none" style={{ animationDuration: '3s' }}></div>
                            </div>

                            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">Sarah Chen</h3>
                        </div>

                    </div>

                    {/* Draggable Live Transcript Container at Bottom Center */}
                    <div className="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 w-full max-w-[500px] md:max-w-[640px] lg:max-w-[700px] bg-[#111113]/95 backdrop-blur-md border border-white/10 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex flex-col z-20 overflow-hidden mx-4 pb-1">

                        {/* Transcript Header */}
                        <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">Live Transcript</span>
                            <ChevronDown className="w-4 h-4 text-zinc-600 hover:text-white cursor-pointer transition-colors" />
                        </div>

                        {/* Transcript Entries */}
                        <div className="flex flex-col gap-4 p-5 max-h-[220px] overflow-y-auto hide-scrollbar">

                            <div className="flex gap-4">
                                <span className="text-[11px] font-bold text-zinc-500 tracking-wider shrink-0 w-11 pt-0.5">14:02</span>
                                <div className="flex flex-col gap-0.5 flex-1">
                                    <div className="text-[12px]">
                                        <span className="font-bold text-zinc-100 mr-2">Jordan Smith:</span>
                                        <span className="font-medium text-zinc-400 leading-relaxed">I think we need to focus on the conversion rates in the checkout funnel before we scale the ads.</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <span className="text-[11px] font-bold text-[#FA5431] tracking-wider shrink-0 w-11 pt-0.5">14:03</span>
                                <div className="flex flex-col gap-1.5 flex-1 relative">
                                    <div className="text-[12px] leading-relaxed relative pr-20">
                                        <span className="font-bold text-zinc-100 mr-2">Sarah Chen:</span>
                                        <span className="font-medium text-zinc-400">Agreed. Let&apos;s </span>
                                        <span className="font-bold text-[#FA5431] relative">
                                            schedule a deep dive session for tomorrow at 10 AM
                                            <div className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#FA5431]/30 border-b border-[#FA5431]/20 border-dashed"></div>
                                        </span>
                                        <span className="font-medium text-zinc-400"> to review the analytics.</span>
                                    </div>

                                    {/* Action Item Floating Pill on right layout. In Figma it's embedded near the edge */}
                                    <div className="absolute right-0 top-0.5 bg-[#FA5431]/10 border border-[#FA5431] px-2 py-1 rounded-md">
                                        <span className="text-[8px] font-extrabold text-[#FA5431] tracking-widest uppercase">Action Item</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>


                    {/* Bottom Bottom Floating View Controls & Actions */}
                    <div className="absolute bottom-0 w-full h-20 sm:h-24 px-6 flex items-center justify-between border-t border-white/5 bg-[#0A0A0B]/80 backdrop-blur-lg z-30">

                        {/* Left corner view tweaks */}
                        <div className="flex items-center gap-3">
                            <button className="w-[42px] h-[42px] rounded-2xl border border-white/10 hover:border-white/20 bg-[#18181A] text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer">
                                <Settings className="w-[18px] h-[18px]" />
                            </button>
                            <button className="w-[42px] h-[42px] rounded-2xl border border-white/10 hover:border-white/20 bg-[#18181A] text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer hidden sm:flex">
                                <LayoutGrid className="w-[18px] h-[18px]" />
                            </button>
                        </div>

                        {/* Center specific call controls */}
                        <div className="flex items-center gap-2 sm:gap-3 absolute left-1/2 -translate-x-1/2">
                            <button className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/10 hover:border-white/20 bg-[#18181A] text-white flex items-center justify-center transition-all sm:-ml-8 md:ml-0">
                                <Mic className="w-[18px] h-[18px]" />
                            </button>
                            <button className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/10 hover:border-white/20 bg-[#18181A] text-white flex items-center justify-center transition-all">
                                <Video className="w-[18px] h-[18px]" />
                            </button>
                            <button className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full shadow-[0_8px_20px_rgba(250,84,49,0.3)] bg-[#FA5431] hover:bg-[#FF6B4A] text-white flex items-center justify-center transition-all hover:-translate-y-1 z-10 px-0 mx-0.5 sm:mx-1">
                                <Upload className="w-5 h-5 ml-0.5 mb-0.5" />
                            </button>
                            <button className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/10 hover:border-white/20 bg-[#18181A] text-white flex items-center justify-center transition-all hidden sm:flex">
                                <Paperclip className="w-[18px] h-[18px]" />
                            </button>

                            <button className="h-10 sm:h-12 px-5 sm:px-7 rounded-full bg-[#E53E3E] hover:bg-[#FC8181] text-white text-[11px] sm:text-xs font-bold transition-all sm:ml-4 shadow-lg active:scale-95 whitespace-nowrap">
                                LEAVE MEETING
                            </button>
                        </div>

                        {/* Right quick participants corner */}
                        <div className="hidden md:flex items-center">
                            <div className="flex -space-x-3 hover:scale-105 transition-transform cursor-pointer">
                                <div className="w-10 h-10 rounded-full border-[3px] border-[#0A0A0B] bg-zinc-800 overflow-hidden relative z-30">
                                    <img src="https://i.pravatar.cc/150?u=4" className="w-full h-full object-cover" />
                                </div>
                                <div className="w-10 h-10 rounded-full border-[3px] border-[#0A0A0B] bg-zinc-800 overflow-hidden relative z-20">
                                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-full h-full object-cover" />
                                </div>
                                <div className="w-10 h-10 rounded-full border-[3px] border-[#0A0A0B] bg-zinc-800 overflow-hidden relative z-10">
                                    <img src="https://i.pravatar.cc/150?u=5" className="w-full h-full object-cover" />
                                </div>
                                <div className="w-10 h-10 rounded-full border-[3px] border-[#0A0A0B] bg-[#1C1613] text-[#FA5431] flex items-center justify-center text-[10px] font-bold shadow-sm relative z-0 pl-1">
                                    +2
                                </div>
                            </div>
                        </div>

                    </div>
                </main>
            </div>

        </div>
    );
}
