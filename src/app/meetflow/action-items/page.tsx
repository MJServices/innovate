"use client";

import React from "react";
import {
    Search, Bell, ChevronDown, User, Clock,
    CheckCircle2, Users, List, LayoutGrid, Plus,
    Flag, Circle, XCircle, MoreVertical,
    ChevronLeft, ChevronRight, X
} from "lucide-react";
import Link from "next/link";

export default function ActionItemsPage() {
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
                        <Link href="/meetflow/action-items" className="text-white border-b-2 border-[#FA5431] h-16 sm:h-20 flex items-center pt-0.5">Action Items</Link>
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
            <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col">

                {/* 4 Summary Cards Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {/* Card 1 */}
                    <div className="bg-[#18181B] border border-[#FA5431]/20 hover:border-[#FA5431]/40 rounded-2xl p-5 sm:p-6 flex items-center justify-between transition-colors shadow-[0_4px_20px_rgba(250,84,49,0.05)] cursor-pointer">
                        <div className="flex flex-col gap-2">
                            <span className="text-xs sm:text-sm font-medium text-white">Assigned to Me</span>
                            <span className="text-3xl sm:text-4xl font-bold text-white">8</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-[#FA5431]/10 flex items-center justify-center text-[#FA5431]">
                            <User className="w-5 h-5" />
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-[#18181B] border border-red-500/20 hover:border-red-500/40 rounded-2xl p-5 sm:p-6 flex items-center justify-between transition-colors shadow-[0_4px_20px_rgba(239,68,68,0.05)] cursor-pointer">
                        <div className="flex flex-col gap-2">
                            <span className="text-xs sm:text-sm font-medium text-white">Overdue</span>
                            <span className="text-3xl sm:text-4xl font-bold text-red-500">2</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                            <Clock className="w-5 h-5" />
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#18181B] border border-emerald-500/20 hover:border-emerald-500/40 rounded-2xl p-5 sm:p-6 flex items-center justify-between transition-colors shadow-[0_4px_20px_rgba(16,185,129,0.05)] cursor-pointer">
                        <div className="flex flex-col gap-2">
                            <span className="text-xs sm:text-sm font-medium text-white">Completed</span>
                            <span className="text-3xl sm:text-4xl font-bold text-white">5</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                            <CheckCircle2 className="w-5 h-5" />
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-[#18181B] border border-[#eab308]/20 hover:border-[#eab308]/40 rounded-2xl p-5 sm:p-6 flex items-center justify-between transition-colors shadow-[0_4px_20px_rgba(234,179,8,0.05)] cursor-pointer">
                        <div className="flex flex-col gap-2">
                            <span className="text-xs sm:text-sm font-medium text-white">Waiting on Others</span>
                            <span className="text-3xl sm:text-4xl font-bold text-white">3</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-[#eab308]/10 flex items-center justify-center text-[#eab308]">
                            <Users className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* Tabs & Actions Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-6 sm:gap-8 border-b border-white/5 w-full sm:w-auto pb-1 sm:pb-0">
                        <button className="text-sm font-bold text-white bg-[#FA5431] px-4 py-2 rounded-full mb-2 sm:mb-0 shadow-[0_0_15px_rgba(250,84,49,0.3)]">My Tasks</button>
                        <button className="text-sm font-medium text-zinc-500 hover:text-white transition-colors mb-2 sm:mb-0">Team Tasks</button>
                        <button className="text-sm font-medium text-zinc-500 hover:text-white transition-colors mb-2 sm:mb-0">All Tasks</button>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                        {/* View Toggles */}
                        <div className="flex items-center bg-[#18181B] border border-white/5 p-1 rounded-xl">
                            <button className="p-2 bg-white/10 rounded-lg text-white shadow-sm">
                                <List className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-zinc-500 hover:text-white transition-colors rounded-lg">
                                <LayoutGrid className="w-4 h-4" />
                            </button>
                        </div>
                        {/* New Task Button */}
                        <button className="bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-bold py-2.5 px-5 rounded-xl transition-all shadow-lg shadow-orange-600/20 text-sm flex items-center gap-2">
                            <Plus className="w-4 h-4" /> New Task
                        </button>
                    </div>
                </div>

                {/* Main Table Container */}
                <div className="bg-[#111113] border border-white/5 rounded-[24px] flex flex-col mb-10 overflow-hidden">

                    {/* Filters Row */}
                    <div className="px-6 py-4 border-b border-white/5 flex flex-wrap items-center gap-3 text-xs">
                        <span className="text-zinc-500 font-medium mr-2">Filters:</span>

                        <button className="flex items-center gap-1.5 text-zinc-300 bg-white/[0.03] border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/[0.06] transition-colors">
                            Priority: All <ChevronDown className="w-3 h-3 text-zinc-500" />
                        </button>

                        <div className="flex items-center gap-1.5 text-zinc-200 bg-white/[0.06] border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/[0.1] transition-colors group cursor-pointer">
                            Meeting: Weekly Sync <X className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white" />
                        </div>

                        <button className="flex items-center gap-1.5 text-zinc-300 bg-white/[0.03] border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/[0.06] transition-colors">
                            Status: To Do <ChevronDown className="w-3 h-3 text-zinc-500" />
                        </button>

                        <button className="text-blue-400 hover:text-blue-300 font-medium ml-2 transition-colors">
                            Clear All
                        </button>
                    </div>

                    {/* Table Data */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left whitespace-nowrap min-w-[900px]">
                            <thead>
                                <tr className="border-b border-white/5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest bg-white/[0.01]">
                                    <th className="px-6 py-4 font-bold">TASK</th>
                                    <th className="px-6 py-4 font-bold">MEETING</th>
                                    <th className="px-6 py-4 font-bold">OWNER</th>
                                    <th className="px-6 py-4 font-bold">DUE DATE</th>
                                    <th className="px-6 py-4 font-bold">STATUS</th>
                                    <th className="px-6 py-4 font-bold">PRIORITY</th>
                                    <th className="px-6 py-4 font-bold text-center">ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-sm font-medium">
                                {/* Row 1 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <Flag className="w-4 h-4 text-[#FA5431] fill-[#FA5431]" />
                                        <span className="text-white">Finalize Q3 Budget Proposal</span>
                                    </td>
                                    <td className="px-6 py-4 text-blue-400 hover:underline">Monthly Planning</td>
                                    <td className="px-6 py-4 flex items-center gap-2 text-zinc-300">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/20 text-[10px] flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">AR</div>
                                        Alex R.
                                    </td>
                                    <td className="px-6 py-4 text-[#FA5431]">Yesterday</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-[#eab308]/10 text-[#eab308] border border-[#eab308]/20 px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider text-center flex w-fit">IN PROGRESS</span>
                                    </td>
                                    <td className="px-6 py-4 text-[#FA5431]">High</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="text-zinc-600 group-hover:text-zinc-400 transition-colors"><MoreVertical className="w-4 h-4 mx-auto" /></button>
                                    </td>
                                </tr>

                                {/* Row 2 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <Circle className="w-4 h-4 text-zinc-500" />
                                        <span className="text-white">Update Project Roadmap Docs</span>
                                    </td>
                                    <td className="px-6 py-4 text-blue-400 hover:underline">Weekly Sync</td>
                                    <td className="px-6 py-4 flex items-center gap-2 text-zinc-300">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/20 text-[10px] flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">AR</div>
                                        Alex R.
                                    </td>
                                    <td className="px-6 py-4 text-zinc-300">Oct 24</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-white/[0.06] text-zinc-400 border border-white/10 px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider text-center flex w-fit">DONE</span>
                                    </td>
                                    <td className="px-6 py-4 text-[#FA5431]">High</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="text-zinc-600 group-hover:text-zinc-400 transition-colors"><MoreVertical className="w-4 h-4 mx-auto" /></button>
                                    </td>
                                </tr>

                                {/* Row 3 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <Circle className="w-4 h-4 text-zinc-500" />
                                        <span className="text-white">Send meeting minutes to stakeholders</span>
                                    </td>
                                    <td className="px-6 py-4 text-blue-400 hover:underline">Steering Committee</td>
                                    <td className="px-6 py-4 flex items-center gap-2 text-zinc-300">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/20 text-[10px] flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">AR</div>
                                        Alex R.
                                    </td>
                                    <td className="px-6 py-4 text-zinc-300">Tomorrow</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-[#eab308]/10 text-[#eab308] border border-[#eab308]/20 px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider text-center flex w-fit">IN PROGRESS</span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-[#eab308] flex items-center gap-1.5"><div className="w-2 h-0.5 bg-[#eab308]" /> Medium</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="text-zinc-600 group-hover:text-zinc-400 transition-colors"><MoreVertical className="w-4 h-4 mx-auto" /></button>
                                    </td>
                                </tr>

                                {/* Row 4 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <XCircle className="w-4 h-4 text-red-500" />
                                        <span className="text-white">Review vendor contract</span>
                                    </td>
                                    <td className="px-6 py-4 text-blue-400 hover:underline">Legal Review</td>
                                    <td className="px-6 py-4 flex items-center gap-2 text-zinc-300">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/20 text-[10px] flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">AR</div>
                                        Alex R.
                                    </td>
                                    <td className="px-6 py-4 text-zinc-300">Oct 20</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider text-center flex w-fit">BLOCKED</span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-[#eab308] flex items-center gap-1.5"><div className="w-2 h-0.5 bg-[#eab308]" /> Medium</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="text-zinc-600 group-hover:text-zinc-400 transition-colors"><MoreVertical className="w-4 h-4 mx-auto" /></button>
                                    </td>
                                </tr>

                                {/* Row 5 */}
                                <tr className="hover:bg-white/[0.02] transition-colors group cursor-pointer opacity-50">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                        <span className="text-zinc-400 line-through decoration-zinc-500 decoration-2">Draft announcement email</span>
                                    </td>
                                    <td className="px-6 py-4 text-blue-400 hover:underline">Comms Meeting</td>
                                    <td className="px-6 py-4 flex items-center gap-2 text-zinc-400">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/10 text-[10px] flex items-center justify-center text-blue-400/50 font-bold border border-blue-500/10">AR</div>
                                        Alex R.
                                    </td>
                                    <td className="px-6 py-4 text-zinc-400">Completed</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-white/[0.06] text-zinc-400 border border-white/10 px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider text-center flex w-fit">DONE</span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-zinc-500 flex items-center gap-1.5"><div className="w-2 h-0.5 bg-zinc-500" /> Low</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="text-zinc-700 transition-colors"><MoreVertical className="w-4 h-4 mx-auto" /></button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Table Footer / Pagination */}
                    <div className="px-6 py-5 border-t border-white/5 flex items-center justify-between">
                        <span className="text-xs text-zinc-500 font-medium tracking-wide">Showing 5 of 13 total tasks</span>
                        <div className="flex items-center gap-2 text-xs font-medium text-zinc-600">
                            <button className="hover:text-zinc-400 transition-colors flex items-center gap-1"><ChevronLeft className="w-3.5 h-3.5" /> Previous</button>
                            <span className="text-zinc-800 px-1">|</span>
                            <button className="hover:text-zinc-400 transition-colors flex items-center gap-1">Next <ChevronRight className="w-3.5 h-3.5" /></button>
                        </div>
                    </div>
                </div>

                {/* BOARD VIEW PREVIEW section */}
                <div className="flex flex-col mt-4">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#FA5431] mb-6 px-2">BOARD VIEW PREVIEW</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 opacity-30 select-none pointer-events-none">
                        {/* To Do Column */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 mb-2 border-b border-white/5 pb-3">
                                <span>TO DO (2)</span>
                                <Plus className="w-4 h-4" />
                            </div>
                            <div className="bg-[#18181B] border border-white/5 p-4 rounded-xl flex flex-col gap-1">
                                <span className="text-sm font-bold text-white">Update Roadmap</span>
                                <span className="text-xs text-zinc-500">From: Weekly Sync</span>
                            </div>
                        </div>

                        {/* In Progress Column */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 mb-2 border-b border-[#eab308]/20 pb-3">
                                <span>IN PROGRESS (2)</span>
                                <Plus className="w-4 h-4" />
                            </div>
                            <div className="bg-[#18181B] border border-[#eab308]/20 p-4 rounded-xl flex flex-col gap-1">
                                <span className="text-sm font-bold text-white">Q3 Budget Proposal</span>
                                <span className="text-xs text-[#eab308]/70">From: Monthly Planning</span>
                            </div>
                        </div>

                        {/* Blocked Column */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 mb-2 border-b border-red-500/20 pb-3">
                                <span>BLOCKED (1)</span>
                                <Plus className="w-4 h-4" />
                            </div>
                            <div className="bg-[#18181B] border border-red-500/20 p-4 rounded-xl flex flex-col gap-1">
                                <span className="text-sm font-bold text-white">Vendor Review</span>
                                <span className="text-xs text-red-500/70">Waiting on Legal...</span>
                            </div>
                        </div>

                        {/* Completed Column */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between text-xs font-bold text-zinc-500 mb-2 border-b border-emerald-500/20 pb-3">
                                <span>COMPLETED (8)</span>
                                <Plus className="w-4 h-4" />
                            </div>
                            <div className="bg-[#18181B] border border-emerald-500/20 p-4 rounded-xl flex flex-col gap-1">
                                <span className="text-sm font-bold text-zinc-500 line-through">Email Stakeholders</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col md:flex-row items-center justify-between mt-16 pt-8 border-t border-white/5 text-[10px] text-zinc-600 font-bold uppercase tracking-widest pb-6 gap-4">
                    <p className="flex items-center gap-1">
                        <svg className="w-3 h-3 text-zinc-600" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                        </svg>
                        Meetflow © 2024
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-zinc-400 transition-colors">PRIVACY POLICY</a>
                        <a href="#" className="hover:text-zinc-400 transition-colors">TERMS OF SERVICE</a>
                        <a href="#" className="hover:text-zinc-400 transition-colors">HELP CENTER</a>
                    </div>
                </div>

            </main>
        </div>
    );
}
