"use client";

import React from "react";
import { motion } from "framer-motion";
import { X, Check, User, Calendar, Users, BookOpen, PlayCircle, HelpCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ReadySetupPage() {
    const router = useRouter();

    const steps = [
        { num: 1, label: "WELCOME", state: "past", href: "/meetflow/welcome" },
        { num: 2, label: "PROFILE", state: "past", href: "/meetflow/profile-setup" },
        { num: 3, label: "CALENDAR", state: "past", href: "/meetflow/calender" },
        { num: 4, label: "TEAM", state: "past", href: "/meetflow/team" },
        { num: 5, label: "READY", state: "active", href: "/meetflow/ready" },
    ];

    return (
        <div className="flex min-h-[100dvh] bg-[#0A0A0B] text-white font-sans flex-col selection:bg-orange-500/30 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-[-10%] left-[10%] sm:left-[20%] w-[80%] h-[500px] bg-[#FA5431]/10 blur-[120px] rounded-[100%] pointer-events-none z-0" />
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#FA5431]/5 to-transparent pointer-events-none z-0" />

            {/* Header */}
            <header className="flex justify-between items-center p-6 lg:p-8 lg:px-16 w-full relative z-20">
                {/* Logo */}
                <div
                    className="flex flex-col items-start cursor-pointer border-b-0"
                    onClick={() => router.push("/meetflow/login")}
                >
                    <h1 className="text-xl font-black tracking-[0.25em] font-sans flex items-center">
                        <span className="text-[#FA5431]">MEET</span>
                        <span className="text-white">FLOW</span>
                    </h1>
                    <svg
                        className="w-[100px] h-[12px] -mt-1"
                        viewBox="0 0 124 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <defs>
                            <linearGradient id="logo-line-gradient-top" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="50%" stopColor="#FA5431" />
                                <stop offset="50%" stopColor="white" />
                            </linearGradient>
                        </defs>
                        <path
                            d="M3 12C32 16 82 14 121 3"
                            stroke="url(#logo-line-gradient-top)"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>

                {/* Exit Setup */}
                <button
                    className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-[10px] md:text-xs font-semibold tracking-widest uppercase"
                    onClick={() => router.push("/meetflow/login")}
                >
                    <span className="hidden sm:inline">Exit Setup</span>
                    <X className="w-5 h-5 sm:w-4 sm:h-4" />
                </button>
            </header>

            {/* Main Content Setup */}
            <main className="flex-1 flex flex-col items-center justify-start sm:justify-center relative px-4 sm:px-6 z-10 w-full max-w-5xl mx-auto pb-8 sm:pb-0 sm:-mt-10">

                {/* Stepper */}
                <div className="w-full max-w-2xl flex items-center justify-between mb-8 sm:mb-10 relative px-2 sm:px-0">
                    {/* Connecting Line background */}
                    <div className="absolute top-4 sm:top-5 left-[10%] right-[10%] h-[1px] bg-white/10 z-0"></div>

                    {/* Active Connecting Line (Progress) - reached end */}
                    <div className="absolute top-4 sm:top-5 left-[10%] right-[10%] h-[1px] bg-[#FA5431] z-0"></div>

                    {steps.map((step) => (
                        <div
                            key={step.label}
                            onClick={() => router.push(step.href)}
                            className="flex flex-col items-center relative z-10 gap-2 sm:gap-3 cursor-pointer group"
                        >
                            {step.state === "active" ? (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.4)]">
                                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            ) : (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0A0A0B] border border-[#FA5431] flex items-center justify-center group-hover:bg-[#FA5431]/10 transition-colors">
                                    <span className="text-xs sm:text-sm font-bold text-[#FA5431]">{step.num}</span>
                                </div>
                            )}
                            <span className={`text-[8px] sm:text-[10px] tracking-widest font-bold uppercase hidden sm:block transition-colors ${step.state === "active" ? "text-white" : "text-[#FA5431]"}`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Main Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full max-w-[700px] bg-[#111113] border border-white/5 rounded-3xl sm:rounded-[32px] p-6 sm:p-8 lg:p-12 flex flex-col relative overflow-hidden shadow-2xl"
                >
                    {/* Top Central Icon Graphic */}
                    <div className="relative flex items-center justify-center h-24 sm:h-32 mb-4">
                        {/* Floating elements */}
                        <motion.div
                            animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-2 left-1/3 w-2 h-2 rounded-full bg-[#FA5431]"
                        />
                        <motion.div
                            animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute bottom-4 right-1/4 w-3 h-3 rounded-full bg-[#FA5431]/60"
                        />
                        <motion.div
                            animate={{ rotate: [0, 15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-4 right-1/3"
                        >
                            <svg className="w-4 h-4 text-[#FA5431]" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                        </motion.div>
                        <motion.div
                            animate={{ rotate: [0, -20, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-6 left-1/4"
                        >
                            <svg className="w-3 h-3 text-[#FA5431]" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                            </svg>
                        </motion.div>

                        {/* Main Check Circle */}
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FA5431]/20 rounded-full flex items-center justify-center border-4 border-[#111113] shadow-[0_0_30px_rgba(250,84,49,0.3)] relative z-10">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FA5431] rounded-full flex items-center justify-center text-white">
                                <Check className="w-6 h-6 sm:w-8 sm:h-8 stroke-[3]" />
                            </div>
                        </div>
                    </div>

                    {/* Header text */}
                    <div className="mb-8 text-center">
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-white flex items-center justify-center gap-2">
                            You&apos;re All Set! <span className="text-2xl">🎉</span>
                        </h2>
                        <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                            Everything is ready. We&apos;ve customized your workspace based on your preferences. Time to boost your productivity!
                        </p>
                    </div>

                    <div className="flex flex-col gap-6 w-full max-w-[560px] mx-auto">

                        {/* Status Highlights */}
                        <div className="grid grid-cols-3 gap-3">
                            <div className="bg-[#18181B] border border-white/5 rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2">
                                <User className="w-5 h-5 text-[#FA5431] mb-1" />
                                <span className="text-xs font-semibold text-white">Profile</span>
                                <div className="flex items-center gap-1 text-[10px] sm:text-xs text-[#FA5431] font-bold">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                                </div>
                            </div>
                            <div className="bg-[#18181B] border border-white/5 rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2">
                                <Calendar className="w-5 h-5 text-[#FA5431] mb-1" />
                                <span className="text-xs font-semibold text-white">Calendar</span>
                                <div className="flex items-center gap-1 text-[10px] sm:text-xs text-[#FA5431] font-bold">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Synced
                                </div>
                            </div>
                            <div className="bg-[#18181B] border border-white/5 rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-2">
                                <Users className="w-5 h-5 text-[#FA5431] mb-1" />
                                <span className="text-xs font-semibold text-white">Team</span>
                                <div className="flex items-center gap-1 text-[10px] sm:text-xs text-[#FA5431] font-bold">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Invited
                                </div>
                            </div>
                        </div>

                        {/* Quick Start Guide */}
                        <div className="bg-[#18181B] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 justify-between">
                            <div className="flex flex-col items-start gap-1.5 flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="text-sm font-bold text-white">Quick Start Guide</h3>
                                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-[#FA5431] bg-[#FA5431]/10 px-2 py-0.5 rounded-full border border-[#FA5431]/20">
                                        Recommended
                                    </span>
                                </div>
                                <p className="text-[11px] sm:text-xs text-zinc-400 text-left leading-relaxed">
                                    Not sure where to begin? Try a test meeting to explore the interface or jump straight into action.
                                </p>
                            </div>
                            <div className="flex sm:flex-col lg:flex-row gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                                <button className="flex-1 sm:flex-none px-4 py-2 sm:py-2.5 rounded-xl border border-white/10 text-xs font-semibold hover:bg-white/5 transition-colors text-white text-center">
                                    Schedule Test
                                </button>
                                <button className="flex-1 sm:flex-none px-4 py-2 sm:py-2.5 rounded-xl bg-white text-black text-xs font-extrabold hover:bg-zinc-200 focus:scale-[0.98] transition-all text-center">
                                    Start Real Meeting
                                </button>
                            </div>
                        </div>

                        {/* Resources */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <button className="bg-[#18181B] hover:bg-[#202023] border border-white/5 rounded-xl p-4 text-left flex items-start gap-3 transition-colors group">
                                <BookOpen className="w-5 h-5 text-[#FA5431] shrink-0" />
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-xs font-bold text-white group-hover:text-zinc-200">User Guide</span>
                                    <span className="text-[10px] font-semibold text-zinc-500">Master the basics</span>
                                </div>
                            </button>
                            <button className="bg-[#18181B] hover:bg-[#202023] border border-white/5 rounded-xl p-4 text-left flex items-start gap-3 transition-colors group">
                                <PlayCircle className="w-5 h-5 text-[#FA5431] shrink-0" />
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-xs font-bold text-white group-hover:text-zinc-200">Video Tutorial</span>
                                    <span className="text-[10px] font-semibold text-zinc-500">Watch 2min intro</span>
                                </div>
                            </button>
                            <button className="bg-[#18181B] hover:bg-[#202023] border border-white/5 rounded-xl p-4 text-left flex items-start gap-3 transition-colors group">
                                <HelpCircle className="w-5 h-5 text-[#FA5431] shrink-0" />
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-xs font-bold text-white group-hover:text-zinc-200">Help Center</span>
                                    <span className="text-[10px] font-semibold text-zinc-500">FAQs & Support</span>
                                </div>
                            </button>
                        </div>

                        {/* Proceed to Dashboard */}
                        <button
                            onClick={() => router.push("/meetflow/dashboard")}
                            className="w-full bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.99] text-white font-bold py-3.5 sm:py-4 rounded-xl transition-all shadow-lg shadow-orange-600/20 text-sm flex items-center justify-center gap-2 mt-2"
                        >
                            Go to Dashboard
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>

                <p className="mt-6 text-[11px] text-zinc-500 font-medium">
                    You can always revisit your onboarding choices in Workspace Settings.
                </p>
            </main>
        </div>
    );
}
