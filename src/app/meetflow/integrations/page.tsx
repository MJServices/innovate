"use client";
import React from "react";
import { Search, Bell, ChevronDown, Check, X, Shield, Send, ChevronRight, FlaskConical } from "lucide-react";
import Link from "next/link";

export default function IntegrationsPage() {
    return (
        <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans flex-col selection:bg-orange-500/30">
            <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20 border-b border-white/5 bg-[#0A0A0B] sticky top-0 z-50">
                <div className="flex items-center gap-8 lg:gap-12">
                    <Link href="/meetflow/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 bg-[#FA5431] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.3)]">
                            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" /></svg>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight">MeetFlow</h1>
                    </Link>
                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-400">
                        <Link href="/meetflow/dashboard" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Dashboard</Link>
                        <Link href="/meetflow/integrations" className="text-white border-b-2 border-[#FA5431] h-16 sm:h-20 flex items-center pt-0.5">Integrations</Link>
                        <Link href="/meetflow/meetings" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Meetings</Link>
                        <Link href="/meetflow/action-items" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Action Items</Link>
                        <Link href="/meetflow/analytics" className="hover:text-white transition-colors h-16 sm:h-20 flex items-center">Analytics</Link>
                    </div>
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                    <div className="hidden md:flex relative items-center">
                        <Search className="w-4 h-4 text-zinc-500 absolute left-3" />
                        <input type="text" placeholder="Global search..." className="bg-[#18181B] border border-white/5 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder:text-zinc-600 w-48 lg:w-64 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all font-medium" />
                    </div>
                    <button className="text-zinc-400 hover:text-white relative">
                        <Bell className="w-5 h-5" />
                        <div className="absolute top-0 right-0 w-2 h-2 bg-[#FA5431] rounded-full border border-[#0A0A0B]"></div>
                    </button>
                    <div className="hidden sm:block w-[1px] h-8 bg-white/10" />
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

            <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col">
                <div className="mb-10">
                    <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">
                        <span className="hover:text-zinc-300 cursor-pointer transition-colors">SETTINGS</span>
                        <ChevronRight className="w-3 h-3" />
                        <span className="hover:text-zinc-300 cursor-pointer transition-colors">INTEGRATIONS</span>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-white">CALENDAR</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 text-white">Connect Your Calendar</h2>
                    <p className="text-sm sm:text-base text-zinc-400 font-medium max-w-2xl leading-relaxed">
                        Sync your schedule to automate meeting links, detect availability, and prevent double-booking across all your platforms.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 relative">
                    <div className="lg:col-span-2 flex flex-col">
                        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">AVAILABLE INTEGRATIONS</span>
                        <div className="flex flex-col gap-5">
                            {/* Google Calendar */}
                            <div className="bg-[#18181B] border border-white/5 hover:border-white/10 hover:-translate-y-1 rounded-[24px] p-6 lg:p-8 flex flex-col transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] group">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm p-2">
                                            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M18.8 3H5.2C3.98497 3 3 3.98497 3 5.2V18.8C3 20.015 3.98497 21 5.2 21H18.8C20.015 21 21 20.015 21 18.8V5.2C21 3.98497 20.015 3 18.8 3Z" fill="#F1F3F4" />
                                                <path d="M19 5V8H5V5C5 4.44772 5.44772 4 6 4H18C18.5523 4 19 4.44772 19 5Z" fill="#4285F4" />
                                                <path d="M11 11H12.5V13.5H11V11ZM11 14.5H12.5V17H11V14.5Z" fill="#188038" />
                                                <path d="M14 11H15.5V17H14V11Z" fill="#188038" />
                                                <path d="M15.5 11H17V12.5H15.5V11ZM15.5 14.5H17V17H15.5V14.5Z" fill="#188038" />
                                                <text x="12" y="16.5" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="bold" fill="#188038" textAnchor="middle" alignmentBaseline="central">31</text>
                                            </svg>
                                        </div>
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="text-lg font-bold text-white">Google Calendar</h3>
                                                <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 bg-white/5 border border-white/10 px-2 py-0.5 rounded">NOT CONNECTED</span>
                                            </div>
                                            <p className="text-sm text-zinc-400 font-medium">Perfect for Google Workspace and personal Gmail accounts.</p>
                                        </div>
                                    </div>
                                    <button className="bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-bold py-2.5 px-6 rounded-xl transition-all text-sm w-full sm:w-auto shadow-lg shadow-orange-600/20">Connect</button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Two-way synchronization</span>
                                    </div>
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Meeting link generation</span>
                                    </div>
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Multiple sub-calendars</span>
                                    </div>
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Real-time availability</span>
                                    </div>
                                </div>
                            </div>
                            {/* Microsoft Outlook */}
                            <div className="bg-[#18181B] border border-white/5 hover:border-white/10 hover:-translate-y-1 rounded-[24px] p-6 lg:p-8 flex flex-col transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] group">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm p-2.5">
                                            <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M4 6.8L11.5 5.5V18.5L4 17.2V6.8Z" fill="#0078D4" />
                                                <path d="M11.5 5.5L20 4V20L11.5 18.5V5.5Z" fill="#28A8EA" />
                                                <path d="M18.8 8L15.3 8L15.3 9.5H17.8L17.8 11L15.3 11V12.5H17.8V14H15.3V15.5H18.8V8Z" fill="#FFFFFF" />
                                                <path d="M9 10C9 10.5523 8.55228 11 8 11C7.44772 11 7 10.5523 7 10C7 9.44772 7.44772 9 8 9C8.55228 9 9 9.44772 9 10Z" fill="#FFFFFF" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="text-lg font-bold text-white">Microsoft Outlook</h3>
                                                <span className="text-[9px] font-bold uppercase tracking-widest text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 px-2 py-0.5 rounded">CONNECTED</span>
                                            </div>
                                            <p className="text-sm text-zinc-400 font-medium max-w-sm">Connect with Office 365, Exchange, or Outlook.com accounts.</p>
                                        </div>
                                    </div>
                                    <button className="bg-transparent border border-white/10 hover:bg-white/5 hover:text-white text-zinc-300 active:scale-[0.98] font-bold py-2.5 px-6 rounded-xl transition-all text-sm w-full sm:w-auto">Disconnect</button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Outlook add-in support</span>
                                    </div>
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Teams link integration</span>
                                    </div>
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Shared calendar sync</span>
                                    </div>
                                    <div className="flex items-center gap-2 group-hover:text-white transition-colors">
                                        <div className="w-4 h-4 rounded-full bg-[#FA5431]/10 flex items-center justify-center shrink-0 text-[#FA5431]"><Check className="w-2.5 h-2.5 stroke-[3]" /></div>
                                        <span className="text-xs font-semibold text-zinc-300">Auto-reply detection</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BOTTOM FIXTURE */}
                        <div className="mt-8 bg-[#1D1614] border border-[#FA5431]/20 rounded-3xl p-6 lg:p-8 flex flex-col xl:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-[0_10px_40px_rgba(250,84,49,0.1)] hover:border-[#FA5431]/40 transition-colors duration-300">
                            <div className="absolute right-0 bottom-0 w-64 h-64 bg-[#FA5431]/10 rounded-full blur-[80px] pointer-events-none" />
                            <div className="absolute left-0 top-0 w-64 h-64 bg-[#FA5431]/5 rounded-full blur-[80px] pointer-events-none" />
                            <div className="flex items-center gap-5 relative z-10 w-full xl:w-auto">
                                <div className="w-12 h-12 bg-[#FA5431]/10 border border-[#FA5431]/30 rounded-2xl flex items-center justify-center shrink-0 text-[#FA5431] shadow-[0_0_15px_rgba(250,84,49,0.2)]">
                                    <FlaskConical className="w-6 h-6" />
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="text-lg font-bold text-white mb-1">Verify Your Setup</h3>
                                    <p className="text-sm text-zinc-400 font-medium max-w-sm leading-relaxed">Ensure your calendar is receiving invites correctly by sending a test meeting invite to yourself.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 w-full xl:w-auto relative z-10 shrink-0">
                                <button className="flex items-center justify-center gap-2 bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-orange-600/20 text-sm flex-1 xl:flex-none">
                                    <Send className="w-4 h-4" /> Send Test Invite
                                </button>
                                <button className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 text-zinc-300 font-bold py-3 px-6 rounded-xl transition-all text-sm flex-1 xl:flex-none">
                                    View Log
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col lg:pt-10">
                        <div className="bg-[#151211] border border-[#FA5431]/10 rounded-[28px] p-6 lg:p-8 flex flex-col relative overflow-hidden h-full shadow-[0_4px_40px_rgba(250,84,49,0.03)] hover:border-[#FA5431]/30 hover:shadow-[0_8px_40px_rgba(250,84,49,0.08)] transition-all duration-300">
                            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#FA5431]/5 to-transparent pointer-events-none" />
                            <h3 className="text-xl font-bold text-white mb-2 relative z-10 text-[22px]">Permissions & Privacy</h3>
                            <p className="text-sm text-zinc-400 font-medium mb-8 relative z-10 leading-relaxed">We only access your free/busy status to facilitate scheduling. Your data is encrypted at rest and in transit.</p>
                            <div className="flex flex-col gap-6 relative z-10 flex-1">
                                <div className="flex flex-col gap-3">
                                    <span className="text-[10px] font-bold text-[#FA5431] uppercase tracking-widest">ALLOWED PERMISSIONS</span>
                                    <div className="flex flex-col gap-3.5">
                                        <div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-500 mt-0.5"><Check className="w-3 h-3 stroke-[3]" /></div><span className="text-sm font-medium text-zinc-300 leading-snug">View calendar events <span className="text-zinc-500">(Free/Busy only)</span></span></div>
                                        <div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-500 mt-0.5"><Check className="w-3 h-3 stroke-[3]" /></div><span className="text-sm font-medium text-zinc-300 leading-snug">Create and delete Meetflow events</span></div>
                                        <div className="flex items-start gap-3"><div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-500 mt-0.5"><Check className="w-3 h-3 stroke-[3]" /></div><span className="text-sm font-medium text-zinc-300 leading-snug">Update meeting descriptions</span></div>
                                    </div>
                                </div>
                                <div className="w-full h-[1px] bg-white/5 my-1" />
                                <div className="flex flex-col gap-3">
                                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">LIMITED PERMISSIONS</span>
                                    <div className="flex flex-col gap-3.5">
                                        <div className="flex items-start gap-3"><div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-red-500 mt-0.5"><X className="w-4 h-4 stroke-[3]" /></div><span className="text-sm font-medium text-zinc-500">Access to private contacts</span></div>
                                        <div className="flex items-start gap-3"><div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-red-500 mt-0.5"><X className="w-4 h-4 stroke-[3]" /></div><span className="text-sm font-medium text-zinc-500">Read or send email content</span></div>
                                        <div className="flex items-start gap-3"><div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-red-500 mt-0.5"><X className="w-4 h-4 stroke-[3]" /></div><span className="text-sm font-medium text-zinc-500">View other user calendars</span></div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-3 relative z-10 w-full bg-white/5 px-4 py-3 rounded-xl border-l-[3px] border-[#FA5431]">
                                <div className="w-8 h-8 rounded-full bg-[#FA5431]/20 flex items-center justify-center shrink-0 text-[#FA5431]">
                                    <Shield className="w-4 h-4" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-white mb-0.5">Enterprise Security</span>
                                    <span className="text-[10px] font-medium text-zinc-500 leading-tight">SOC 2 Type II & GDPR Compliant</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between mt-12 sm:mt-16 pt-8 border-t border-white/5 text-[10px] text-zinc-600 font-bold uppercase tracking-widest pb-6">
                    <p>Meetflow © 2024</p>
                    <div className="flex items-center gap-6 mt-4 sm:mt-0">
                        <a href="#" className="hover:text-zinc-400 transition-colors">TERMS OF SERVICE</a>
                        <a href="#" className="hover:text-zinc-400 transition-colors">HELP CENTER</a>
                    </div>
                </div>
            </main>
        </div>
    );
}
