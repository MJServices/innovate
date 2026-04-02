"use client";

import React from "react";
import {
    Search, Bell, ChevronDown, Calendar, Download, Star, ChevronRight
} from "lucide-react";
import Link from "next/link";

export default function AnalyticsPage() {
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
                        <Link href="/meetflow/meetings" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Meetings</Link>
                        <Link href="/meetflow/action-items" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Action Items</Link>
                        <Link href="/meetflow/analytics" className="text-white border-b-2 border-[#FA5431] h-16 sm:h-20 flex items-center pt-0.5">Analytics</Link>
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
            <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <div className="flex flex-col">
                        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Analytics Overview</h2>
                        <p className="text-sm text-zinc-400 font-medium">Measuring meeting efficiency and team productivity</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                        <button className="flex items-center gap-2 bg-[#18181B] border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all h-11">
                            <Calendar className="w-4 h-4" /> Last 30 Days
                        </button>
                        <button className="flex items-center gap-2 bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-orange-600/20 h-11">
                            Export Report
                        </button>
                    </div>
                </div>

                {/* 4 KPI Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {/* Card 1 */}
                    <div className="bg-[#18181B] border border-white/5 hover:border-white/10 rounded-[20px] p-6 flex flex-col relative transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-medium text-zinc-400">Total Meetings</span>
                            <span className="text-[10px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded flex items-center gap-1">+12% &uarr;</span>
                        </div>
                        <div className="flex items-end justify-between">
                            <span className="text-3xl font-bold text-white">142</span>
                            <svg className="w-16 h-8" viewBox="0 0 100 40" preserveAspectRatio="none">
                                <path d="M 0 30 L 20 20 L 40 25 L 60 10 L 80 15 L 100 5" stroke="#FA5431" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
                            </svg>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-[#18181B] border border-white/5 hover:border-white/10 rounded-[20px] p-6 flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1">
                        <span className="text-xs font-medium text-zinc-400 mb-4">Time Saved</span>
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold text-white mb-1">47h</span>
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase">VS MANUAL NOTES</span>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#18181B] border border-white/5 hover:border-white/10 rounded-[20px] p-6 flex flex-col relative transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-xs font-medium text-zinc-400 mb-4">Completion Rate</span>
                                <span className="text-3xl font-bold text-white">78%</span>
                            </div>
                            <div className="relative w-14 h-14">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                    <path className="text-white/5" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                    <path className="text-[#FA5431]" strokeDasharray="78, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-[#18181B] border border-white/5 hover:border-white/10 rounded-[20px] p-6 flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1">
                        <span className="text-xs font-medium text-zinc-400 mb-4">Efficiency Score</span>
                        <div className="flex items-baseline gap-1 mb-3">
                            <span className="text-3xl font-bold text-white">8.4</span>
                            <span className="text-xs font-bold text-zinc-500">/10</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-[#FA5431] w-[84%] rounded-full shadow-[0_0_10px_rgba(250,84,49,0.8)]"></div>
                        </div>
                    </div>
                </div>

                {/* 3 Column Grid for Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-stretch">

                    {/* LEFT COLUMN */}
                    <div className="flex flex-col gap-6">

                        {/* Meetings Over Time */}
                        <div className="flex-1 bg-[#18181B] border border-white/5 rounded-[24px] p-6 flex flex-col justify-between">
                            <h3 className="text-xs font-bold text-zinc-300 mb-6 px-1">Meetings Over Time</h3>
                            <div className="relative w-full h-[180px] sm:h-[220px]">
                                <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#FA5431" stopOpacity="0.4" />
                                            <stop offset="100%" stopColor="#FA5431" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                                    <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                                    <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />

                                    <path d="M 0 160 C 50 160, 80 100, 130 130 C 180 160, 200 40, 250 40 C 300 40, 330 110, 400 130" stroke="#FA5431" strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke" />
                                    <path d="M 0 160 C 50 160, 80 100, 130 130 C 180 160, 200 40, 250 40 C 300 40, 330 110, 400 130 L 400 200 L 0 200 Z" fill="url(#areaGradient)" />
                                </svg>
                            </div>
                            <div className="flex justify-between mt-4 px-2 text-[10px] font-bold text-zinc-600 tracking-widest uppercase">
                                <span>WEEK 1</span>
                                <span>WEEK 2</span>
                                <span>WEEK 3</span>
                                <span>WEEK 4</span>
                            </div>
                        </div>

                        {/* Action Items: Created vs Completed */}
                        <div className="flex-1 bg-[#18181B] border border-white/5 rounded-[24px] p-6 flex flex-col justify-between">
                            <h3 className="text-xs font-bold text-zinc-300 mb-6 px-1">Action Items: Created vs Completed</h3>
                            <div className="relative w-full h-[180px] sm:h-[220px]">
                                <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                                    <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                                    <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                                    <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />

                                    <path d="M 0 160 L 80 140 L 160 170 L 240 100 L 320 120 L 400 80" stroke="#FA5431" strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke" />
                                    <path d="M 0 180 L 80 160 L 160 180 L 240 120 L 320 150 L 400 110" stroke="#71717A" strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke" />
                                </svg>
                            </div>
                            <div className="flex items-center gap-6 mt-4 px-2 text-[10px] font-bold text-zinc-500">
                                <div className="flex items-center gap-2"><div className="w-2 h-0.5 bg-[#FA5431]"></div> Created</div>
                                <div className="flex items-center gap-2"><div className="w-2 h-0.5 bg-zinc-500"></div> Completed</div>
                            </div>
                        </div>

                    </div>

                    {/* MIDDLE COLUMN */}
                    <div className="flex flex-col gap-6">

                        {/* Duration Distribution */}
                        <div className="flex-1 bg-[#18181B] border border-white/5 rounded-[24px] p-6 flex flex-col">
                            <h3 className="text-xs font-bold text-zinc-300 mb-6">Duration Distribution</h3>
                            <div className="flex flex-col gap-5 flex-1 justify-center">
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between text-[10px] font-bold text-zinc-500 tracking-wider">
                                        <span>0-15M</span>
                                        <span>42 MEETINGS</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#FA5431] w-[30%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)]"></div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between text-[10px] font-bold text-zinc-500 tracking-wider">
                                        <span>15-30M</span>
                                        <span>86 MEETINGS</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#FA5431] w-[65%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)]"></div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between text-[10px] font-bold text-zinc-500 tracking-wider">
                                        <span>30-60M</span>
                                        <span>31 MEETINGS</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#FA5431] w-[20%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)]"></div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between text-[10px] font-bold text-zinc-500 tracking-wider">
                                        <span>60M+</span>
                                        <span>13 MEETINGS</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#FA5431] w-[10%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Top Meeting Owners */}
                        <div className="flex-1 bg-[#18181B] border border-white/5 rounded-[24px] p-6 flex flex-col">
                            <h3 className="text-xs font-bold text-zinc-300 mb-6">Top Meeting Owners</h3>
                            <div className="flex flex-col gap-5 flex-1 justify-center">
                                <div className="flex items-center gap-3">
                                    <img src="https://i.pravatar.cc/150?u=a04258114e29026702d" className="w-6 h-6 rounded-full grayscale opacity-80" />
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden flex-1 relative flex items-center">
                                        <div className="h-full bg-[#FA5431] w-[80%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)] absolute left-0"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-zinc-400 w-4 text-right">42</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <img src="https://i.pravatar.cc/150?u=4" className="w-6 h-6 rounded-full grayscale opacity-80" />
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden flex-1 relative flex items-center">
                                        <div className="h-full bg-[#FA5431] w-[60%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)] absolute left-0"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-zinc-400 w-4 text-right">33</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <img src="https://i.pravatar.cc/150?u=wow" className="w-6 h-6 rounded-full grayscale opacity-80" />
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden flex-1 relative flex items-center">
                                        <div className="h-full bg-[#FA5431] w-[30%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)] absolute left-0"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-zinc-400 w-4 text-right">19</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <img src="https://i.pravatar.cc/150?u=fake" className="w-6 h-6 rounded-full grayscale opacity-80" />
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden flex-1 relative flex items-center">
                                        <div className="h-full bg-[#FA5431] w-[15%] rounded-full shadow-[0_0_8px_rgba(250,84,49,0.5)] absolute left-0"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-zinc-400 w-4 text-right">8</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="flex flex-col gap-6">

                        {/* AI Insights */}
                        <div className="flex-1 bg-[#1D1614] border border-[#FA5431]/20 rounded-[24px] p-6 lg:p-8 flex flex-col relative overflow-hidden transition-all duration-300 hover:border-[#FA5431]/40">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-[#FA5431]/10 rounded-full blur-[40px] pointer-events-none" />

                            <div className="flex items-center gap-2 mb-6 relative z-10">
                                <Star className="w-4 h-4 text-[#FA5431] fill-[#FA5431]" />
                                <h3 className="text-sm font-bold text-white">AI Productivity Insights</h3>
                            </div>

                            <div className="flex flex-col relative z-10 before:absolute before:inset-y-0 before:left-[3px] before:w-[2px] before:bg-white/5 ml-1 flex-1 mb-6">

                                <div className="flex gap-4 mb-5 relative">
                                    <div className="w-2 h-2 rounded-full bg-[#FA5431] shrink-0 mt-1.5 relative z-10 -ml-[3px]" />
                                    <p className="text-[13px] text-zinc-300 leading-relaxed font-medium">Meeting efficiency increased by 12% after implementing the 30-minute cap.</p>
                                </div>

                                <div className="flex gap-4 mb-5 relative">
                                    <div className="w-2 h-2 rounded-full bg-[#FA5431] shrink-0 mt-1.5 relative z-10 -ml-[3px]" />
                                    <p className="text-[13px] text-zinc-300 leading-relaxed font-medium"><span className="text-white font-bold">Recommendation:</span> Consider moving the Engineering Weekly to Thursday to avoid the Monday peak.</p>
                                </div>

                                <div className="flex gap-4 relative">
                                    <div className="w-2 h-2 rounded-full bg-[#FA5431] shrink-0 mt-1.5 relative z-10 -ml-[3px]" />
                                    <p className="text-[13px] text-zinc-300 leading-relaxed font-medium">Top 10% industry benchmark reached for meeting flow optimization.</p>
                                </div>

                            </div>

                            <button className="self-center sm:self-start bg-transparent border border-white/10 hover:bg-white/5 hover:border-white/20 text-zinc-300 hover:text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all relative z-10 mt-auto">
                                View Full Audit
                            </button>
                        </div>

                        {/* PRO TIP */}
                        <div className="flex-1 bg-[#131A20] border border-blue-500/20 rounded-[24px] p-6 lg:p-8 flex flex-col justify-center gap-3">
                            <span className="text-[11px] font-bold text-blue-400 tracking-widest uppercase">PRO TIP</span>
                            <p className="text-sm text-zinc-300 font-medium leading-relaxed">Share these insights with your team to foster a healthier meeting culture. Implementing regular audits of recurring tasks frequently frees up dozens of hours across engineering units.</p>
                        </div>

                    </div>
                </div>

                {/* Table Section */}
                <div className="flex flex-col mt-4">
                    {/* Tabs */}
                    <div className="flex items-center gap-6 sm:gap-8 border-b border-white/5 w-full pb-1 mb-4">
                        <button className="text-xs font-bold text-[#FA5431] border-b-2 border-[#FA5431] pb-3 -mb-1">Meeting Breakdown</button>
                        <button className="text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors pb-3 -mb-1">Team Activity</button>
                        <button className="text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors pb-3 -mb-1">Action Item Report</button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap min-w-[800px]">
                            <thead>
                                <tr className="border-b border-white/5 text-[9px] font-bold text-zinc-600 uppercase tracking-widest">
                                    <th className="py-4 pr-6">MEETING NAME</th>
                                    <th className="py-4 px-6">DATE & TIME</th>
                                    <th className="py-4 px-6">PARTICIPANTS</th>
                                    <th className="py-4 px-6">EFFICIENCY SCORE</th>
                                    <th className="py-4 px-6 text-center">OUTCOME</th>
                                    <th className="py-4 pl-6 text-right">ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-xs font-medium text-zinc-300">
                                {/* Row 1 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="py-4 pr-6 text-white font-bold">Product Roadmap Refinement</td>
                                    <td className="py-4 px-6">Oct 24, 10:00 AM</td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center -space-x-2">
                                            <img src="https://i.pravatar.cc/150?u=1" className="w-6 h-6 rounded-full border-2 border-[#0A0A0B]" />
                                            <img src="https://i.pravatar.cc/150?u=2" className="w-6 h-6 rounded-full border-2 border-[#0A0A0B]" />
                                            <div className="w-6 h-6 rounded-full border-2 border-[#0A0A0B] bg-zinc-800 text-[9px] flex items-center justify-center font-bold text-zinc-400">+1</div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 flex items-center gap-3">
                                        <span className="text-[#10b981] font-bold w-4">9.2</span>
                                        <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-[#10b981] w-[92%] rounded-full"></div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-center">
                                        <span className="border border-[#10b981]/30 text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-widest">GOOD</span>
                                    </td>
                                    <td className="py-4 pl-6 text-right">
                                        <button className="text-zinc-600 group-hover:text-zinc-400 transition-colors"><ChevronRight className="w-4 h-4 inline-block" /></button>
                                    </td>
                                </tr>

                                {/* Row 2 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="py-4 pr-6 text-white font-bold">Stakeholder Interview</td>
                                    <td className="py-4 px-6">Oct 23, 03:00 PM</td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center -space-x-2">
                                            <img src="https://i.pravatar.cc/150?u=4" className="w-6 h-6 rounded-full border-2 border-[#0A0A0B]" />
                                            <img src="https://i.pravatar.cc/150?u=5" className="w-6 h-6 rounded-full border-2 border-[#0A0A0B]" />
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 flex items-center gap-3">
                                        <span className="text-[#FA5431] font-bold w-4">7.8</span>
                                        <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-[#FA5431] w-[78%] rounded-full"></div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-center">
                                        <span className="border border-[#FA5431]/30 text-[#FA5431] bg-[#FA5431]/10 px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-widest">POOR</span>
                                    </td>
                                    <td className="py-4 pl-6 text-right">
                                        <button className="text-zinc-600 group-hover:text-zinc-400 transition-colors"><ChevronRight className="w-4 h-4 inline-block" /></button>
                                    </td>
                                </tr>

                                {/* Row 3 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="py-4 pr-6 text-white font-bold">Weekly Sync: Design Ops</td>
                                    <td className="py-4 px-6">Oct 22, 09:00 AM</td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center -space-x-2">
                                            <img src="https://i.pravatar.cc/150?u=7" className="w-6 h-6 rounded-full border-2 border-[#0A0A0B]" />
                                            <img src="https://i.pravatar.cc/150?u=8" className="w-6 h-6 rounded-full border-2 border-[#0A0A0B]" />
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 flex items-center gap-3">
                                        <span className="text-[#10b981] font-bold w-4">8.8</span>
                                        <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-[#10b981] w-[88%] rounded-full"></div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-center">
                                        <span className="border border-[#10b981]/30 text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-widest">GOOD</span>
                                    </td>
                                    <td className="py-4 pl-6 text-right">
                                        <button className="text-zinc-600 group-hover:text-zinc-400 transition-colors"><ChevronRight className="w-4 h-4 inline-block" /></button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-center mt-16 pt-8 pb-6 border-t border-white/5">
                    <p className="text-[9px] text-zinc-700 font-bold uppercase tracking-widest">
                        © 2024 MEETFLOW. POWERED BY NEXT-GEN AI INSIGHTS
                    </p>
                </div>

            </main>
        </div>
    );
}
