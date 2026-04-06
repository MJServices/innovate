
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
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
    ChevronLeft,
    Loader2,
    Sparkles,
    Shield,
    Zap
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { SynthesisEngine, Perspective } from "@/lib/synthesis";

export default function AdaptiveSummaryPage() {
    const supabase = createClient();
    const params = useParams();
    const meetingId = params.id as string;
    
    const [meeting, setMeeting] = useState<any>(null);
    const [summary, setSummary] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isRegenerating, setIsRegenerating] = useState(false);
    
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const { data: meetingData } = await supabase
                    .from('meetings')
                    .select('*, profiles(full_name)')
                    .eq('id', meetingId)
                    .single();
                
                const { data: summaryData } = await supabase
                    .from('summaries')
                    .select('*')
                    .eq('meeting_id', meetingId)
                    .single();
                
                setMeeting(meetingData);
                setSummary(summaryData);
            } catch (err) {
                console.error("Error fetching summary:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [meetingId]);

    const handleSwitchPerspective = async (newPerspective: Perspective) => {
        setIsRegenerating(true);
        try {
            const updatedSummary = await SynthesisEngine.generateSummary(meetingId, newPerspective);
            setSummary(updatedSummary);
        } catch (err) {
            console.error("Error regenerating summary:", err);
        } finally {
            setIsRegenerating(false);
        }
    };

    const handleFinalize = async () => {
        setIsRegenerating(true);
        try {
            await supabase
                .from('summaries')
                .update({ status: 'Finalized' })
                .eq('meeting_id', meetingId);
                
            router.push('/meetflow/dashboard');
        } catch (err) {
            console.error("Failed to finalize:", err);
            setIsRegenerating(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#FA5431] animate-spin" />
            </div>
        );
    }

    if (!meeting) {
        return (
            <div className="min-h-screen bg-[#0A0A0B] flex flex-col items-center justify-center text-white">
                <X className="w-12 h-12 text-zinc-700 mb-4" />
                <h1 className="text-xl font-bold">Meeting Not Found</h1>
                <Link href="/meetflow/dashboard" className="mt-4 text-[#FA5431] hover:underline">Return to Dashboard</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500/30 flex flex-col relative pb-[100px]">
            {/* Top Banner Ribbon */}
            <div className="w-full bg-[#1A0A0A] border-b border-[#FA5431]/20 h-10 flex items-center justify-between px-6 shrink-0 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#FA5431] shadow-[0_0_8px_rgba(250,84,49,1)] animate-pulse" />
                    <span className="text-[10px] font-bold text-[#FA5431] uppercase tracking-[0.15em]">
                        {summary?.status === 'Draft' ? 'ADAPTIVE DRAFT - REFINING CONTEXT...' : 'FINAL SYNTHESIS'}
                    </span>
                </div>
                <div className="flex items-center gap-4 w-full max-w-sm justify-end">
                    <div className="flex-1 max-w-[200px] h-1 bg-[#2A1A1A] rounded-full overflow-hidden">
                        <div className="h-full bg-[#FA5431] w-full rounded-full shadow-[0_0_10px_rgba(250,84,49,0.5)]"></div>
                    </div>
                    <span className="text-[10px] font-bold text-[#FA5431] tracking-wide uppercase">
                        Synthesis Stable
                    </span>
                </div>
            </div>

            {/* Perspective Switcher Toolbar */}
            <div className="w-full bg-[#0F0F11]/80 backdrop-blur-md border-b border-white/5 px-8 h-16 flex items-center justify-between sticky top-0 z-40">
                <div className="flex items-center gap-6">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Perspective:</span>
                    <div className="flex items-center p-1 bg-black/40 rounded-xl border border-white/5">
                        {(['Executive', 'Technical', 'Action-Oriented'] as Perspective[]).map((p) => (
                            <button
                                key={p}
                                onClick={() => handleSwitchPerspective(p)}
                                disabled={isRegenerating}
                                className={`px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${summary?.perspective === p ? 'bg-[#FA5431] text-white shadow-lg' : 'text-zinc-500 hover:text-white hover:bg-white/5 disabled:opacity-50'}`}
                            >
                                {p.replace('-', ' ')}
                            </button>
                        ))}
                    </div>
                </div>
                {isRegenerating && (
                    <div className="flex items-center gap-3 text-[#FA5431]">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Regenerating Insight...</span>
                    </div>
                )}
            </div>

            {/* Main Container */}
            <div className="max-w-[1040px] w-full mx-auto pt-8 px-6 lg:px-8 relative z-0">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-10">
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="p-1 bg-[#FA5431]/10 rounded border border-[#FA5431]/20">
                                <Sparkles className="w-4 h-4 text-[#FA5431]" />
                            </div>
                            <h3 className="text-[11px] font-bold text-[#FA5431] uppercase tracking-[0.2em]">
                                {summary?.perspective?.toUpperCase() || 'EXECUTIVE'} SYNTHESIS
                            </h3>
                        </div>
                        <h1 className="text-[32px] font-bold text-white tracking-tight mb-4">
                            {meeting.title}
                        </h1>
                        <div className="flex items-center gap-5 text-zinc-400 text-[11px] font-bold tracking-widest uppercase">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{new Date(meeting.scheduled_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{meeting.duration_minutes || 0} MINUTES</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5" />
                                <span>PARTICIPANTS RECORDED</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#141414] border border-white/5 rounded-[18px] p-4 flex items-center gap-4 shrink-0 shadow-lg relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FA5431]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative w-12 h-12 flex items-center justify-center">
                            <Shield className="w-8 h-8 text-[#FA5431] drop-shadow-[0_0_8px_rgba(250,84,49,0.5)]" />
                        </div>
                        <div className="flex flex-col gap-0.5 pr-2">
                            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                                ADAPTIVE MODE
                            </span>
                            <span className="text-[12px] text-zinc-300 font-medium">
                                {meeting.meeting_type} Context
                            </span>
                        </div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={summary?.perspective || 'none'}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6"
                    >
                        {/* Left Column */}
                        <div className="flex flex-col gap-6">
                            {/* Executive Summary */}
                            <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-3">
                                    <div className="bg-[#FA5431]/10 text-[#FA5431] border border-[#FA5431]/20 text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded">
                                        DYNAMIC OVERVIEW
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 mb-6">
                                    <FileText className="w-5 h-5 text-[#FA5431]" />
                                    <h2 className="text-[18px] font-bold text-white uppercase tracking-tight">Perspective Overview</h2>
                                </div>
                                <div className="flex flex-col gap-5">
                                    <p className="text-[15px] text-zinc-300 leading-relaxed font-medium">
                                        {summary?.overview || "No summary generated yet."}
                                    </p>
                                </div>
                            </div>

                            {/* Key Highlights / AI Insights */}
                            <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                                <div className="flex items-center gap-3 mb-6">
                                    <Zap className="w-5 h-5 text-[#FA5431]" />
                                    <h2 className="text-[18px] font-bold text-white uppercase tracking-tight">AI Insights</h2>
                                </div>
                                <div className="p-5 bg-black/30 border border-white/5 rounded-xl">
                                    <p className="text-[14px] text-[#FA5431] leading-relaxed font-bold tracking-tight italic">
                                        {summary?.ai_insights || "No AI insights detected."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="flex flex-col gap-6">
                            {/* Action Items */}
                            <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                                <div className="flex items-center gap-3 mb-6">
                                    <ClipboardList className="w-5 h-5 text-[#FA5431]" />
                                    <h2 className="text-[18px] font-bold text-white uppercase tracking-tight">Next Steps</h2>
                                </div>
                                <div className="flex flex-col gap-4">
                                    {summary?.next_steps?.length > 0 ? (
                                        summary.next_steps.map((item: any, idx: number) => (
                                            <div key={idx} className="bg-[#1A1A1A] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors group">
                                                <h4 className="text-[14px] text-white font-bold mb-3 group-hover:text-[#FA5431] transition-colors">
                                                    {item.description}
                                                </h4>
                                                <div className="flex items-center justify-between">
                                                    <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.2em] bg-white/5 px-2 py-1.5 rounded border border-white/10">
                                                        {item.status.toUpperCase()}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-[12px] text-zinc-600 font-bold uppercase tracking-widest text-center py-4 italic">No action items found</p>
                                    )}
                                </div>
                            </div>

                            {/* TRANSCRIPT CONTEXT */}
                            <div id="transcript-context" className="bg-[#141414] border border-white/5 rounded-2xl p-7 shadow-xl shadow-black/20">
                                <div className="flex items-center gap-3 mb-6">
                                    <AlignLeft className="w-5 h-5 text-zinc-500" />
                                    <h2 className="text-[11px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Context Snippets</h2>
                                </div>
                                <div className="flex flex-col gap-6">
                                    <div className="p-4 bg-black/20 rounded-xl border border-white/5">
                                        <p className="text-[13px] text-zinc-400 font-medium leading-relaxed italic">
                                            "{summary?.minutes || "Transcript processing..."}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Fixed Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 w-full h-[88px] bg-[#0A0A0B]/95 backdrop-blur-xl border-t border-white/5 flex items-center justify-between px-8 z-50">
                <div className="flex items-center gap-3 group">
                    <RefreshCw className={`w-4 h-4 text-[#FA5431] ${isRegenerating ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'}`} />
                    <span className="text-[13px] text-zinc-400 font-bold uppercase tracking-widest group-hover:text-zinc-300 transition-colors">
                        {isRegenerating ? 'Adapting Intelligence...' : 'Synthesis Synchronized'}
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <button className="h-[48px] px-8 bg-transparent border border-white/10 text-white font-semibold text-[13px] tracking-wide hover:bg-white/5 rounded-full transition-colors">
                        Edit Analysis
                    </button>
                    <button 
                        onClick={() => document.getElementById('transcript-context')?.scrollIntoView({ behavior: 'smooth' })} 
                        className="h-[48px] px-8 bg-transparent border border-white/10 text-white font-semibold text-[13px] tracking-wide hover:bg-white/5 rounded-full transition-colors flex items-center justify-center"
                    >
                        Review Historical Transcript
                    </button>
                    <button 
                        onClick={handleFinalize}
                        className="h-[48px] px-8 bg-[#FA5431] hover:bg-[#E04524] transition-colors rounded-full text-white text-[13px] font-bold tracking-wide shadow-[0_4px_25px_rgba(250,84,49,0.35)] flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 duration-200"
                    >
                        Finalize & Close Case
                    </button>
                </div>
            </div>
        </div>
    );
}
