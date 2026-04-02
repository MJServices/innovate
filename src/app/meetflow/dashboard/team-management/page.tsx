"use client";

import React from "react";
import {
    Search, Bell, ChevronDown, Download, UserPlus,
    Users, ShieldCheck, Mail, MoreHorizontal, Check, RefreshCw, UserCog, Trash2, ChevronLeft, ChevronRight
} from "lucide-react";
import Link from 'next/link';

export default function TeamManagementPage() {
    const [activeTab, setActiveTab] = React.useState("All Members");

    return (
        <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans flex-col selection:bg-orange-500/30 pb-20">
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
                    <span className="text-white">Team Management</span>
                </div>

                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">Team Management</h2>
                        <p className="text-sm text-zinc-400 font-medium">Control your organization's permissions and monitor seat usage for the current billing cycle.</p>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#18181B] hover:bg-[#202023] border border-white/5 active:scale-[0.98] text-white font-bold py-2.5 px-5 sm:px-6 rounded-xl transition-all text-sm h-11">
                            <Download className="w-4 h-4" /> Export List
                        </button>
                        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-bold py-2.5 px-5 sm:px-6 rounded-xl shadow-lg shadow-orange-600/20 transition-all text-sm h-11">
                            <UserPlus className="w-4 h-4" /> Invite Member
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-8">
                    {/* Card 1 */}
                    <div className="bg-[#18181B] border border-[#FA5431]/20 rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden group hover:border-[#FA5431]/40 transition-colors">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#FA5431]" />
                        <div className="w-12 h-12 bg-[#FA5431] rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(250,84,49,0.3)]">
                            <Users className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1">TOTAL SEATS</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-white">25</span>
                                <span className="text-xs font-semibold text-zinc-500">/ 100 available</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-[#18181B] border border-white/5 rounded-2xl p-5 flex items-center gap-4 hover:border-emerald-500/30 transition-colors group">
                        <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                            <ShieldCheck className="w-6 h-6 text-emerald-500" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1">ACTIVE USERS</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-white">23</span>
                                <span className="text-xs font-bold text-emerald-500">+2 this week</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#18181B] border border-white/5 rounded-2xl p-5 flex items-center gap-4 hover:border-[#FA5431]/30 transition-colors group">
                        <div className="w-12 h-12 bg-zinc-800 border border-white/10 rounded-xl flex items-center justify-center shrink-0">
                            <Mail className="w-6 h-6 text-zinc-400" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1">PENDING INVITATIONS</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-white">2</span>
                                <span className="text-[10px] font-bold bg-[#FA5431]/10 text-[#FA5431] px-2 py-0.5 rounded border border-[#FA5431]/20">require action</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-[#18181B] border border-white/5 rounded-2xl flex flex-col overflow-hidden relative pb-16">

                    {/* Table Filters/Header */}
                    <div className="p-4 sm:p-5 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="relative w-full sm:w-[350px]">
                            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Search members by name, email or department..."
                                className="w-full bg-[#111113] border border-white/5 rounded-lg pl-9 pr-4 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FA5431]/50 transition-colors"
                            />
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4 text-xs font-bold">
                            <span className="text-zinc-500">Show:</span>
                            <button onClick={() => setActiveTab("All Members")} className={activeTab === "All Members" ? "text-[#FA5431] border-b-2 border-[#FA5431] pb-1" : "text-zinc-400 hover:text-white transition-colors pb-1"}>All Members</button>
                            <button onClick={() => setActiveTab("Admins")} className={activeTab === "Admins" ? "text-[#FA5431] border-b-2 border-[#FA5431] pb-1" : "text-zinc-400 hover:text-white transition-colors pb-1"}>Admins</button>
                            <button onClick={() => setActiveTab("Billing")} className={activeTab === "Billing" ? "text-[#FA5431] border-b-2 border-[#FA5431] pb-1" : "text-zinc-400 hover:text-white transition-colors pb-1"}>Billing</button>
                        </div>
                    </div>

                    {/* Table View */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[900px]">
                            <thead>
                                <tr className="border-b border-white/5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                                    <th className="p-4 pl-6 w-[50px]">
                                        <div className="w-4 h-4 rounded border border-zinc-600 bg-[#111113] cursor-pointer" />
                                    </th>
                                    <th className="p-4 font-bold">User</th>
                                    <th className="p-4 font-bold">Role</th>
                                    <th className="p-4 font-bold">Department</th>
                                    <th className="p-4 font-bold">Last Active</th>
                                    <th className="p-4 font-bold">Meetings</th>
                                    <th className="p-4 font-bold">Status</th>
                                    <th className="p-4 w-[50px]"></th>
                                </tr>
                            </thead>
                            <tbody className="text-xs sm:text-sm">
                                {/* Row 1 */}
                                <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                    <td className="p-4 pl-6">
                                        <div className="w-4 h-4 rounded border border-zinc-600 bg-[#111113] cursor-pointer" />
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src="https://i.pravatar.cc/150?u=4" className="w-8 h-8 rounded-full bg-zinc-800 object-cover" />
                                            <div className="flex flex-col">
                                                <span className="font-bold text-white">Sarah Jenkins</span>
                                                <span className="text-[11px] text-zinc-500 font-medium">sarah.j@meetflow.com</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-zinc-300 font-medium">Member</td>
                                    <td className="p-4 text-zinc-300 font-medium">Product Design</td>
                                    <td className="p-4 text-zinc-300 font-medium">2 hours ago</td>
                                    <td className="p-4 text-white font-bold">124</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded w-max">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            <span className="text-[9px] font-bold uppercase tracking-widest">ACTIVE</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-zinc-500 hover:text-white cursor-pointer transition-colors">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </td>
                                </tr>

                                {/* Row 2 */}
                                <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                    <td className="p-4 pl-6">
                                        <div className="w-4 h-4 rounded border border-zinc-600 bg-[#111113] cursor-pointer" />
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-8 h-8 rounded-full bg-zinc-800 object-cover" />
                                            <div className="flex flex-col">
                                                <span className="font-bold text-white">Michael Chen</span>
                                                <span className="text-[11px] text-zinc-500 font-medium">michael.c@meetflow.com</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-white font-bold">Admin</td>
                                    <td className="p-4 text-zinc-300 font-medium">Engineering</td>
                                    <td className="p-4 text-zinc-300 font-medium">Yesterday</td>
                                    <td className="p-4 text-white font-bold">89</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded w-max">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            <span className="text-[9px] font-bold uppercase tracking-widest">ACTIVE</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-zinc-500 hover:text-white cursor-pointer transition-colors">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </td>
                                </tr>

                                {/* Row 3 (Selected) */}
                                <tr className="border-b border-white/5 bg-[#FA5431]/[0.02] hover:bg-[#FA5431]/[0.04] transition-colors relative">
                                    <td className="p-4 pl-6 relative">
                                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#FA5431]" />
                                        <div className="w-4 h-4 rounded bg-[#FA5431] flex items-center justify-center cursor-pointer shadow-sm shadow-[#FA5431]/20">
                                            <Check className="w-3 h-3 text-white stroke-[3]" />
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#FA5431] flex items-center justify-center text-xs font-bold text-white shadow-sm shadow-[#FA5431]/20">
                                                RJ
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-white">Riley Jones</span>
                                                <span className="text-[11px] text-zinc-500 font-medium">riley.j@meetflow.com</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-zinc-300 font-medium">Member</td>
                                    <td className="p-4 text-zinc-300 font-medium">Marketing</td>
                                    <td className="p-4 text-zinc-500 font-medium italic">Never</td>
                                    <td className="p-4 text-zinc-500 font-bold">0</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1.5 bg-[#FA5431]/10 text-[#FA5431] border border-[#FA5431]/20 px-2 py-1 rounded w-max">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#FA5431]" />
                                            <span className="text-[9px] font-bold uppercase tracking-widest">PENDING</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-zinc-500 hover:text-white cursor-pointer transition-colors">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </td>
                                </tr>

                                {/* Row 4 */}
                                <tr className="hover:bg-white/[0.02] transition-colors">
                                    <td className="p-4 pl-6">
                                        <div className="w-4 h-4 rounded border border-zinc-600 bg-[#111113] cursor-pointer" />
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src="https://i.pravatar.cc/150?u=11" className="w-8 h-8 rounded-full bg-zinc-800 object-cover" />
                                            <div className="flex flex-col">
                                                <span className="font-bold text-white">David Miller</span>
                                                <span className="text-[11px] text-zinc-500 font-medium">david.m@meetflow.com</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-zinc-300 font-medium">Member</td>
                                    <td className="p-4 text-zinc-300 font-medium">Sales</td>
                                    <td className="p-4 text-zinc-300 font-medium">5 mins ago</td>
                                    <td className="p-4 text-white font-bold">452</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded w-max">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            <span className="text-[9px] font-bold uppercase tracking-widest">ACTIVE</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-zinc-500 hover:text-white cursor-pointer transition-colors">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Table Footer */}
                    <div className="p-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500 font-medium">
                        <span>Showing 1 to 10 of 23 members</span>
                        <div className="flex items-center gap-1">
                            <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/5 transition-colors border border-transparent"><ChevronLeft className="w-4 h-4" /></button>
                            <button className="w-7 h-7 rounded border border-[#FA5431]/20 bg-[#FA5431]/10 text-[#FA5431] font-bold flex items-center justify-center">1</button>
                            <button className="w-7 h-7 rounded hover:bg-white/5 transition-colors text-white font-medium flex items-center justify-center">2</button>
                            <button className="w-7 h-7 rounded hover:bg-white/5 transition-colors text-white font-medium flex items-center justify-center">3</button>
                            <button className="w-7 h-7 rounded hover:bg-white/5 transition-colors border border-transparent flex items-center justify-center"><ChevronRight className="w-4 h-4" /></button>
                        </div>
                    </div>

                    {/* Floating Action Bar */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-[#1C1C1E] border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.8)] rounded-2xl flex items-center p-2 w-max max-w-[95%] overflow-x-auto hide-scrollbar z-20">
                        <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/5 mr-2 shrink-0">
                            <div className="w-5 h-5 rounded-full bg-[#FA5431] flex items-center justify-center text-white text-[10px] font-bold">1</div>
                            <div className="flex flex-col leading-none gap-1 pt-0.5">
                                <span className="text-xs font-bold text-white">Member selected</span>
                                <span className="text-[10px] font-medium text-zinc-400">Apply actions to Riley Jones</span>
                            </div>
                        </div>

                        <div className="h-8 w-[1px] bg-white/10 mx-2 shrink-0" />

                        <div className="flex items-center gap-1 pr-1 shrink-0">
                            <button className="flex items-center gap-2 hover:bg-white/10 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-colors whitespace-nowrap">
                                <RefreshCw className="w-3.5 h-3.5 text-zinc-400" /> Resend Invite
                            </button>
                            <button className="flex items-center gap-2 hover:bg-white/10 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-colors whitespace-nowrap">
                                <UserCog className="w-3.5 h-3.5 text-zinc-400" /> Change Role
                            </button>
                            <button className="flex items-center gap-2 hover:bg-red-500/10 px-4 py-2.5 rounded-xl text-xs font-bold text-red-500 transition-colors group whitespace-nowrap">
                                <Trash2 className="w-3.5 h-3.5 text-red-500" /> Delete
                            </button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
