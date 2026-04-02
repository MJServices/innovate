"use client";

import React from "react";
import {
    Search, Bell, ChevronDown, Calendar, Clock, Monitor,
    Video, ListTodo, Users, Files, FileText, Download,
    FileSpreadsheet, MonitorPlay, Plus, Sparkles,
    ChevronRight, Mail, XCircle, HelpCircle
} from "lucide-react";
import Link from "next/link";

export default function MeetingsPage() {
    return (
        <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans flex-col selection:bg-orange-500/30">
            {/* Top Navigation */}
            <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20 border-b border-white/5 bg-[#0A0A0B] sticky top-0 z-50">
                <div className="flex items-center gap-8 lg:gap-12">
                    {/* Logo */}
                    <Link href="/meetflow/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 bg-[#FA5431] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.3)]">
                            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight hidden sm:block">MeetFlow</h1>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-400">
                        <Link href="/meetflow/dashboard" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Dashboard</Link>
                        <Link href="/meetflow/integrations" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Integrations</Link>
                        <Link href="/meetflow/meetings" className="text-white border-b-2 border-[#FA5431] h-16 sm:h-20 flex items-center pt-0.5">Meetings</Link>
                        <Link href="/meetflow/action-items" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Action Items</Link>
                        <Link href="/meetflow/analytics" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Analytics</Link>
                    </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                    {/* Search Bar */}
                    <div className="hidden md:flex relative items-center">
                        <Search className="w-4 h-4 text-zinc-500 absolute left-3" />
                        <input
                            type="text"
                            placeholder="Global search..."
                            className="bg-[#18181B] border border-white/5 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder:text-zinc-600 w-36 lg:w-64 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all font-medium"
                        />
                    </div>

                    <button className="md:hidden text-zinc-500 hover:text-white">
                        <Search className="w-5 h-5" />
                    </button>

                    {/* Notification Bell */}
                    <button className="text-zinc-400 hover:text-white relative">
                        <Bell className="w-5 h-5 sm:w-5 sm:h-5" />
                        <div className="absolute top-0 right-0 w-2 h-2 bg-[#FA5431] rounded-full border border-[#0A0A0B]"></div>
                    </button>

                    {/* Divider */}
                    <div className="hidden sm:block w-[1px] h-8 bg-white/10" />

                    {/* User Profile */}
                    <div className="flex items-center gap-3 cursor-pointer group">
                        <div className="hidden sm:flex flex-col items-end">
                            <span className="text-xs font-bold text-white group-hover:text-[#FA5431] transition-colors">Alex Rivera</span>
                            <span className="text-[10px] text-zinc-500">Product Lead</span>
                        </div>
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-zinc-800 border border-white/10 flex-shrink-0">
                            <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Alex Rivera" className="w-full h-full object-cover" />
                        </div>
                        <ChevronDown className="w-4 h-4 text-zinc-500 hidden sm:block group-hover:text-zinc-300" />
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col">

                {/* Hero / Header */}
                <div className="mb-10 flex flex-col md:flex-row md:items-start lg:items-center justify-between gap-6">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FA5431] mb-3">
                            <div className="w-2 h-2 rounded-full bg-[#FA5431] animate-pulse shadow-[0_0_8px_rgba(250,84,49,0.8)]" />
                            UPCOMING STRATEGY SESSION
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-white">Q1 Product Roadmap Review</h2>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-400 font-medium">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-zinc-500" /> Oct 24, 2023
                            </div>
                            <span className="hidden sm:block text-zinc-600">|</span>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-zinc-500" /> 10:00 AM - 11:30 AM
                            </div>
                            <span className="hidden sm:block text-zinc-600">|</span>
                            <div className="flex items-center gap-2 text-white">
                                <Monitor className="w-4 h-4 text-zinc-500" /> Virtual / Zoom Room 4
                            </div>
                        </div>
                    </div>
                    <button className="bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-lg shadow-orange-600/20 text-sm flex items-center justify-center gap-2 shrink-0 w-full md:w-auto h-12">
                        <Video className="w-4 h-4" /> Join Meeting
                    </button>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

                    {/* LEFT COLUMN */}
                    <div className="lg:col-span-2 flex flex-col gap-6 lg:gap-8">

                        {/* Meeting Agenda */}
                        <div className="bg-[#18181B] border border-white/5 rounded-[24px] p-6 sm:p-8 flex flex-col relative overflow-hidden transition-all duration-300 hover:border-white/10 hover:shadow-xl">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                    <ListTodo className="w-5 h-5 text-[#FA5431]" /> Meeting Agenda
                                </h3>
                                <button className="text-xs font-bold text-[#FA5431] hover:text-[#FF6B4A] transition-colors flex items-center gap-1 self-start sm:self-auto">
                                    Edit Agenda
                                </button>
                            </div>

                            {/* Timeline List */}
                            <div className="flex flex-col relative before:absolute before:inset-y-0 before:left-[7px] before:w-[2px] before:bg-white/5 ml-1">

                                {/* Item 1 */}
                                <div className="flex gap-4 sm:gap-6 mb-8 relative">
                                    <div className="w-4 h-4 rounded-full bg-[#FA5431] shrink-0 mt-1 relative z-10 shadow-[0_0_10px_rgba(250,84,49,0.5)] border-[3px] border-[#18181B] -ml-[7px]" />
                                    <div className="flex flex-col flex-1 pb-2">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                            <h4 className="font-bold text-base text-white">Introduction & Goals</h4>
                                            <span className="text-[11px] font-bold text-zinc-500 bg-white/5 px-2.5 py-1 rounded border border-white/5 w-fit">10:00 - 10:15</span>
                                        </div>
                                        <p className="text-sm text-zinc-400 leading-relaxed font-medium">Opening remarks by Sarah. Reviewing the core objectives for the upcoming quarter and defining success metrics.</p>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="flex gap-4 sm:gap-6 mb-8 relative">
                                    <div className="w-4 h-4 rounded-full bg-[#FA5431] shrink-0 mt-1 relative z-10 shadow-[0_0_10px_rgba(250,84,49,0.5)] border-[3px] border-[#18181B] -ml-[7px]" />
                                    <div className="flex flex-col flex-1 pb-2">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                            <h4 className="font-bold text-base text-white">Feature Prioritization</h4>
                                            <span className="text-[11px] font-bold text-zinc-500 bg-white/5 px-2.5 py-1 rounded border border-white/5 w-fit">10:15 - 11:00</span>
                                        </div>
                                        <p className="text-sm text-zinc-400 leading-relaxed mb-4 font-medium">Deep dive into the backlog. Engineering lead will present technical constraints and estimated effort for top 5 features.</p>

                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2 text-zinc-400 bg-white/[0.03] border border-white/5 py-1.5 px-3 rounded-lg self-start">
                                                <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                                                <span className="text-xs font-semibold">Mobile-first UX flow</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-zinc-400 bg-white/[0.03] border border-white/5 py-1.5 px-3 rounded-lg self-start">
                                                <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                                                <span className="text-xs font-semibold">API Infrastructure upgrade</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Item 3 */}
                                <div className="flex gap-4 sm:gap-6 relative">
                                    <div className="w-4 h-4 rounded-full bg-zinc-700 shrink-0 mt-1 relative z-10 border-[3px] border-[#18181B] -ml-[7px]" />
                                    <div className="flex flex-col flex-1 pb-2">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                            <h4 className="font-bold text-base text-zinc-300">Resource Allocation</h4>
                                            <span className="text-[11px] font-bold text-zinc-600 bg-white/5 px-2.5 py-1 rounded border border-white/5 w-fit">11:00 - 11:30</span>
                                        </div>
                                        <p className="text-sm text-zinc-500 leading-relaxed font-medium">Budget approval and team assignments. Final Q&A before wrap-up.</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Bottom Row (Participants & Shared Resources) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

                            {/* Participants */}
                            <div className="bg-[#18181B] border border-white/5 rounded-[24px] p-6 lg:p-8 flex flex-col transition-all duration-300 hover:border-white/10 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                                <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
                                    <Users className="w-4 h-4 text-[#FA5431]" /> Participants (8)
                                </h3>

                                <div className="flex flex-col gap-5 mb-8 flex-1">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <img src="https://i.pravatar.cc/150?u=4" className="w-9 h-9 rounded-full object-cover border border-white/10 shadow-sm" />
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-white leading-tight">Sarah Jenkins</span>
                                                <span className="text-[10px] text-zinc-500 font-medium">Organizer • Product Lead</span>
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1 rounded">ACCEPTED</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <img src="https://i.pravatar.cc/150?u=a04258" className="w-9 h-9 rounded-full object-cover border border-white/10 shadow-sm" />
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-white leading-tight">David Chen</span>
                                                <span className="text-[10px] text-zinc-500 font-medium">Engineering Manager</span>
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-bold text-yellow-500 uppercase tracking-widest bg-yellow-500/10 px-2.5 py-1 rounded">TENTATIVE</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <img src="https://i.pravatar.cc/150?u=wow" className="w-9 h-9 rounded-full object-cover border border-white/10 opacity-60 shadow-sm" />
                                            <div className="flex flex-col opacity-60">
                                                <span className="text-sm font-bold text-white leading-tight">Emma Wilson</span>
                                                <span className="text-[10px] text-zinc-500 font-medium">UX Design</span>
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest bg-white/5 border border-white/5 px-2.5 py-1 rounded">NO REPLY</span>
                                    </div>
                                </div>

                                <button className="w-full py-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 text-xs font-bold text-zinc-300 transition-colors mt-auto">
                                    View All Participants
                                </button>
                            </div>

                            {/* Shared Resources */}
                            <div className="bg-[#18181B] border border-white/5 rounded-[24px] p-6 lg:p-8 flex flex-col transition-all duration-300 hover:border-white/10 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                                <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
                                    <Files className="w-4 h-4 text-[#FA5431]" /> Shared Resources
                                </h3>

                                <div className="flex flex-col gap-3 flex-1">
                                    <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 transition-colors group cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[13px] font-bold text-white leading-none group-hover:text-red-400 transition-colors truncate max-w-[130px] sm:max-w-[150px]">Q1_Roadmap_v2.pdf</span>
                                                <span className="text-[10px] text-zinc-500 font-medium leading-none">2.4 MB • Added by you</span>
                                            </div>
                                        </div>
                                        <button className="text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 p-2 border border-white/5 rounded bg-white/5 hover:bg-white/10">
                                            <Download className="w-3.5 h-3.5" />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 transition-colors group cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                                                <FileSpreadsheet className="w-4 h-4" />
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[13px] font-bold text-white leading-none group-hover:text-emerald-400 transition-colors truncate max-w-[130px] sm:max-w-[150px]">Budget_Sheet_2024.xlsx</span>
                                                <span className="text-[10px] text-zinc-500 font-medium leading-none">1.1 MB • Added yesterday</span>
                                            </div>
                                        </div>
                                        <button className="text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 p-2 border border-white/5 rounded bg-white/5 hover:bg-white/10">
                                            <Download className="w-3.5 h-3.5" />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 transition-colors group cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                                                <MonitorPlay className="w-4 h-4" />
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-[13px] font-bold text-white leading-none group-hover:text-orange-400 transition-colors truncate max-w-[130px] sm:max-w-[150px]">Market_Analysis.pptx</span>
                                                <span className="text-[10px] text-zinc-500 font-medium leading-none">4.5 MB • Added Oct 20</span>
                                            </div>
                                        </div>
                                        <button className="text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 p-2 border border-white/5 rounded bg-white/5 hover:bg-white/10">
                                            <Download className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>

                                <button className="w-full mt-6 py-2.5 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#FA5431] hover:text-[#FF6B4A] transition-colors border border-dashed border-[#FA5431]/20 hover:border-[#FA5431]/50 rounded-xl bg-[#FA5431]/[0.02]">
                                    <Plus className="w-3.5 h-3.5" /> Upload New Document
                                </button>
                            </div>

                        </div>
                    </div>


                    {/* RIGHT COLUMN */}
                    <div className="flex flex-col gap-6 lg:gap-8">

                        {/* AI Meeting Context */}
                        <div className="bg-[#2A1B16] border border-[#FA5431]/20 rounded-[28px] p-6 sm:p-8 flex flex-col relative overflow-hidden transition-all duration-300 hover:border-[#FA5431]/40 hover:shadow-[0_10px_40px_rgba(250,84,49,0.15)] group cursor-pointer">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-[#FA5431]/10 rounded-full blur-[50px] pointer-events-none group-hover:bg-[#FA5431]/20 transition-colors duration-500" />

                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <div className="w-10 h-10 rounded-[12px] bg-[#FA5431]/20 flex items-center justify-center text-[#FA5431] shadow-sm">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="text-[12px] font-bold uppercase tracking-widest text-zinc-200">AI MEETING CONTEXT</h3>
                                    <span className="text-[10px] text-[#FA5431] font-medium leading-none mt-1">Previous sync insights</span>
                                </div>
                            </div>

                            <p className="text-[13px] text-zinc-300/90 leading-relaxed font-medium relative z-10 mb-8 max-w-[280px]">
                                "In the last session (Oct 10), the team agreed to focus on mobile-first features for Q1 but flagged significant eng resource constraints regarding the legacy API. Sarah requested a tech feasibility study before today's roadmap finalization."
                            </p>

                            <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-[#FA5431] hover:text-[#FF6B4A] transition-colors mt-auto self-start relative z-10 bg-[#FA5431]/10 px-3 py-1.5 rounded-lg">
                                VIEW PREVIOUS SYNC - OCT 10 <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex flex-col border border-white/5 rounded-[28px] bg-[#111113] p-6 lg:p-8">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-5 px-1">QUICK ACTIONS</span>

                            <div className="flex flex-col gap-3">
                                <button className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 hover:border-white/10 bg-[#18181B] hover:-translate-y-0.5 hover:shadow-lg transition-all group text-left">
                                    <div className="w-10 h-10 rounded-[10px] bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors shrink-0 shadow-sm">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[13px] font-bold text-white group-hover:text-white transition-colors">Reschedule Meeting</span>
                                        <span className="text-[11px] font-medium text-zinc-500">Propose a new time for everyone</span>
                                    </div>
                                </button>

                                <button className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 hover:border-white/10 bg-[#18181B] hover:-translate-y-0.5 hover:shadow-lg transition-all group text-left">
                                    <div className="w-10 h-10 rounded-[10px] bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors shrink-0 shadow-sm">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[13px] font-bold text-white group-hover:text-white transition-colors">Email Participants</span>
                                        <span className="text-[11px] font-medium text-zinc-500">Send an update or reminder</span>
                                    </div>
                                </button>

                                <button className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 hover:border-white/10 bg-[#18181B] hover:-translate-y-0.5 hover:shadow-lg transition-all group text-left">
                                    <div className="w-10 h-10 rounded-[10px] bg-red-500/5 border border-red-500/10 flex items-center justify-center text-zinc-400 group-hover:text-red-400 transition-colors shrink-0 shadow-sm group-hover:bg-red-500/10">
                                        <XCircle className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[13px] font-bold text-white group-hover:text-red-400 transition-colors">Cancel Meeting</span>
                                        <span className="text-[11px] font-medium text-zinc-500">Remove from calendars & notify</span>
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Help Banner */}
                        <div className="bg-[#18181B] border border-white/5 hover:border-white/10 rounded-[28px] p-8 flex flex-col items-center justify-center text-center gap-4 transition-all hover:bg-white/[0.02]">
                            <div className="w-10 h-10 rounded-full border-[1.5px] border-zinc-600 flex items-center justify-center text-zinc-400 shadow-sm">
                                <HelpCircle className="w-5 h-5" />
                            </div>
                            <p className="text-xs font-semibold text-zinc-400 max-w-[200px] leading-relaxed">
                                Need help preparing for this meeting? Ask Meetflow AI for an agenda template.
                            </p>
                            <button className="mt-2 text-[10px] font-bold uppercase tracking-widest text-[#FA5431] hover:text-[#FF6B4A] transition-colors hover:underline underline-offset-4">
                                GET HELP
                            </button>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-6 sm:gap-10 mt-12 sm:mt-16 pt-8 border-t border-white/5 text-[10px] text-zinc-600 font-bold uppercase tracking-widest pb-6">
                    <p className="sm:mr-auto">Meetflow © 2024</p>
                    <a href="#" className="hover:text-zinc-400 transition-colors">PRIVACY POLICY</a>
                    <a href="#" className="hover:text-zinc-400 transition-colors">TERMS OF SERVICE</a>
                    <a href="#" className="hover:text-zinc-400 transition-colors">HELP CENTER</a>
                </div>

            </main>
        </div>
    );
}
