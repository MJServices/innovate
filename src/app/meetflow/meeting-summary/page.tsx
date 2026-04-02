"use client";

import React from "react";
import Link from "next/link";
import {
    Calendar,
    Clock,
    Users,
    FileText,
    Check,
    ClipboardList,
    AlignLeft,
    RefreshCw,
    X,
    ChevronLeft
} from "lucide-react";

export default function MeetingSummaryPage() {
    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500/30 flex flex-col relative pb-[100px]">
            {/* Top Banner Ribbon */}
            <div className="w-full bg-[#1A0A0A] border-b border-[#FA5431]/20 h-10 flex items-center justify-between px-6 shrink-0 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FA5431] shadow-[0_0_8px_rgba(250,84,49,1)] animate-pulse" />
                    <span className="text-[10px] font-bold text-[#FA5431] uppercase tracking-[0.15em]">
                        LIVE DRAFT - AI IS PROCESSING...
                    </span>
                </div>
                <div className="flex items-center gap-4 w-full max-w-sm justify-end">
                    <div className="flex-1 max-w-[200px] h-1 bg-[#2A1A1A] rounded-full overflow-hidden">
                        <div className="h-full bg-[#FA5431] w-[94%] rounded-full shadow-[0_0_10px_rgba(250,84,49,0.5)]"></div>
                    </div>
                    <span className="text-[10px] font-bold text-[#FA5431] tracking-wide">
                        94% Complete
                    </span>
                </div>
            </div>

            {/* Back Button (Optional context matching) */}
            <div className="px-8 pt-6">
                <Link href="/meetflow/dashboard" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                    <span className="text-[13px] font-medium">Back to Meeting Logs</span>
                </Link>
            </div>

            {/* Main Container */}
            <div className="max-w-[1040px] w-full mx-auto pt-8 px-6 lg:px-8 relative z-0">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-10">
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="p-1 bg-[#FA5431]/10 rounded border border-[#FA5431]/20">
                                <FileText className="w-4 h-4 text-[#FA5431]" />
                            </div>
                            <h3 className="text-[11px] font-bold text-[#FA5431] uppercase tracking-[0.2em]">
                                MEETING SUMMARY
                            </h3>
                        </div>
                        <h1 className="text-[32px] font-bold text-white tracking-tight mb-4">
                            Q4 Marketing Strategy Alignment
                        </h1>
                        <div className="flex items-center gap-5 text-zinc-400 text-[11px] font-bold tracking-widest uppercase">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>OCT 10, 2023</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5" />
                                <span>45 MINUTES</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5" />
                                <span>8 PARTICIPANTS</span>
                            </div>
                        </div>
                    </div>

                    {/* AI Confidence Score */}
                    <div className="bg-[#141414] border border-white/5 rounded-[18px] p-4 flex items-center gap-4 shrink-0 shadow-lg">
                        <div className="relative w-12 h-12 flex items-center justify-center">
                            {/* Circular Progress SVG Background */}
                            <svg className="w-full h-full transform -rotate-90 absolute">
                                <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="3" fill="transparent" className="text-white/5" />
                                {/* Value circle */}
                                <circle
                                    cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="3" fill="transparent"
                                    strokeDasharray="138.23" strokeDashoffset="8.29" /* ~94% of circumference */
                                    className="text-[#FA5431] transition-all duration-1000 ease-out drop-shadow-[0_0_6px_rgba(250,84,49,0.5)]"
                                />
                            </svg>
                            <span className="text-[13px] font-bold text-white z-10">94%</span>
                        </div>
                        <div className="flex flex-col gap-0.5 pr-2">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                                AI CONFIDENCE
                            </span>
                            <span className="text-[12px] text-zinc-300 font-medium">
                                High accuracy score
                            </span>
                        </div>
                    </div>
                </div>

                {/* Grid Content */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
                    {/* Left Column */}
                    <div className="flex flex-col gap-6">

                        {/* Executive Summary */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <div className="flex items-center gap-3 mb-6">
                                <FileText className="w-5 h-5 text-[#FA5431]" />
                                <h2 className="text-[18px] font-bold text-white">Executive Summary</h2>
                            </div>
                            <div className="flex flex-col gap-5">
                                <p className="text-[14px] text-zinc-300 leading-relaxed font-medium">
                                    The meeting focused on aligning the marketing strategy for Q4, specifically targeting a 20% increase in user acquisition. The team discussed budget reallocation from underperforming channels to high-growth influencer campaigns.
                                </p>
                                <p className="text-[14px] text-zinc-300 leading-relaxed font-medium">
                                    Key stakeholders agreed on the revised content calendar and the launch date for the 'Holiday Spark' campaign. Major discussion points included the ROI of recent LinkedIn ads and the potential of TikTok for the upcoming product refresh.
                                </p>
                            </div>
                        </div>

                        {/* Decisions Made */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-5 h-5 rounded-full border-[1.5px] border-[#10B981] flex items-center justify-center bg-[#10B981]/10">
                                    <Check className="w-3 h-3 text-[#10B981]" />
                                </div>
                                <h2 className="text-[18px] font-bold text-white">Decisions Made</h2>
                            </div>
                            <div className="flex flex-col gap-3">
                                {/* Item 1 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/10 transition-colors">
                                    <div className="w-5 h-5 rounded-full border-[1.5px] border-[#10B981] flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-[#10B981]" />
                                    </div>
                                    <span className="text-[14px] text-zinc-300 font-medium leading-relaxed">
                                        Approved 15% budget reallocation to Influencer Marketing.
                                    </span>
                                </div>
                                {/* Item 2 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/10 transition-colors">
                                    <div className="w-5 h-5 rounded-full border-[1.5px] border-[#10B981] flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-[#10B981]" />
                                    </div>
                                    <span className="text-[14px] text-zinc-300 font-medium leading-relaxed">
                                        Set 'Holiday Spark' campaign launch for November 12th.
                                    </span>
                                </div>
                                {/* Item 3 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-white/10 transition-colors">
                                    <div className="w-5 h-5 rounded-full border-[1.5px] border-[#10B981] flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-[#10B981]" />
                                    </div>
                                    <span className="text-[14px] text-zinc-300 font-medium leading-relaxed">
                                        Agreed to sunset the bi-weekly newsletter in favor of a weekly digest.
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col gap-6">

                        {/* Action Items */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <div className="flex items-center gap-3 mb-6">
                                <ClipboardList className="w-5 h-5 text-[#FA5431]" />
                                <h2 className="text-[18px] font-bold text-white">Action Items</h2>
                            </div>
                            <div className="flex flex-col gap-4">
                                {/* Item 1 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors cursor-pointer group">
                                    <h4 className="text-[14px] text-white font-bold mb-4 group-hover:text-[#FA5431] transition-colors">
                                        Draft campaign brief
                                    </h4>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <img
                                                src="https://i.pravatar.cc/150?img=5"
                                                alt="Sarah"
                                                className="w-6 h-6 rounded-full object-cover border-[1.5px] border-[#FA5431]"
                                            />
                                            <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-[0.15em]">
                                                SARAH
                                            </span>
                                        </div>
                                        <div className="text-[9px] font-bold text-[#FA5431] uppercase tracking-[0.2em] bg-[#FA5431]/10 px-2 py-1.5 rounded border border-[#FA5431]/20">
                                            DUE OCT 12
                                        </div>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors cursor-pointer group">
                                    <h4 className="text-[14px] text-white font-bold mb-4 group-hover:text-[#FA5431] transition-colors">
                                        Audit influencer list
                                    </h4>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <img
                                                src="https://i.pravatar.cc/150?img=8"
                                                alt="James"
                                                className="w-6 h-6 rounded-full object-cover border-[1.5px] border-[#0A0A0B]"
                                            />
                                            <span className="text-[10px] text-zinc-300 font-bold uppercase tracking-[0.15em]">
                                                JAMES
                                            </span>
                                        </div>
                                        <div className="text-[9px] font-bold text-[#FA5431] uppercase tracking-[0.2em] bg-[#FA5431]/10 px-2 py-1.5 rounded border border-[#FA5431]/20">
                                            DUE OCT 15
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* LIVE TRANSCRIPT */}
                        <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <AlignLeft className="w-5 h-5 text-zinc-500" />
                                    <h2 className="text-[11px] font-bold text-zinc-400 uppercase tracking-[0.2em]">LIVE TRANSCRIPT</h2>
                                </div>
                                <button className="text-[12px] font-bold text-[#FA5431] hover:text-[#E04524] transition-colors">
                                    View Full
                                </button>
                            </div>
                            <div className="flex flex-col gap-6">
                                {/* Message 1 */}
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[11px] text-[#FA5431] font-bold tracking-wide">14:02</span>
                                        <span className="text-[12px] text-[#FA5431] font-bold">Alex:</span>
                                    </div>
                                    <p className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        "So, everyone's good with the budget move? 15% from search to social?"
                                    </p>
                                </div>
                                {/* Message 2 */}
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[11px] text-[#FA5431] font-bold tracking-wide">14:05</span>
                                        <span className="text-[12px] text-[#FA5431] font-bold">Sarah:</span>
                                    </div>
                                    <p className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                        "Yes. I'll have the final breakdown by Thursday morning. Let's touch base then."
                                    </p>
                                </div>
                                {/* Message 3 */}
                                <div className="flex flex-col gap-1.5 pt-2">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[11px] text-zinc-500 font-bold tracking-wide">14:08</span>
                                        <span className="text-[13px] text-zinc-500 font-medium italic">
                                            System: Meeting ended by host.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Fixed Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 w-full h-[88px] bg-[#0A0A0B]/95 backdrop-blur-xl border-t border-white/5 flex items-center justify-between px-8 z-50">
                <div className="flex items-center gap-3 group">
                    <RefreshCw className="w-4 h-4 text-[#FA5431] group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
                    <span className="text-[13px] text-zinc-400 font-bold uppercase tracking-widest group-hover:text-zinc-300 transition-colors">
                        Syncing changes in real-time...
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <button className="h-[48px] px-8 bg-transparent border border-white/10 text-white font-semibold text-[13px] tracking-wide hover:bg-white/5 rounded-full transition-colors">
                        Edit Draft
                    </button>
                    <button className="h-[48px] px-8 bg-transparent border border-white/10 text-white font-semibold text-[13px] tracking-wide hover:bg-white/5 rounded-full transition-colors">
                        View Transcript
                    </button>
                    <Link href="/meetflow/meeting-summary/save" className="h-[48px] px-8 bg-[#FA5431] hover:bg-[#E04524] transition-colors rounded-full text-white text-[13px] font-bold tracking-wide shadow-[0_4px_25px_rgba(250,84,49,0.35)] flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 duration-200">
                        Approve & Send
                    </Link>
                </div>
            </div>

        </div>
    );
}
