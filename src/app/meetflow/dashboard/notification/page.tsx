"use client";

import React, { useState } from "react";
import {
    Search, Bell, ChevronDown, CheckCheck, Settings,
    Video, FileText, MessageSquare, ShieldCheck
} from "lucide-react";
import Link from 'next/link';

export default function NotificationPage() {
    const [activeTab, setActiveTab] = useState("All");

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
                        <h1 className="text-xl font-bold tracking-tight">MeetFlow</h1>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-400">
                        <Link href="/meetflow/dashboard" className="text-white border-b-2 border-[#FA5431] h-16 sm:h-20 flex items-center pt-0.5">Dashboard</Link>
                        <Link href="/meetflow/integrations" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Integrations</Link>
                        <Link href="/meetflow/meetings" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Meetings</Link>
                        <Link href="/meetflow/action-items" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Action Items</Link>
                        <Link href="/meetflow/analytics" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Analytics</Link>
                    </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                    {/* Search Bar - Hidden on mobile, visible on lg */}
                    <div className="hidden md:flex relative items-center">
                        <Search className="w-4 h-4 text-zinc-500 absolute left-3" />
                        <input
                            type="text"
                            placeholder="Global search..."
                            className="bg-[#18181B] border border-white/5 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder:text-zinc-600 w-48 lg:w-64 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all font-medium"
                        />
                    </div>

                    {/* Mobile Search Icon */}
                    <button className="md:hidden text-zinc-400 hover:text-white">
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

            <main className="flex-1 w-full max-w-[900px] mx-auto px-4 sm:px-6 py-8 lg:py-12">

                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Notifications</h2>
                        <p className="text-sm text-zinc-400">You have <span className="text-[#FA5431] font-bold">4 unread updates</span> across your workspace</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 bg-[#18181B] border border-white/5 hover:bg-white/5 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors">
                            <CheckCheck className="w-4 h-4" /> Mark all read
                        </button>
                        <button className="flex items-center justify-center w-[38px] h-[38px] bg-[#18181B] border border-white/5 hover:bg-white/5 rounded-xl text-zinc-400 hover:text-white transition-colors">
                            <Settings className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Tabs block */}
                <div className="flex items-center gap-6 border-b border-white/5 mb-6 overflow-x-auto hide-scrollbar">
                    {["All", "Action Items", "Meetings", "Team Updates", "System"].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-3 text-sm font-bold whitespace-nowrap transition-colors ${tab === activeTab ? 'text-[#FA5431] border-b-2 border-[#FA5431]' : 'text-zinc-500 hover:text-zinc-300 border-b-2 border-transparent'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Notifications list block */}
                <div className="flex flex-col gap-3">
                    {/* Notification 1 */}
                    <div className="bg-[#18181A] hover:bg-[#1C1C1E] border border-white/5 rounded-2xl p-5 flex gap-4 sm:gap-5 transition-colors relative cursor-pointer group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                            <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="flex flex-col flex-1 pb-1">
                            <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-blue-500 mb-1.5 leading-none">MEETINGS</span>
                            <h4 className="text-sm sm:text-base font-bold text-white mb-1">Daily Standup starts in 5 mins</h4>
                            <p className="text-xs text-zinc-400 font-medium mb-4">Project Alpha • General Channel</p>
                            <div className="flex items-center gap-2">
                                <button className="bg-[#FA5431] hover:bg-[#FF6B4A] text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">Join Meeting</button>
                                <button className="bg-[#27272A] border border-white/5 hover:bg-[#3F3F46] text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">Snooze</button>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 absolute top-5 right-5">
                            <span className="text-[10px] sm:text-xs font-semibold text-zinc-500">10:00 AM</span>
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FA5431] shadow-[0_0_8px_rgba(250,84,49,0.5)]" />
                        </div>
                    </div>

                    {/* Notification 2 */}
                    <div className="bg-[#18181A] hover:bg-[#1C1C1E] border border-white/5 rounded-2xl p-5 flex gap-4 sm:gap-5 transition-colors relative cursor-pointer group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#FA5431]/10 text-[#FA5431] flex items-center justify-center shrink-0">
                            <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="flex flex-col flex-1 pb-1">
                            <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-[#FA5431] mb-1.5 leading-none">ACTION ITEMS</span>
                            <h4 className="text-sm sm:text-base font-bold text-white mb-1">Sarah requested your review</h4>
                            <p className="text-xs text-zinc-400 font-medium mb-4 italic">&quot;Please look at the wireframes for the new dashboard components by EOD.&quot;</p>
                            <div className="flex items-center gap-2">
                                <button className="bg-transparent border border-[#FA5431]/30 hover:bg-[#FA5431]/10 text-[#FA5431] px-4 py-2 rounded-lg text-xs font-bold transition-colors">Open Figma</button>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 absolute top-5 right-5">
                            <span className="text-[10px] sm:text-xs font-semibold text-zinc-500">9:15 AM</span>
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FA5431] shadow-[0_0_8px_rgba(250,84,49,0.5)]" />
                        </div>
                    </div>

                    {/* Notification 3 */}
                    <div className="bg-transparent hover:bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex gap-4 sm:gap-5 transition-colors relative cursor-pointer">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
                            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="flex flex-col flex-1 pt-1">
                            <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-purple-500 mb-1.5 leading-none">TEAM UPDATES</span>
                            <h4 className="text-sm sm:text-base font-bold text-white mb-1 opacity-90">James mentioned you in Project Alpha</h4>
                            <p className="text-xs text-zinc-500 font-medium mb-1">&quot;Hey @User, are we still on track for Friday's deployment?&quot;</p>
                        </div>
                        <div className="absolute top-5 right-5">
                            <span className="text-[10px] sm:text-xs font-semibold text-zinc-600">Yesterday</span>
                        </div>
                    </div>

                    {/* Notification 4 */}
                    <div className="bg-transparent hover:bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex gap-4 sm:gap-5 transition-colors relative cursor-pointer">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="flex flex-col flex-1 pt-1">
                            <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-emerald-500 mb-1.5 leading-none">SYSTEM</span>
                            <h4 className="text-sm sm:text-base font-bold text-white mb-1 opacity-90">Security check complete</h4>
                            <p className="text-xs text-zinc-500 font-medium mb-1">No vulnerabilities were found during the scheduled weekly scan.</p>
                        </div>
                        <div className="absolute top-5 right-5">
                            <span className="text-[10px] sm:text-xs font-semibold text-zinc-600">Oct 24</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex justify-center">
                    <button className="bg-transparent border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 px-6 py-2.5 rounded-full text-xs font-bold transition-all">
                        View Older Notifications
                    </button>
                </div>

            </main>
        </div>
    );
}
