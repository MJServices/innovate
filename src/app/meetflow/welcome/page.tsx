"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Check, X, Sparkles, ArrowRight, CornerDownLeft, Shield, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function WelcomePage() {
    const supabase = createClient();
    const router = useRouter();
    const [name, setName] = React.useState("User");

    useEffect(() => {
        async function getProfile() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setName(user.user_metadata?.full_name?.split(' ')[0] || "User");
            }
        }
        getProfile();
    }, []);

    // Listen for Enter key to continue
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Enter") {
                router.push("/meetflow/profile-setup");
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const steps = [
        { num: 1, label: "WELCOME", active: true, completed: true },
        { num: 2, label: "PROFILE", active: false, completed: false },
        { num: 3, label: "CALENDAR", active: false, completed: false },
        { num: 4, label: "TEAM", active: false, completed: false },
        { num: 5, label: "READY", active: false, completed: false },
    ];

    return (
        <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans flex-col selection:bg-orange-500/30 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-[-10%] left-[10%] sm:left-[20%] w-[80%] h-[500px] bg-[#FA5431]/10 blur-[120px] rounded-[100%] pointer-events-none z-0" />
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#FA5431]/5 to-transparent pointer-events-none z-0" />

            <header className="flex justify-between items-center p-6 lg:p-8 lg:px-16 w-full relative z-20">
                {/* Logo */}
                <div className="flex flex-col items-start cursor-pointer border-b-0">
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
            <main className="flex-1 flex flex-col items-center justify-start sm:justify-center relative px-4 sm:px-6 z-10 w-full max-w-5xl mx-auto pb-12 sm:pb-0 sm:-mt-10">

                {/* Stepper */}
                <div className="w-full max-w-2xl flex items-center justify-between mb-8 sm:mb-12 relative px-2 sm:px-0">
                    {/* Connecting Line background */}
                    <div className="absolute top-4 sm:top-5 left-[10%] right-[10%] h-[1px] bg-white/10 z-0"></div>

                    {steps.map((step, index) => (
                        <div key={step.label} className="flex flex-col items-center relative z-10 gap-2 sm:gap-3">
                            {step.completed ? (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.4)]">
                                    <Check className="w-4 h-4 text-white stroke-[3]" />
                                </div>
                            ) : (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#18181B] border border-white/10 flex items-center justify-center">
                                    <span className="text-xs sm:text-sm font-bold text-zinc-600">{step.num}</span>
                                </div>
                            )}
                            <span className={`text-[8px] sm:text-[10px] tracking-widest font-bold uppercase hidden sm:block ${step.active ? "text-white" : "text-zinc-600"}`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Main Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-[800px] bg-[#111113] border border-white/5 rounded-3xl sm:rounded-[32px] p-6 sm:p-10 lg:p-16 flex flex-col items-center text-center relative overflow-hidden shadow-2xl"
                >
                    {/* AI Powered Badge */}
                    <div className="absolute top-6 right-6 bg-[#18181B] border border-white/5 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm shadow-[#FA5431]/5">
                        <Sparkles className="w-3.5 h-3.5 text-[#FA5431]" />
                        <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">AI Powered</span>
                    </div>

                    {/* Graphics / Icons area */}
                    <div className="relative w-full h-[120px] mb-8 flex items-center justify-center">
                        <div className="relative flex items-center justify-center w-full max-w-[200px]">
                            {/* Left Circle */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2, duration: 0.6 }}
                                className="w-16 h-16 rounded-full border border-dashed border-zinc-600 absolute left-4 flex items-center justify-center"
                            >
                                <Sparkles className="w-4 h-4 text-zinc-600 absolute -top-1 -left-1" />
                            </motion.div>

                            {/* Center Circle */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1, duration: 0.6 }}
                                className="w-24 h-24 rounded-full border border-[#FA5431] shadow-[0_0_30px_rgba(250,84,49,0.2)] z-10 flex items-center justify-center absolute bg-[#111113]"
                            >
                                {/* Inner glow or soft dot if we wanted */}
                            </motion.div>

                            {/* Right Circle */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="w-16 h-16 rounded-full border border-dashed border-zinc-600 absolute right-4 flex items-center justify-center"
                            >
                                <Sparkles className="w-4 h-4 text-[#FA5431] absolute -top-1 -right-1" />
                            </motion.div>
                        </div>
                    </div>

                    {/* Progress Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-[#FA5431]/10 border border-[#FA5431]/20 px-4 py-1.5 rounded-full mb-8 text-[#FA5431] text-[10px] font-bold uppercase tracking-widest flex items-center gap-2"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FA5431]"></div>
                        0/5 Steps Completed
                    </motion.div>

                    {/* Text content */}
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight mb-3 sm:mb-4"
                    >
                        Welcome to MeetFlow, {name}!
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-zinc-400 max-w-md mx-auto mb-8 sm:mb-10 text-xs sm:text-sm leading-relaxed px-4"
                    >
                        You&apos;re about to transform how your team runs meetings. Let&apos;s get you set up in just 3 minutes.
                    </motion.p>

                    {/* Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex flex-col items-center gap-4 w-full"
                    >
                        <button
                            onClick={() => router.push("/meetflow/profile-setup")}
                            className="w-full max-w-[280px] bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.99] text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 text-sm"
                        >
                            Let&apos;s Get Started
                            <ArrowRight className="w-4 h-4" />
                        </button>

                        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest flex items-center gap-1.5">
                            Press <span className="flex items-center justify-center border border-zinc-700 bg-zinc-800/50 rounded px-1.5 py-0.5 text-zinc-400">Enter <CornerDownLeft className="w-2.5 h-2.5 ml-1" /></span> to continue
                        </p>
                    </motion.div>

                </motion.div>

                {/* Footer Badges */}
                <div className="mt-10 flex items-center justify-center gap-8 opacity-60">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                        <Shield className="w-3.5 h-3.5" />
                        End-to-end Encrypted
                    </div>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                        <Zap className="w-3.5 h-3.5" />
                        Instant Sync
                    </div>
                </div>

            </main>
        </div>
    );
}
