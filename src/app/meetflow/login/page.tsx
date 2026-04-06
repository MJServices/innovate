"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
    const supabase = createClient();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    // Failsafe client-side intercept for already authenticated users
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session) {
                router.push("/meetflow/dashboard");
            }
        });
    }, [supabase.auth, router]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ clientX, clientY, currentTarget }: React.MouseEvent) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    const springTransition = {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        mass: 1
    };

    const fadeIn = {
        initial: { opacity: 0, y: 30, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: springTransition
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
        } else {
            router.push("/meetflow/dashboard");
        }
    };

    return (
        <div 
            onMouseMove={handleMouseMove}
            className="flex min-h-screen bg-[#050506] text-white font-sans selection:bg-orange-500/30 relative overflow-hidden group/main"
        >
            {/* Interactive Spotlight */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover/main:opacity-100 transition-opacity duration-500 z-30"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            800px circle at ${mouseX}px ${mouseY}px,
                            rgba(250, 84, 49, 0.07),
                            transparent 80%
                        )
                    `,
                }}
            />

            {/* Liquid Background */}
            <div className="mesh-gradient opacity-30 shrink-0" />
            {/* Left Panel: Hero */}
            <div className="hidden lg:flex flex-1 relative overflow-hidden flex-col p-20 justify-between border-r border-white/10 backdrop-blur-3xl">
                {/* Background Accents */}
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#FA5431]/10 blur-[120px] rounded-full z-0" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[80%] h-[40%] bg-[#FA5431]/10 blur-[140px] rounded-[100%] z-0" />

                {/* Logo */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative z-10 flex flex-col items-start"
                >
                    <div className="flex items-center gap-4 mb-4 group cursor-pointer">
                        <div className="w-12 h-12 bg-[#FA5431] rounded-2xl flex items-center justify-center shadow-[0_0_25px_rgba(250,84,49,0.4)] transition-transform group-hover:scale-110">
                            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter text-white">MeetFlow</h1>
                    </div>
                </motion.div>

                {/* Hero Text */}
                <div className="relative z-10 max-w-xl">
                    <motion.h2
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={springTransition}
                        className="text-8xl font-black leading-[0.95] tracking-tighter mb-10"
                    >
                        Meetings <br />
                        <span className="text-gradient">Redefined.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...springTransition, delay: 0.2 }}
                        className="text-xl text-zinc-400 font-medium leading-relaxed mb-12 max-w-md"
                    >
                        Experience the gold standard of collaborative intelligence. 
                        Where every word becomes a catalyst for your next big breakthrough.
                    </motion.p>
                </div>

                {/* Stats */}
                <div className="relative z-10 flex flex-col gap-10">
                    {[
                        { value: "10K+", label: "Meetings Analyzed" },
                        { value: "87%", label: "Action Completion" },
                        { value: "47hrs", label: "Time Saved/Month" }
                    ].map((stat, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + (i * 0.1) }}
                            className="flex flex-col"
                        >
                            <p className="text-5xl font-black text-white mb-2">{stat.value}</p>
                            <p className="text-[10px] tracking-[0.3em] text-zinc-500 font-black uppercase">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Right Panel: Form */}
            <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 lg:p-16 relative z-40">
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={springTransition}
                    className="w-full max-w-[520px] glass-card rounded-[3rem] p-8 sm:p-12 lg:px-14 py-16 shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative overflow-hidden group border border-white/10"
                >
                    {/* Internal Glow */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-[#FA5431]/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-[#FA5431]/20 transition-all duration-700 -mr-40 -mt-40" />
                    
                    {/* Tabs */}
                    <div className="flex gap-12 mb-12 border-b border-white/5 relative">
                        <Link href="/meetflow/login" className="pb-6 text-[11px] font-black uppercase tracking-[0.2em] text-white transition-colors cursor-pointer relative">
                            Access Portal
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-[#FA5431] rounded-full shadow-[0_0_15px_rgba(250,84,49,0.5)]" />
                        </Link>
                        <Link href="/meetflow/signup" className="pb-6 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-colors cursor-pointer">
                            Register
                        </Link>
                    </div>

                    {/* Sign In Form */}
                    <form className="space-y-8" onSubmit={handleLogin}>
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-[#FA5431] text-[10px] font-black text-center bg-[#FA5431]/5 py-4 rounded-2xl border border-[#FA5431]/20 uppercase tracking-[0.2em]"
                            >
                                {error}
                            </motion.div>
                        )}
                        <div className="space-y-4">
                            <label className="text-[10px] uppercase tracking-[0.3em] font-black text-zinc-500 px-1">
                                Neural Identifier (Email)
                            </label>
                            <div className="relative group">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.xyz"
                                    className="w-full bg-white/[0.03] border border-white/10 rounded-[1.5rem] px-8 py-5 focus:outline-none focus:border-[#FA5431]/50 focus:bg-white/[0.05] transition-all placeholder:text-zinc-700 text-sm font-bold shadow-inner"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-zinc-500">
                                    Access Key (Password)
                                </label>
                                <a href="#" className="text-[9px] font-black text-[#FA5431] hover:text-[#FF6B4A] transition-colors tracking-[0.2em] uppercase">
                                    Recover Key
                                </a>
                            </div>
                            <div className="relative group">
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/[0.03] border border-white/10 rounded-[1.5rem] px-8 py-5 focus:outline-none focus:border-[#FA5431]/50 focus:bg-white/[0.05] transition-all placeholder:text-zinc-700 text-sm font-bold shadow-inner"
                                    required
                                />
                            </div>
                        </div>

                        <motion.button 
                            variants={fadeIn}
                            initial="initial"
                            animate="animate"
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit" 
                            className="w-full bg-[#FA5431] hover:bg-[#FF6B4A] text-white font-black py-6 rounded-[1.5rem] transition-all shadow-2xl shadow-[#FA5431]/30 !mt-12 text-[11px] uppercase tracking-[0.3em] relative overflow-hidden group/btn"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite] transition-transform" />
                            Initialize Authorization
                        </motion.button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-12">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/5"></div>
                        </div>
                        <div className="relative flex justify-center text-[9px] uppercase tracking-[0.4em] font-black">
                            <span className="bg-[#050506] px-6 text-zinc-600">Cross-Platform Sync</span>
                        </div>
                    </div>

                    {/* Social Auth */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <motion.button 
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center justify-center gap-3 bg-white/[0.03] border border-white/10 rounded-2xl py-5 text-[10px] font-black transition-all text-white uppercase tracking-widest"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Google
                        </motion.button>
                        <motion.button 
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center justify-center gap-3 bg-white/[0.03] border border-white/10 rounded-2xl py-5 text-[10px] font-black transition-all text-white uppercase tracking-widest"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 23 23">
                                <path fill="#f3f3f3" d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z" />
                            </svg>
                            Microsoft
                        </motion.button>
                    </div>

                    {/* Footer */}
                    <div className="mt-12 text-center space-y-4">
                        <p className="text-[9px] text-zinc-600 leading-relaxed font-black uppercase tracking-[0.2em]">
                            Protocol Encryption Enabled <br />
                            <span className="text-zinc-700">v4.2.0 Stable Build</span>
                        </p>
                        <div className="flex justify-center gap-6">
                            <a href="#" className="text-[9px] font-black text-zinc-500 hover:text-[#FA5431] transition-colors uppercase tracking-widest">Legal</a>
                            <a href="#" className="text-[9px] font-black text-zinc-500 hover:text-[#FA5431] transition-colors uppercase tracking-widest">Privacy</a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
