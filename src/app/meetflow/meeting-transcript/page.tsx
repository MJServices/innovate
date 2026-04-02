"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    Download,
    Check,
    X,
    File,
    AlignJustify,
    MonitorPlay
} from "lucide-react";

export default function MeetingTranscriptPage() {
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [selectedFormat, setSelectedFormat] = useState<string>('PDF');
    const [exportOptions, setExportOptions] = useState({
        aiHighlights: true,
        timestamps: true,
        speakerNames: true
    });

    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500/30 flex justify-center">

            <div className="max-w-[1040px] w-full pt-16 px-6 lg:px-8 pb-10 flex flex-col">

                {/* Top Nav Path */}
                <div className="flex items-center text-[12px] font-medium text-zinc-400 mb-8">
                    <Link href="/meetflow/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
                    <span className="mx-2">&gt;</span>
                    <span className="text-white">Meeting Transcript</span>
                </div>

                {/* Tabs & Export Button */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-1 bg-[#141414] p-1.5 rounded-full border border-white/5">
                        <button className="px-6 py-2 rounded-full bg-[#FA5431] text-white text-[12px] font-bold tracking-wide shadow-[0_4px_15px_rgba(250,84,49,0.3)]">
                            Transcript
                        </button>
                        <Link href="/meetflow/meeting-summary" className="px-6 py-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 text-[12px] font-semibold transition-colors">
                            Summary
                        </Link>
                        <Link href="/meetflow/action-items" className="px-6 py-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 text-[12px] font-semibold transition-colors">
                            Action Items
                        </Link>
                    </div>

                    <button
                        onClick={() => setIsExportModalOpen(true)}
                        className="h-10 px-6 bg-[#FA5431] hover:bg-[#E04524] transition-colors rounded-full text-white text-[12px] font-bold shadow-[0_4px_20px_rgba(250,84,49,0.3)] flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0 duration-200"
                    >
                        <Download className="w-3.5 h-3.5" />
                        Export
                    </button>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-start">

                    {/* Left Column (Transcript List) */}
                    <div className="flex flex-col gap-4">

                        {/* Message 1 */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex gap-4">
                            <img src="https://i.pravatar.cc/150?img=5" alt="Sarah Chen" className="w-9 h-9 rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center gap-3">
                                    <span className="text-[14px] font-bold text-white">Sarah Chen</span>
                                    <span className="text-[11px] text-zinc-500 font-bold tracking-wider">00:00</span>
                                </div>
                                <p className="text-[13px] text-zinc-400 leading-relaxed font-medium pr-10">
                                    Alright everyone, let's dive into the Q1 roadmap review. We've got a lot of ground<br />
                                    to cover, specifically around the new AI-driven analytics module and how we're<br />
                                    scaling our infrastructure to handle the projected traffic growth.
                                </p>
                            </div>
                        </div>

                        {/* Message 2: KEY MOMENT */}
                        <div className="bg-[#102036] border border-[#3B82F6]/20 rounded-2xl p-6 flex gap-4 relative overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.05)]">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#3B82F6]"></div>
                            <img src="https://i.pravatar.cc/150?img=11" alt="James Miller" className="w-9 h-9 rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[14px] font-bold text-white">James Miller</span>
                                        <span className="text-[11px] text-zinc-500 font-bold tracking-wider">04:12</span>
                                    </div>
                                    <span className="bg-[#3B82F6] text-white px-2.5 py-1 rounded text-[9px] font-bold tracking-widest uppercase shadow-[0_0_10px_rgba(59,130,246,0.3)]">KEY MOMENT</span>
                                </div>
                                <p className="text-[13px] text-[#3B82F6]/90 leading-relaxed font-medium pr-10">
                                    The primary concern from the engineering side is the latency on the vector<br />
                                    database. If we're going to support real-time querying for the 'MeetFlow<br />
                                    Insights' feature, we need to ensure our indexing is optimized before the<br />
                                    beta launch in February.
                                </p>
                            </div>
                        </div>

                        {/* Message 3 */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex gap-4">
                            <img src="https://i.pravatar.cc/150?img=5" alt="Sarah Chen" className="w-9 h-9 rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center gap-3">
                                    <span className="text-[14px] font-bold text-white">Sarah Chen</span>
                                    <span className="text-[11px] text-zinc-500 font-bold tracking-wider">05:10</span>
                                </div>
                                <p className="text-[13px] text-zinc-400 leading-relaxed font-medium pr-10">
                                    That's a fair point, James. What's the current ETA on the optimization sprint?
                                </p>
                            </div>
                        </div>

                        {/* Message 4: DECISION */}
                        <div className="bg-[#0D2115] border border-[#10B981]/20 rounded-2xl p-6 flex gap-4 relative overflow-hidden shadow-[0_0_20px_rgba(16,185,129,0.05)]">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#10B981]"></div>
                            <img src="https://i.pravatar.cc/150?img=11" alt="James Miller" className="w-9 h-9 rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[14px] font-bold text-white">James Miller</span>
                                        <span className="text-[11px] text-zinc-500 font-bold tracking-wider">06:45</span>
                                    </div>
                                    <span className="bg-[#10B981] text-white px-2.5 py-1 rounded text-[9px] font-bold tracking-widest uppercase shadow-[0_0_10px_rgba(16,185,129,0.3)]">DECISIONS</span>
                                </div>
                                <p className="text-[13px] text-[#10B981]/90 leading-relaxed font-medium pr-10">
                                    We've decided to move the vector indexing task up to Sprint 3. This means<br />
                                    we'll delay the UI polish for the admin dashboard by one week to<br />
                                    compensate.
                                </p>
                            </div>
                        </div>

                        {/* Message 5: ACTION ITEM */}
                        <div className="bg-[#2B1B13] border border-[#FA5431]/20 rounded-2xl p-6 flex gap-4 relative overflow-hidden shadow-[0_0_20px_rgba(250,84,49,0.05)]">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FA5431]"></div>
                            <img src="https://i.pravatar.cc/150?img=5" alt="Sarah Chen" className="w-9 h-9 rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[14px] font-bold text-white">Sarah Chen</span>
                                        <span className="text-[11px] text-zinc-500 font-bold tracking-wider">10:52</span>
                                    </div>
                                    <span className="bg-[#FA5431] text-white px-2.5 py-1 rounded text-[9px] font-bold tracking-widest uppercase shadow-[0_0_10px_rgba(250,84,49,0.3)]">ACTION ITEM</span>
                                </div>
                                <p className="text-[13px] text-[#FA5431]/90 leading-relaxed font-medium pr-10">
                                    Okay, so the action item here is for me to sync with the marketing team on<br />
                                    the new timeline. I'll need to update the launch collateral to reflect the<br />
                                    February beta window.
                                </p>
                            </div>
                        </div>

                        {/* Message 6 */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex gap-4">
                            <img src="https://i.pravatar.cc/150?img=9" alt="Marcus Reed" className="w-9 h-9 rounded-full object-cover shrink-0" />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center gap-3">
                                    <span className="text-[14px] font-bold text-white">Marcus Reed</span>
                                    <span className="text-[11px] text-zinc-500 font-bold tracking-wider">15:20</span>
                                </div>
                                <p className="text-[13px] text-zinc-400 leading-relaxed font-medium pr-10">
                                    From a design perspective, we're focusing on the multi-modal interaction. Users<br />
                                    should be able to toggle between the text summary and the visual roadmap with<br />
                                    zero friction. I'll have the high-fidelity prototype ready by next Tuesday.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Right Column (JUMP TO MOMENT, SPEAKER PARTICIPATION) */}
                    <div className="flex flex-col gap-8">

                        {/* Jump To Moment */}
                        <div className="flex flex-col gap-5">
                            <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">JUMP TO MOMENT</h3>

                            <div className="flex flex-col gap-2.5">
                                {/* Moment 1 */}
                                <div className="flex gap-4 cursor-pointer hover:bg-white/5 p-2.5 rounded-xl transition-colors">
                                    <span className="text-[#FA5431] text-[12px] font-bold mt-0.5 w-[36px]">00:00</span>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-white text-[13px] font-bold">Introduction</span>
                                        <span className="text-zinc-500 text-[11px] font-medium">Sarah Chen</span>
                                    </div>
                                </div>

                                {/* Moment 2 (Active/Blue) */}
                                <div className="flex gap-4 cursor-pointer bg-[#3B82F6]/10 p-2.5 rounded-xl transition-colors border border-[#3B82F6]/20 shadow-[0_0_15px_rgba(59,130,246,0.05)]">
                                    <span className="text-[#3B82F6] text-[12px] font-bold mt-0.5 w-[36px]">04:12</span>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[#3B82F6] text-[13px] font-bold">Vector DB Latency</span>
                                        <span className="text-[#3B82F6]/70 text-[11px] font-medium">James Miller</span>
                                    </div>
                                </div>

                                {/* Moment 3 */}
                                <div className="flex gap-4 cursor-pointer hover:bg-white/5 p-2.5 rounded-xl transition-colors">
                                    <span className="text-zinc-500 text-[12px] font-bold mt-0.5 w-[36px]">12:30</span>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-white text-[13px] font-bold">Timeline Sync</span>
                                        <span className="text-zinc-500 text-[11px] font-medium">Sarah Chen</span>
                                    </div>
                                </div>

                                {/* Moment 4 */}
                                <div className="flex gap-4 cursor-pointer hover:bg-white/5 p-2.5 rounded-xl transition-colors">
                                    <span className="text-zinc-500 text-[12px] font-bold mt-0.5 w-[36px]">25:40</span>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-white text-[13px] font-bold">Budget Review</span>
                                        <span className="text-zinc-500 text-[11px] font-medium">Marcus Reed</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Speaker Participation */}
                        <div className="flex flex-col gap-6 pt-6 border-t border-white/5">
                            <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">SPEAKER PARTICIPATION</h3>

                            <div className="flex flex-col gap-5">
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[12px] text-zinc-300 font-bold">Sarah Chen</span>
                                            <span className="text-[10px] text-zinc-500 font-bold">42%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#10B981] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" style={{ width: '42%' }}></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[12px] text-zinc-300 font-bold">James Miller</span>
                                            <span className="text-[10px] text-zinc-500 font-bold">38%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#FA5431] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)]" style={{ width: '38%' }}></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[12px] text-zinc-300 font-bold">Marcus Reed</span>
                                            <span className="text-[10px] text-zinc-500 font-bold">15%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#3B82F6] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: '15%' }}></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[12px] text-zinc-300 font-bold">Others</span>
                                            <span className="text-[10px] text-zinc-500 font-bold">5%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
                                            <div className="h-full bg-zinc-600 rounded-full" style={{ width: '5%' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Summary Insight */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-xl mt-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FA5431]/5 rounded-full blur-[40px] -mr-10 -mt-10 pointer-events-none"></div>
                            <div className="flex items-center gap-2 mb-3.5 relative">
                                <span className="text-[14px] font-bold text-white flex items-center gap-2">
                                    🌟 AI Summary Insight
                                </span>
                            </div>
                            <p className="text-[12px] font-medium text-zinc-400 leading-relaxed mb-6 relative">
                                The team spent 18 mins on discussing vector DB latency, which is 25% more than the Q3 review.
                            </p>
                            <button className="w-full h-9 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors border border-white/10 rounded-xl text-white text-[12px] font-semibold relative z-10">
                                View Detailed Analytics
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* Export Modal Overlay */}
            {isExportModalOpen && (
                <div className="fixed inset-0 z-50 bg-[#0A0A0B]/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-[460px] bg-[#141414] border border-white/10 rounded-[20px] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden">

                        {/* Modal Header */}
                        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                            <h2 className="text-[16px] font-bold text-white">Export Transcript</h2>
                            <button
                                onClick={() => setIsExportModalOpen(false)}
                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 flex flex-col gap-6">

                            {/* Format Selection */}
                            <div className="flex flex-col gap-3">
                                <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">SELECT FORMAT</span>

                                <div className="flex flex-col gap-2">
                                    {/* Format: PDF */}
                                    <div
                                        onClick={() => setSelectedFormat('PDF')}
                                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${selectedFormat === 'PDF' ? 'border-[#FA5431]/30 bg-[#FA5431]/5' : 'border-white/5 bg-[#1A1A1A] hover:bg-[#202020] hover:border-white/10'}`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-[10px] bg-[#FA5431]/10 flex items-center justify-center border border-[#FA5431]/20 shrink-0">
                                                <span className="text-[14px] font-bold text-[#FA5431]">PDF</span>
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[13px] font-bold text-white">PDF</span>
                                                <span className="text-[11px] text-zinc-400 font-medium h-[16px]">Best for sharing with stakeholders</span>
                                            </div>
                                        </div>
                                        {selectedFormat === 'PDF' && (
                                            <div className="w-5 h-5 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_8px_rgba(250,84,49,0.4)]">
                                                <Check className="w-3 h-3 text-white" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Format: Word */}
                                    <div
                                        onClick={() => setSelectedFormat('DOCX')}
                                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${selectedFormat === 'DOCX' ? 'border-[#FA5431]/30 bg-[#FA5431]/5' : 'border-white/5 bg-[#1A1A1A] hover:bg-[#202020] hover:border-white/10'}`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-[10px] bg-[#3B82F6]/10 flex items-center justify-center border border-[#3B82F6]/20 shrink-0">
                                                <File className="w-5 h-5 text-[#3B82F6]" />
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[13px] font-bold text-white">Word (DOCX)</span>
                                                <span className="text-[11px] text-zinc-400 font-medium h-[16px]">Best for editing</span>
                                            </div>
                                        </div>
                                        {selectedFormat === 'DOCX' && (
                                            <div className="w-5 h-5 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_8px_rgba(250,84,49,0.4)]">
                                                <Check className="w-3 h-3 text-white" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Format: Plain Text */}
                                    <div
                                        onClick={() => setSelectedFormat('TXT')}
                                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${selectedFormat === 'TXT' ? 'border-[#FA5431]/30 bg-[#FA5431]/5' : 'border-white/5 bg-[#1A1A1A] hover:bg-[#202020] hover:border-white/10'}`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-[10px] bg-zinc-500/10 flex items-center justify-center border border-zinc-500/20 shrink-0">
                                                <AlignJustify className="w-5 h-5 text-zinc-400" />
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[13px] font-bold text-white">Plain Text (TXT)</span>
                                                <span className="text-[11px] text-zinc-400 font-medium h-[16px]">Clean and simple</span>
                                            </div>
                                        </div>
                                        {selectedFormat === 'TXT' && (
                                            <div className="w-5 h-5 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_8px_rgba(250,84,49,0.4)]">
                                                <Check className="w-3 h-3 text-white" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Format: Subtitles */}
                                    <div
                                        onClick={() => setSelectedFormat('SRT')}
                                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${selectedFormat === 'SRT' ? 'border-[#FA5431]/30 bg-[#FA5431]/5' : 'border-white/5 bg-[#1A1A1A] hover:bg-[#202020] hover:border-white/10'}`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-[10px] bg-[#A855F7]/10 flex items-center justify-center border border-[#A855F7]/20 shrink-0">
                                                <MonitorPlay className="w-5 h-5 text-[#A855F7]" />
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[13px] font-bold text-white">Subtitles (SRT)</span>
                                                <span className="text-[11px] text-zinc-400 font-medium h-[16px]">For video playback</span>
                                            </div>
                                        </div>
                                        {selectedFormat === 'SRT' && (
                                            <div className="w-5 h-5 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_8px_rgba(250,84,49,0.4)]">
                                                <Check className="w-3 h-3 text-white" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Options */}
                            <div className="flex flex-col gap-3">
                                <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">OPTIONS</span>

                                <div className="flex flex-col gap-3">
                                    <label
                                        className="flex items-center gap-3 cursor-pointer group"
                                        onClick={() => setExportOptions(prev => ({ ...prev, aiHighlights: !prev.aiHighlights }))}
                                    >
                                        <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${exportOptions.aiHighlights ? 'bg-[#FA5431] border-[#FA5431]' : 'bg-transparent border-zinc-600 group-hover:border-zinc-500'}`}>
                                            {exportOptions.aiHighlights && <Check className="w-3 h-3 text-white" />}
                                        </div>
                                        <span className={`text-[13px] font-medium transition-colors ${exportOptions.aiHighlights ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>Include AI Highlights</span>
                                    </label>

                                    <label
                                        className="flex items-center gap-3 cursor-pointer group"
                                        onClick={() => setExportOptions(prev => ({ ...prev, timestamps: !prev.timestamps }))}
                                    >
                                        <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${exportOptions.timestamps ? 'bg-[#FA5431] border-[#FA5431]' : 'bg-transparent border-zinc-600 group-hover:border-zinc-500'}`}>
                                            {exportOptions.timestamps && <Check className="w-3 h-3 text-white" />}
                                        </div>
                                        <span className={`text-[13px] font-medium transition-colors ${exportOptions.timestamps ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>Include Timestamps</span>
                                    </label>

                                    <label
                                        className="flex items-center gap-3 cursor-pointer group"
                                        onClick={() => setExportOptions(prev => ({ ...prev, speakerNames: !prev.speakerNames }))}
                                    >
                                        <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${exportOptions.speakerNames ? 'bg-[#FA5431] border-[#FA5431]' : 'bg-transparent border-zinc-600 group-hover:border-zinc-500'}`}>
                                            {exportOptions.speakerNames && <Check className="w-3 h-3 text-white" />}
                                        </div>
                                        <span className={`text-[13px] font-medium transition-colors ${exportOptions.speakerNames ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>Include Speaker Names</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-4 border-t border-white/5 flex items-center gap-3 justify-end shrink-0 bg-[#0A0A0B]">
                            <button
                                onClick={() => setIsExportModalOpen(false)}
                                className="h-10 px-6 bg-transparent text-white text-[13px] font-semibold hover:bg-white/5 rounded-full transition-colors"
                            >
                                Cancel
                            </button>
                            <Link
                                href="/meetflow/dashboard"
                                className="h-10 px-6 bg-[#FA5431] hover:bg-[#E04524] transition-colors rounded-full text-white text-[13px] font-bold shadow-[0_4px_15px_rgba(250,84,49,0.3)] flex items-center justify-center"
                            >
                                Download
                            </Link>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
