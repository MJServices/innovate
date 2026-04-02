"use client";

import React from "react";
import {
    Search, Bell, ChevronDown, User, Lock, Settings2,
    Shield, Palette, Blocks, CreditCard, UploadCloud, Linkedin, Twitter
} from "lucide-react";
import Link from 'next/link';

export default function ProfilePage() {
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
                    <button onClick={() => window.location.href = '/meetflow/dashboard/notification'} className="text-zinc-400 hover:text-white relative cursor-pointer active:scale-95 transition-transform">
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
            <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8 items-start">

                {/* Left Sidebar Menu */}
                <aside className="w-full md:w-64 pt-2 hidden sm:flex flex-col gap-1 sticky top-28 shrink-0">
                    <button className="flex items-center w-full text-left bg-[#FA5431]/5 text-[#FA5431] border-l-2 border-[#FA5431] py-3 pl-4 pr-4 gap-3 font-semibold text-sm transition-colors rounded-r-lg">
                        <User className="w-4 h-4" /> Profile
                    </button>
                    <button className="flex items-center w-full text-left text-zinc-400 hover:text-white hover:bg-white/5 py-3 pl-[18px] pr-4 gap-3 font-semibold text-sm transition-colors rounded-lg">
                        <Lock className="w-4 h-4" /> Account
                    </button>
                    <button className="flex items-center w-full text-left text-zinc-400 hover:text-white hover:bg-white/5 py-3 pl-[18px] pr-4 gap-3 font-semibold text-sm transition-colors rounded-lg">
                        <Settings2 className="w-4 h-4" /> Preferences
                    </button>
                    <button className="flex items-center w-full text-left text-zinc-400 hover:text-white hover:bg-white/5 py-3 pl-[18px] pr-4 gap-3 font-semibold text-sm transition-colors rounded-lg">
                        <Bell className="w-4 h-4" /> Notifications
                    </button>
                    <button className="flex items-center w-full text-left text-zinc-400 hover:text-white hover:bg-white/5 py-3 pl-[18px] pr-4 gap-3 font-semibold text-sm transition-colors rounded-lg">
                        <Shield className="w-4 h-4" /> Privacy
                    </button>
                    <button className="flex items-center w-full text-left text-zinc-400 hover:text-white hover:bg-white/5 py-3 pl-[18px] pr-4 gap-3 font-semibold text-sm transition-colors rounded-lg">
                        <Palette className="w-4 h-4" /> Appearance
                    </button>
                    <button className="flex items-center w-full text-left text-zinc-400 hover:text-white hover:bg-white/5 py-3 pl-[18px] pr-4 gap-3 font-semibold text-sm transition-colors rounded-lg">
                        <Blocks className="w-4 h-4" /> Integrations
                    </button>
                    <button className="flex items-center w-full text-left text-zinc-400 hover:text-white hover:bg-white/5 py-3 pl-[18px] pr-4 gap-3 font-semibold text-sm transition-colors rounded-lg">
                        <CreditCard className="w-4 h-4" /> Billing
                    </button>
                </aside>

                {/* Main Form Fields */}
                <div className="flex-1 w-full flex flex-col gap-6 max-w-[800px] pb-24">

                    {/* User Header Panel */}
                    <div className="bg-[#18181A] border border-white/5 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
                        <div className="relative group cursor-pointer shrink-0">
                            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/10 bg-zinc-800 flex items-center justify-center">
                                <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Alex Sterling" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity border-2 border-[#FA5431]">
                                <UploadCloud className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <div className="flex flex-col text-center sm:text-left">
                            <h2 className="text-xl font-bold text-white mb-1">Alex Sterling</h2>
                            <p className="text-sm font-medium text-zinc-400 mb-2">Product Lead @ MeetFlow</p>
                            <p className="text-[10px] text-[#FA5431] font-medium tracking-wide">JPG, GIF or PNG. Max size 2MB.</p>
                        </div>
                    </div>

                    {/* Personal Information Panel */}
                    <div className="bg-[#18181A] border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col">
                        <h3 className="text-base font-bold text-white mb-6 border-b border-white/5 pb-4">Personal Information</h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                            <div className="flex flex-col">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    defaultValue="Alex Sterling"
                                    className="w-full bg-[#111113] border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FA5431]/50 transition-colors"
                                />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1">Display Name</label>
                                <input
                                    type="text"
                                    defaultValue="AlexS"
                                    className="w-full bg-[#111113] border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FA5431]/50 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                            <div className="flex flex-col relative w-full">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1">Email Address</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        disabled
                                        defaultValue="alex@meetflow.io"
                                        className="w-full bg-[#111113] border border-white/5 rounded-xl pl-4 pr-10 py-3 text-sm text-zinc-500 cursor-not-allowed"
                                    />
                                    <Lock className="w-3.5 h-3.5 text-zinc-600 absolute right-4 top-1/2 -translate-y-1/2" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1">Job Title</label>
                                <input
                                    type="text"
                                    defaultValue="Product Lead"
                                    className="w-full bg-[#111113] border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FA5431]/50 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                            <div className="flex flex-col">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1">Department</label>
                                <div className="relative">
                                    <select className="w-full bg-[#111113] border border-white/5 rounded-xl pl-4 pr-10 py-3 text-sm text-white focus:outline-none focus:border-[#FA5431]/50 transition-colors appearance-none cursor-pointer">
                                        <option>Product Management</option>
                                        <option>Engineering</option>
                                        <option>Design</option>
                                        <option>Marketing</option>
                                    </select>
                                    <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1">Time Zone</label>
                                <div className="relative">
                                    <select className="w-full bg-[#111113] border border-white/5 rounded-xl pl-4 pr-10 py-3 text-sm text-white focus:outline-none focus:border-[#FA5431]/50 transition-colors appearance-none cursor-pointer">
                                        <option>(GMT-08:00) Pacific Time (US & Canada)</option>
                                        <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                                        <option>(GMT+00:00) London</option>
                                    </select>
                                    <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1">Bio</label>
                            <textarea
                                rows={4}
                                defaultValue="Product Lead at MeetFlow. Passionate about building tools that help teams communicate better and reclaim their time. Obsessed with clean UI and high-impact workflows."
                                className="w-full bg-[#111113] border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FA5431]/50 transition-colors resize-none mb-2"
                            />
                            <span className="text-[10px] text-zinc-600 font-medium ml-1">Use description for your profile. Maximum 500 characters.</span>
                        </div>
                    </div>

                    {/* Social Links Panel */}
                    <div className="bg-[#18181A] border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col mb-4">
                        <h3 className="text-base font-bold text-white mb-6 border-b border-white/5 pb-4">Social Links</h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col relative w-full">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1 flex items-center gap-1.5">
                                    <Linkedin className="w-3 h-3" /> LinkedIn
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://linkedin.com/in/username"
                                    className="w-full bg-[#111113] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FA5431]/50 transition-colors"
                                />
                            </div>
                            <div className="flex flex-col relative w-full">
                                <label className="text-[11px] text-zinc-400 font-bold mb-1.5 ml-1 flex items-center gap-1.5">
                                    <Twitter className="w-3 h-3" /> X / Twitter
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://twitter.com/username"
                                    className="w-full bg-[#111113] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FA5431]/50 transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 mt-2">
                        <button className="bg-[#18181B] border border-white/10 hover:bg-white/5 text-white py-2.5 px-6 rounded-xl text-xs font-bold transition-all">
                            Reset
                        </button>
                        <button className="bg-[#FA5431] hover:bg-[#FF6B4A] text-white py-2.5 px-6 rounded-xl text-xs font-bold shadow-[0_8px_20px_rgba(250,84,49,0.25)] transition-all">
                            Save Changes
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
}
