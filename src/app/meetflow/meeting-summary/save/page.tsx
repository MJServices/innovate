"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    Calendar,
    Clock,
    Users,
    Download,
    FileText,
    Check,
    X,
    File,
    AlignJustify,
    MonitorPlay
} from "lucide-react";

export default function ApprovedAndSavePage() {
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [selectedFormat, setSelectedFormat] = useState<string>('PDF');
    const [exportOptions, setExportOptions] = useState({
        aiHighlights: true,
        timestamps: true,
        speakerNames: true
    });

    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500/30 flex flex-col items-center">

            <div className="max-w-[1040px] w-full pt-16 px-6 lg:px-8 pb-10">
                {/* Header Bar */}
                <div className="flex justify-between items-start mb-12">
                    {/* Left Header Info */}
                    <div>
                        <h3 className="text-[#FA5431] text-[10px] font-bold tracking-[0.2em] uppercase mb-4 opacity-90">
                            FINAL SUMMARY
                        </h3>
                        <h1 className="text-[32px] font-bold text-white tracking-tight mb-4">
                            Product Sync - Week 42
                        </h1>
                        <div className="flex items-center gap-5 text-zinc-400 text-[12px] font-medium tracking-wide">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                                <span>October 20, 2023</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                <span>45 minutes</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5 text-zinc-500" />
                                <span>8 Participants</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Header Buttons */}
                    <div className="flex items-center gap-3 mt-4">
                        <Link
                            href="/meetflow/meeting-transcript"
                            className="h-10 px-5 flex items-center justify-center bg-transparent border border-white/10 hover:bg-white/5 transition-colors rounded-full text-zinc-300 text-[12px] font-semibold"
                        >
                            View Full Transcript
                        </Link>
                        <button
                            onClick={() => setIsExportModalOpen(true)}
                            className="h-10 px-6 bg-[#FA5431] hover:bg-[#E04524] transition-colors rounded-full text-white text-[12px] font-bold shadow-[0_4px_20px_rgba(250,84,49,0.3)] flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0 duration-200"
                        >
                            <Download className="w-3.5 h-3.5" />
                            Export
                        </button>
                    </div>
                </div>

                {/* Grid Content */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
                    {/* Left Column */}
                    <div className="flex flex-col gap-6">

                        {/* Executive Summary */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <div className="flex items-center gap-3 mb-6">
                                <FileText className="w-4 h-4 text-[#FA5431]" />
                                <h2 className="text-[16px] font-bold text-white">Executive Summary</h2>
                            </div>
                            <div className="flex flex-col">
                                <p className="text-[14px] text-zinc-400 leading-relaxed font-normal">
                                    The team aligned on the Q4 roadmap priorities, focusing specifically on the upcoming mobile app overhauls. Key discussions centered on the trade-offs between performance optimization and UI refreshes. We reached a consensus to prioritize backend refactorings in the first two sprints to ensure long-term scalability. Engagement was high, with significant contributions from the engineering and design teams regarding the API documentation updates.
                                </p>
                            </div>
                        </div>

                        {/* Key Decisions */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <h2 className="text-[16px] font-bold text-white mb-6">Key Decisions</h2>

                            <div className="flex flex-col gap-3">
                                {/* Item 1 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/10 transition-colors">
                                    <div className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                                        <Check className="w-3 h-3 text-white" />
                                    </div>
                                    <span className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        Adopt the 'Performance-First' architectural approach for the Mobile 2.0 release.
                                    </span>
                                </div>
                                {/* Item 2 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/10 transition-colors">
                                    <div className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                                        <Check className="w-3 h-3 text-white" />
                                    </div>
                                    <span className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        Approve the budget for the new CRM integration partner.
                                    </span>
                                </div>
                                {/* Item 3 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/10 transition-colors">
                                    <div className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                                        <Check className="w-3 h-3 text-white" />
                                    </div>
                                    <span className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        Shift the project launch date by two weeks to accommodate comprehensive beta testing.
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Action Items */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <h2 className="text-[16px] font-bold text-white mb-6">Action Items</h2>

                            <div className="w-full">
                                {/* Header Row */}
                                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr] items-center gap-4 border-b border-white/5 pb-4 mb-4">
                                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">TASK</span>
                                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-2">OWNER</span>
                                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">DUE DATE</span>
                                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">PRIORITY</span>
                                </div>

                                {/* Row 1 */}
                                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr] items-center gap-4 py-3 border-b border-white/[0.02]">
                                    <span className="text-[13px] text-zinc-300 font-medium">Finalize Mobile 2.0 Wireframes</span>
                                    <div className="flex items-center gap-2 pl-2">
                                        <img src="https://i.pravatar.cc/150?img=5" alt="Sarah Chen" className="w-6 h-6 rounded-full object-cover" />
                                        <span className="text-[12px] text-zinc-400 font-medium">Sarah Chen</span>
                                    </div>
                                    <span className="text-[12px] text-zinc-400 font-medium whitespace-nowrap">Oct 25</span>
                                    <div>
                                        <span className="inline-flex items-center justify-center bg-red-500/10 text-red-500 border border-red-500/20 text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                                            HIGH
                                        </span>
                                    </div>
                                </div>

                                {/* Row 2 */}
                                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr] items-center gap-4 py-3 border-b border-white/[0.02]">
                                    <span className="text-[13px] text-zinc-300 font-medium">API Documentation Review</span>
                                    <div className="flex items-center gap-2 pl-2">
                                        <img src="https://i.pravatar.cc/150?img=11" alt="Marcus J." className="w-6 h-6 rounded-full object-cover" />
                                        <span className="text-[12px] text-zinc-400 font-medium">Marcus J.</span>
                                    </div>
                                    <span className="text-[12px] text-zinc-400 font-medium whitespace-nowrap">Oct 28</span>
                                    <div>
                                        <span className="inline-flex items-center justify-center bg-orange-500/10 text-orange-500 border border-orange-500/20 text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                                            MEDIUM
                                        </span>
                                    </div>
                                </div>

                                {/* Row 3 */}
                                <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr] items-center gap-4 py-3">
                                    <span className="text-[13px] text-zinc-300 font-medium">Draft Stakeholder Email</span>
                                    <div className="flex items-center gap-2 pl-2">
                                        <img src="https://i.pravatar.cc/150?img=9" alt="Emma S." className="w-6 h-6 rounded-full object-cover" />
                                        <span className="text-[12px] text-zinc-400 font-medium">Emma S.</span>
                                    </div>
                                    <span className="text-[12px] text-zinc-400 font-medium whitespace-nowrap">Nov 02</span>
                                    <div>
                                        <span className="inline-flex items-center justify-center bg-blue-500/10 text-blue-500 border border-blue-500/20 text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                                            LOW
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col gap-6">

                        {/* AI Insights */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <div className="flex items-center gap-2 mb-6">
                                <h2 className="text-[16px] font-bold text-white">AI Insights</h2>
                                <span className="bg-[#FA5431] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                                    NEW
                                </span>
                            </div>

                            <div className="flex flex-col gap-2 mb-6">
                                <span className="text-[12px] text-zinc-500 font-medium">Overall Sentiment</span>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-[28px] font-bold text-[#10B981]">+12%</span>
                                    <span className="text-[12px] text-zinc-500 font-medium mb-1">vs last sync</span>
                                </div>
                            </div>

                            <p className="text-[13px] text-zinc-400 font-medium leading-relaxed mb-6">
                                The team sentiment has trended positive over the last 3 syncs. Sentiment analysis shows high alignment on the Q4 vision.
                            </p>

                            <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-4 flex flex-col gap-1.5">
                                <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">Concept Tags</span>
                                <span className="text-[13px] text-zinc-300 font-medium">Architecture & Scaling</span>
                            </div>
                        </div>

                        {/* Key Moments */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <h2 className="text-[16px] font-bold text-white mb-6">Key Moments</h2>

                            <div className="flex flex-col gap-5">
                                {/* Moment 1 */}
                                <div className="flex flex-col gap-2 border-b border-white/5 pb-5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[12px] text-[#FA5431] font-bold tracking-wider">04:12</span>
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest px-2 py-1 rounded border border-white/10 shrink-0">
                                            Crucial
                                        </span>
                                    </div>
                                    <p className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        Defining the primary goal for Q4.
                                    </p>
                                </div>

                                {/* Moment 2 */}
                                <div className="flex flex-col gap-2 border-b border-white/5 pb-5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[12px] text-[#FA5431] font-bold tracking-wider">15:45</span>
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest px-2 py-1 rounded border border-white/10 shrink-0">
                                            Negative
                                        </span>
                                    </div>
                                    <p className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        Debate on the UX complexity of Design...
                                    </p>
                                </div>

                                {/* Moment 3 */}
                                <div className="flex flex-col gap-2 border-b border-white/5 pb-5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[12px] text-[#FA5431] font-bold tracking-wider">22:30</span>
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest px-2 py-1 rounded border border-white/10 shrink-0">
                                            Positive
                                        </span>
                                    </div>
                                    <p className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        Confirmation of the backend...
                                    </p>
                                </div>

                                {/* Moment 4 */}
                                <div className="flex flex-col gap-2 pt-1">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[12px] text-[#FA5431] font-bold tracking-wider">41:05</span>
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest px-2 py-1 rounded border border-white/10 shrink-0">
                                            Wrap up
                                        </span>
                                    </div>
                                    <p className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        Review of immediate action items and owners.
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                <p className="text-center text-zinc-600 font-medium text-[11px] tracking-wide mt-16 pb-4">
                    MeetFlow AI • Generated automatically at 11:32 AM
                </p>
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
