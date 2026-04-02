"use client";

import React from "react";
import {
    Search, Bell, ChevronDown, Plus, ChevronRight, LayoutTemplate,
    Clock, Users, Globe, Lock, Target, BrainCircuit, Sparkles, Variable, Video, VideoOff,
    CheckCircle2, TrendingUp, Timer, LayoutList, Calendar
} from "lucide-react";
import Link from 'next/link';

export default function MeetingTemplatesPage() {
    return (
        <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans flex-col selection:bg-orange-500/30 pb-10">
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

            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">

                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 mb-4 tracking-wide">
                    <Link href="/meetflow/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
                    <span className="text-zinc-600">•</span>
                    <span className="text-white">Meeting Templates</span>
                </div>

                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">Meeting Templates</h2>
                        <p className="text-sm text-zinc-400 font-medium">Save time with pre-configured meeting setups</p>
                    </div>
                    <div>
                        <button className="flex items-center justify-center gap-2 bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-bold py-2.5 px-6 rounded-xl shadow-lg shadow-orange-600/20 transition-all text-sm h-11">
                            <Plus className="w-4 h-4" /> Create Template
                        </button>
                    </div>
                </div>

                {/* Filters Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 border-b border-white/5 pb-6">
                    {/* Tabs */}
                    <div className="flex items-center gap-6 overflow-x-auto hide-scrollbar">
                        <button className="text-white text-sm font-bold border-b-[2.5px] border-white pb-2 whitespace-nowrap">My Templates</button>
                        <button className="text-zinc-500 hover:text-white transition-colors text-sm font-bold border-b-[2.5px] border-transparent pb-2 whitespace-nowrap">Shared Templates</button>
                        <button className="text-zinc-500 hover:text-white transition-colors text-sm font-bold border-b-[2.5px] border-transparent pb-2 whitespace-nowrap">Suggested Templates</button>
                        <button className="text-zinc-500 hover:text-white transition-colors text-sm font-bold border-b-[2.5px] border-transparent pb-2 whitespace-nowrap">All Templates</button>
                    </div>

                    {/* Search & Sort */}
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Search templates..."
                                className="bg-[#18181B] border border-white/5 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder:text-zinc-600 w-full sm:w-64 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all font-medium"
                            />
                        </div>
                        <button className="flex items-center gap-2 bg-[#18181B] border border-white/5 hover:border-white/10 hover:bg-[#202023] rounded-full px-4 py-2 text-xs font-bold text-zinc-300 transition-colors whitespace-nowrap">
                            <span className="text-zinc-500">Sort:</span> Recent
                        </button>
                    </div>
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

                    {/* Card 1 */}
                    <div className="bg-[#151517] border border-white/5 rounded-3xl p-6 flex flex-col hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 group">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 mb-5 group-hover:scale-110 transition-transform">
                            <Calendar className="w-5 h-5 text-emerald-500" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Daily Standup</h3>
                        <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-6 h-[40px] line-clamp-2">
                            Quick sync to align on daily goals, blockers, and progress updates.
                        </p>

                        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-8">
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">15m Duration</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Team (5-10)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">AI Notes: <span className="text-white">On</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <VideoOff className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Recording: <span className="text-white">Off</span></span>
                            </div>
                        </div>

                        <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase mb-1">Popularity</span>
                                <span className="text-xs font-bold text-zinc-300">Used 124 times</span>
                            </div>
                            <button className="text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 hover:bg-[#FA5431]/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors">
                                Use Template
                            </button>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-[#151517] border border-white/5 rounded-3xl p-6 flex flex-col hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 group">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-5 group-hover:scale-110 transition-transform">
                            <Target className="w-5 h-5 text-blue-500" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Client Call</h3>
                        <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-6 h-[40px] line-clamp-2">
                            External facing professional meeting for updates and feedback loops.
                        </p>

                        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-8">
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">45m Duration</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">External</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Video className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Recording: <span className="text-white">On</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-emerald-500">AI Status: Active</span>
                            </div>
                        </div>

                        <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase mb-1">Popularity</span>
                                <span className="text-xs font-bold text-zinc-300">Used 84 times</span>
                            </div>
                            <button className="text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 hover:bg-[#FA5431]/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors">
                                Use Template
                            </button>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#151517] border border-white/5 rounded-3xl p-6 flex flex-col hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 group">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 mb-5 group-hover:scale-110 transition-transform">
                            <BrainCircuit className="w-5 h-5 text-purple-400" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Team Retrospective</h3>
                        <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-6 h-[40px] line-clamp-2">
                            Reflect on the past sprint. What went well? What can we improve?
                        </p>

                        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-8">
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">60m Duration</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">All Team</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">AI Summary: <span className="text-white">On</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Video className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Recording: <span className="text-white">On</span></span>
                            </div>
                        </div>

                        <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase mb-1">Popularity</span>
                                <span className="text-xs font-bold text-zinc-300">Used 42 times</span>
                            </div>
                            <button className="text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 hover:bg-[#FA5431]/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors">
                                Use Template
                            </button>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-[#151517] border border-white/5 rounded-3xl p-6 flex flex-col hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 group">
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 mb-5 group-hover:scale-110 transition-transform">
                            <Users className="w-5 h-5 text-orange-500" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">1-on-1 Check-in</h3>
                        <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-6 h-[40px] line-clamp-2">
                            Private space for career growth, feedback, and personal alignment.
                        </p>

                        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-8">
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">30m Duration</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Lock className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Private</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">AI Notes: <span className="text-white">Off</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <VideoOff className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Recording: <span className="text-white">Off</span></span>
                            </div>
                        </div>

                        <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase mb-1">Popularity</span>
                                <span className="text-xs font-bold text-zinc-300">Used 312 times</span>
                            </div>
                            <button className="text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 hover:bg-[#FA5431]/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors">
                                Use Template
                            </button>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div className="bg-[#151517] border border-white/5 rounded-3xl p-6 flex flex-col hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 group">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-5 group-hover:scale-110 transition-transform">
                            <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Project Kickoff</h3>
                        <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-6 h-[40px] line-clamp-2">
                            Define project scope, goals, and team roles for new initiatives.
                        </p>

                        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-8">
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">60m Duration</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Project Team</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Video className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Recording: <span className="text-white">On</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-green-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-green-500">AI Notes: On</span>
                            </div>
                        </div>

                        <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase mb-1">Popularity</span>
                                <span className="text-xs font-bold text-zinc-300">Used 34 times</span>
                            </div>
                            <button className="text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 hover:bg-[#FA5431]/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors">
                                Use Template
                            </button>
                        </div>
                    </div>

                    {/* Card 6 */}
                    <div className="bg-[#151517] border border-white/5 rounded-3xl p-6 flex flex-col hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 group">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 mb-5 group-hover:scale-110 transition-transform">
                            <svg className="w-5 h-5 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5" />
                                <path d="M9 18h6" />
                                <path d="M10 22h4" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Brainstorming Session</h3>
                        <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-6 h-[40px] line-clamp-2">
                            Creative collaboration to generate new ideas and solve complex problems.
                        </p>

                        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-8">
                            <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">90m Duration</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Creative Team</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">AI Ideation: <span className="text-white">On</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Video className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Recording: <span className="text-white">On</span></span>
                            </div>
                        </div>

                        <div className="mt-auto pt-5 border-t border-white/5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-zinc-500 tracking-widest uppercase mb-1">Popularity</span>
                                <span className="text-xs font-bold text-zinc-300">Used 58 times</span>
                            </div>
                            <button className="text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 hover:bg-[#FA5431]/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors">
                                Use Template
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Stats Pills */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Stat 1 */}
                    <div className="bg-[#18181B] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-emerald-500/20 transition-colors group">
                        <div className="w-10 h-10 rounded-full border border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 group-hover:scale-110 transition-transform">
                            <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-0.5">Success Rate</span>
                            <span className="text-xl font-bold text-white">98.2%</span>
                        </div>
                    </div>

                    {/* Stat 2 */}
                    <div className="bg-[#18181B] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-blue-500/20 transition-colors group">
                        <div className="w-10 h-10 rounded-full border border-blue-500/20 bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0 group-hover:scale-110 transition-transform">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-0.5">Weekly Growth</span>
                            <span className="text-xl font-bold text-white">+12%</span>
                        </div>
                    </div>

                    {/* Stat 3 */}
                    <div className="bg-[#18181B] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-orange-500/20 transition-colors group">
                        <div className="w-10 h-10 rounded-full border border-orange-500/20 bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0 group-hover:scale-110 transition-transform">
                            <Timer className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-0.5">Avg. Prep Time</span>
                            <span className="text-xl font-bold text-white">2.4m</span>
                        </div>
                    </div>

                    {/* Stat 4 */}
                    <div className="bg-[#18181B] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-purple-500/20 transition-colors group">
                        <div className="w-10 h-10 rounded-full border border-purple-500/20 bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-110 transition-transform">
                            <LayoutList className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-0.5">Usage</span>
                            <span className="text-xl font-bold text-white">458<span className="text-sm text-zinc-500">/mo</span></span>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
