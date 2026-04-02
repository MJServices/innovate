"use client";

import React from "react";
import {
    Search, Bell, ChevronDown, HelpCircle, MessageCircle, CalendarPlus,
    Activity, ArrowRight, Zap, Mic2, Sparkles, Video, CheckSquare,
    Blocks, CreditCard, Shield, LifeBuoy, Play, Mail, Users
} from "lucide-react";
import Link from 'next/link';

export default function HelpCenterPage() {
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

            {/* Main Wrapper with decorative glow */}
            <div className="relative flex-1 w-full overflow-hidden">
                {/* Top Center Glow */}
                <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] lg:w-[800px] h-[400px] bg-[#FA5431]/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

                {/* Primary Content Container */}
                <main className="relative z-10 w-full max-w-[900px] mx-auto px-4 sm:px-6 py-12 lg:py-16">

                    {/* Hero Header Unit */}
                    <div className="flex flex-col items-center text-center w-full mb-10">
                        <div className="w-16 h-16 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_30px_rgba(250,84,49,0.3)] mb-6 text-white">
                            <HelpCircle className="w-8 h-8" strokeWidth={2.5} />
                        </div>
                        <h2 className="text-3xl sm:text-[2.5rem] font-bold text-white tracking-tight mb-3">
                            How can we help you?
                        </h2>
                        <p className="text-zinc-400 font-medium text-sm sm:text-base">
                            Search our knowledge base or contact support
                        </p>
                    </div>

                    {/* Search Field */}
                    <div className="w-full max-w-[700px] mx-auto mb-10 relative">
                        <Search className="w-5 h-5 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search for articles, guides, and videos..."
                            className="w-full bg-[#1A1A1D] border border-white/5 rounded-xl pl-12 pr-6 py-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 shadow-lg shadow-black/20"
                        />
                    </div>

                    {/* 3 Quick Action Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16 max-w-[800px] mx-auto">
                        <div className="bg-[#18181A] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:bg-[#1A1A1D] transition-colors cursor-pointer group">
                            <div className="w-10 h-10 rounded-xl bg-[#FA5431]/10 flex items-center justify-center border border-[#FA5431]/20 text-[#FA5431]">
                                <MessageCircle className="w-5 h-5" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white group-hover:text-[#FA5431] transition-colors">Contact Support</span>
                                <span className="text-[11px] text-zinc-500 font-medium">Talk to our experts</span>
                            </div>
                        </div>

                        <div className="bg-[#18181A] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:bg-[#1A1A1D] transition-colors cursor-pointer group">
                            <div className="w-10 h-10 rounded-xl bg-[#FA5431]/10 flex items-center justify-center border border-[#FA5431]/20 text-[#FA5431]">
                                <CalendarPlus className="w-5 h-5" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white group-hover:text-[#FA5431] transition-colors">Schedule Demo</span>
                                <span className="text-[11px] text-zinc-500 font-medium">Explore all features</span>
                            </div>
                        </div>

                        <div className="bg-[#18181A] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:bg-[#1A1A1D] transition-colors cursor-pointer group">
                            <div className="w-10 h-10 rounded-xl bg-[#FA5431]/10 flex items-center justify-center border border-[#FA5431]/20 text-[#FA5431]">
                                <Activity className="w-5 h-5" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white group-hover:text-[#FA5431] transition-colors">System Status</span>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                                    <span className="text-[10px] text-emerald-500 font-bold">All Systems Operational</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Popular Articles */}
                    <div className="mb-14">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white">Popular Articles</h3>
                            <button className="text-xs font-bold text-[#FA5431] hover:text-[#FF6B4A] transition-colors flex items-center gap-1 group">
                                View all articles <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div className="bg-[#1A1A1C] border border-white/5 rounded-2xl p-6 flex flex-col hover:border-white/10 transition-colors cursor-pointer group h-[180px]">
                                <div className="w-8 h-8 rounded-lg text-[#FA5431] mb-4 flex items-center">
                                    <Zap className="w-5 h-5" fill="currentColor" fillOpacity={0.2} />
                                </div>
                                <h4 className="text-[13px] font-bold text-white mb-2 leading-tight">Getting started with MeetFlow</h4>
                                <p className="text-[11px] text-zinc-400 font-medium leading-relaxed mb-auto line-clamp-2">
                                    Learn the basics of setting up your account and hosting your first meeting.
                                </p>
                                <span className="text-[10px] font-bold text-[#FA5431] mt-4 flex items-center gap-1 group-hover:underline">
                                    Read article <ArrowRight className="w-3 h-3" />
                                </span>
                            </div>

                            <div className="bg-[#1A1A1C] border border-white/5 rounded-2xl p-6 flex flex-col hover:border-white/10 transition-colors cursor-pointer group h-[180px]">
                                <div className="w-8 h-8 rounded-lg text-[#FA5431] mb-4 flex items-center">
                                    <Mic2 className="w-5 h-5" fill="currentColor" fillOpacity={0.2} />
                                </div>
                                <h4 className="text-[13px] font-bold text-white mb-2 leading-tight">Configuring Audio & Video</h4>
                                <p className="text-[11px] text-zinc-400 font-medium leading-relaxed mb-auto line-clamp-2">
                                    Troubleshoot microphone and camera issues for a seamless experience.
                                </p>
                                <span className="text-[10px] font-bold text-[#FA5431] mt-4 flex items-center gap-1 group-hover:underline">
                                    Read article <ArrowRight className="w-3 h-3" />
                                </span>
                            </div>

                            <div className="bg-[#1A1A1C] border border-white/5 rounded-2xl p-6 flex flex-col hover:border-white/10 transition-colors cursor-pointer group h-[180px]">
                                <div className="w-8 h-8 rounded-lg text-[#FA5431] mb-4 flex items-center">
                                    <Sparkles className="w-5 h-5" fill="currentColor" fillOpacity={0.2} />
                                </div>
                                <h4 className="text-[13px] font-bold text-white mb-2 leading-tight">Using AI Summaries</h4>
                                <p className="text-[11px] text-zinc-400 font-medium leading-relaxed mb-auto line-clamp-2">
                                    Master the art of AI-generated meeting minutes and action items.
                                </p>
                                <span className="text-[10px] font-bold text-[#FA5431] mt-4 flex items-center gap-1 group-hover:underline">
                                    Read article <ArrowRight className="w-3 h-3" />
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Browse by Category */}
                    <div className="mb-14">
                        <h3 className="text-xl font-light text-zinc-300 mb-6 tracking-wide">Browse by Category</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">

                            {[
                                { name: 'Getting Started', count: 34, icon: <Zap className="w-4 h-4" />, color: 'text-orange-500' },
                                { name: 'Meetings', count: 18, icon: <Video className="w-4 h-4" />, color: 'text-blue-500' },
                                { name: 'AI Features', count: 12, icon: <Sparkles className="w-4 h-4" />, color: 'text-purple-400' },
                                { name: 'Action Items', count: 10, icon: <CheckSquare className="w-4 h-4" />, color: 'text-yellow-500' },
                                { name: 'Integrations', count: 51, icon: <Blocks className="w-4 h-4" />, color: 'text-emerald-500' },
                                { name: 'Account & Billing', count: 9, icon: <CreditCard className="w-4 h-4" />, color: 'text-yellow-400' },
                                { name: 'Privacy & Security', count: 14, icon: <Shield className="w-4 h-4" />, color: 'text-red-500' },
                                { name: 'Troubleshooting', count: 27, icon: <LifeBuoy className="w-4 h-4" />, color: 'text-zinc-400' }
                            ].map((category, idx) => (
                                <div key={idx} className="bg-[#18181B] border border-white/5 rounded-xl p-4 flex items-center justify-between hover:bg-[#1C1C1F] hover:border-white/10 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center ${category.color} group-hover:scale-110 transition-transform`}>
                                            {category.icon}
                                        </div>
                                        <span className="text-xs font-bold text-white">{category.name}</span>
                                    </div>
                                    <span className="text-[10px] font-medium text-zinc-500">{category.count} Articles</span>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Video Tutorials */}
                    <div className="mb-14">
                        <h3 className="text-xl font-light text-zinc-300 mb-6 tracking-wide">Video Tutorials</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                            {/* Video 1 */}
                            <div className="flex flex-col group cursor-pointer">
                                <div className="w-full aspect-[16/9] rounded-xl relative overflow-hidden mb-3 bg-zinc-200">
                                    {/* Mock thumbnail styling based on image */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                                            <Play className="w-5 h-5 text-black/70 ml-1" fill="currentColor" />
                                        </div>
                                    </div>
                                    {/* Right vertical box overlay visible in exact image context */}
                                    <div className="absolute right-0 top-0 bottom-0 w-[5%] bg-zinc-300/50 mix-blend-multiply" />
                                </div>
                                <h4 className="text-[11px] font-bold text-white mb-1 group-hover:text-[#FA5431] transition-colors">How to set up your first workspace</h4>
                                <span className="text-[9px] text-zinc-500 font-medium">Duration: 4:15</span>
                            </div>

                            {/* Video 2 */}
                            <div className="flex flex-col group cursor-pointer">
                                <div className="w-full aspect-[16/9] rounded-xl relative overflow-hidden mb-3 bg-[#E5E5E5]">
                                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute right-0 top-0 bottom-0 w-[5%] bg-zinc-300/50 mix-blend-multiply" />
                                </div>
                                <h4 className="text-[11px] font-bold text-white mb-1 group-hover:text-[#FA5431] transition-colors">Advanced AI Summarization Workflow</h4>
                                <span className="text-[9px] text-zinc-500 font-medium">Duration: 6:45</span>
                            </div>

                            {/* Video 3 */}
                            <div className="flex flex-col group cursor-pointer">
                                <div className="w-full aspect-[16/9] rounded-xl relative overflow-hidden mb-3 bg-[#F4E3D8]">
                                    <div className="absolute inset-0 shadow-[inset_-20px_0_40px_rgba(0,0,0,0.05)]" />
                                    {/* Additional layered box visible in thumbnail 3 */}
                                    <div className="absolute inset-3 right-8 bg-[#F0DACD] shadow-sm rounded-sm" />
                                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <h4 className="text-[11px] font-bold text-white mb-1 group-hover:text-[#FA5431] transition-colors">Configuring SSO and Team Permissions</h4>
                                <span className="text-[9px] text-zinc-500 font-medium">Duration: 8:20</span>
                            </div>

                        </div>
                    </div>

                    {/* Frequently Asked Questions */}
                    <div className="mb-8">
                        <h3 className="text-xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h3>

                        <div className="flex flex-col gap-2 max-w-[700px] mx-auto">
                            <button className="bg-[#1C1C1F] border border-white/5 rounded-xl p-5 flex items-center justify-between text-left hover:bg-[#202024] transition-colors group">
                                <span className="text-xs font-bold text-white group-hover:text-white/90">Can I use MeetFlow on mobile devices?</span>
                                <ChevronDown className="w-4 h-4 text-[#FA5431]" />
                            </button>

                            <button className="bg-[#1C1C1F] border border-white/5 rounded-xl p-5 flex items-center justify-between text-left hover:bg-[#202024] transition-colors group">
                                <span className="text-xs font-bold text-white group-hover:text-white/90">How secure are my meeting recordings?</span>
                                <ChevronDown className="w-4 h-4 text-[#FA5431]" />
                            </button>

                            <button className="bg-[#1C1C1F] border border-white/5 rounded-xl p-5 flex items-center justify-between text-left hover:bg-[#202024] transition-colors group">
                                <span className="text-xs font-bold text-white group-hover:text-white/90">What integrations do you support?</span>
                                <ChevronDown className="w-4 h-4 text-[#FA5431]" />
                            </button>
                        </div>
                    </div>

                </main>
            </div>

            {/* "Still need help?" Footer Area */}
            <div className="w-full bg-[#271D1A] pt-16 pb-8 border-t border-[#FA5431]/10 flex flex-col items-center">
                <div className="max-w-[800px] mx-auto px-4 w-full flex flex-col items-center text-center">

                    <h2 className="text-2xl font-bold text-white mb-3 tracking-tight">Still need help?</h2>
                    <p className="text-xs text-zinc-400 font-medium max-w-[400px] leading-relaxed mb-10">
                        Our dedicated support team is available 24/7 to assist you with any questions or technical challenges.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full mb-16">
                        {/* Live Chat */}
                        <div className="bg-[#1C1513] border border-white/5 rounded-2xl p-6 flex flex-col items-center text-center">
                            <div className="w-10 h-10 rounded-full bg-[#FA5431]/10 flex items-center justify-center text-[#FA5431] mb-4">
                                <MessageCircle className="w-5 h-5" />
                            </div>
                            <h4 className="text-sm font-bold text-white mb-1">Live Chat</h4>
                            <p className="text-[10px] text-zinc-500 font-medium mb-6">Average response time: 2 mins</p>
                            <button className="bg-[#FA5431] hover:bg-[#FF6B4A] text-white text-xs font-bold py-2.5 px-6 rounded-lg w-auto transition-colors mt-auto">
                                Start Chat
                            </button>
                        </div>

                        {/* Email Support */}
                        <div className="bg-[#1C1513] border border-white/5 rounded-2xl p-6 flex flex-col items-center text-center">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#FA5431] mb-4">
                                <Mail className="w-5 h-5" />
                            </div>
                            <h4 className="text-sm font-bold text-white mb-1">Email Support</h4>
                            <p className="text-[10px] text-zinc-500 font-medium mb-6">Average response time: 4 hours</p>
                            <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 px-6 rounded-lg w-auto transition-colors mt-auto border border-white/5">
                                Send Email
                            </button>
                        </div>

                        {/* Community */}
                        <div className="bg-[#1C1513] border border-white/5 rounded-2xl p-6 flex flex-col items-center text-center">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#FA5431] mb-4">
                                <Users className="w-5 h-5" />
                            </div>
                            <h4 className="text-sm font-bold text-white mb-1">Community</h4>
                            <p className="text-[10px] text-zinc-500 font-medium mb-6">Ask fellow users for advice</p>
                            <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 px-6 rounded-lg w-auto transition-colors mt-auto border border-white/5">
                                Visit Forum
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between w-full border-t border-white/10 pt-6">
                        <span className="text-[10px] text-zinc-500 font-medium">© 2024 MeetFlow. All rights reserved.</span>
                        <div className="flex items-center gap-6 mt-4 sm:mt-0">
                            <Link href="#" className="text-[10px] text-zinc-500 hover:text-white font-medium transition-colors">Privacy Policy</Link>
                            <Link href="#" className="text-[10px] text-zinc-500 hover:text-white font-medium transition-colors">Terms of Service</Link>
                            <Link href="#" className="text-[10px] text-zinc-500 hover:text-white font-medium transition-colors">Cookie Settings</Link>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}
