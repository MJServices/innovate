"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Eye, Mail, Lock, Building, User, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SignupPage() {
  const supabase = createClient();
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Failsafe client-side intercept for already authenticated users
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.push("/meetflow/dashboard");
      }
    });
  }, [supabase.auth, router]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          organization: organization,
        },
      },
    });

    if (error) {
      setError(error.message);
    } else {
      // Seamless Onboarding: Redirect to welcome screen
      router.push("/meetflow/welcome");
    }
  };
  return (
    <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500/30 relative overflow-hidden">
      {/* Liquid Background */}
      <div className="mesh-gradient opacity-40 shrink-0" />
      {/* Left Panel: Hero */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden flex-col p-20 justify-between border-r border-white/10 backdrop-blur-3xl">
        {/* Background Accents (Subtle layer behind mesh) */}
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-7xl font-black leading-[1.05] tracking-tight mb-8"
          >
            Turn Meetings<br />Into <span className="text-gradient">Action.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-zinc-400 font-medium leading-relaxed mb-12 max-w-md"
          >
            AI-powered intelligence that transforms complex discussions into 
            vibrant, executable outcomes. Experience the future of team synergy.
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
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 lg:p-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[520px] glass-card rounded-[3rem] p-8 sm:p-12 lg:p-14 shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative overflow-hidden group"
        >
          {/* Internal Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#FA5431]/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-[#FA5431]/20 transition-all duration-700" />
          {/* Tabs */}
          <div className="flex gap-8 mb-10 border-b border-white/5">
            <Link href="/meetflow/login" className="pb-4 text-[13px] font-semibold text-zinc-500 hover:text-white transition-colors cursor-pointer capitalize">
              Sign In
            </Link>
            <Link href="/meetflow/signup" className="relative pb-4 text-[13px] font-semibold text-white transition-colors cursor-pointer capitalize">
              Sign Up
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FA5431]" />
            </Link>
          </div>

          {/* Form Header */}
          <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-white text-center sm:text-left">Create your account</h3>

          {/* Sign Up Form */}
          <form className="space-y-6" onSubmit={handleSignup}>
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-[#FA5431] text-[10px] font-black text-center bg-[#FA5431]/5 py-4 rounded-2xl border border-[#FA5431]/20 uppercase tracking-[0.2em]"
              >
                {error}
              </motion.div>
            )}
            
            <div className="space-y-2.5">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 px-1">Full Name</label>
              <div className="relative group">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 focus:outline-none focus:ring-2 focus:ring-[#FA5431]/30 focus:border-[#FA5431]/40 transition-all placeholder:text-zinc-600 text-sm font-bold backdrop-blur-md hover:bg-white/10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 px-1">Organization</label>
              <div className="relative group">
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="MeetFlow Inc."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 focus:outline-none focus:ring-2 focus:ring-[#FA5431]/30 focus:border-[#FA5431]/40 transition-all placeholder:text-zinc-600 text-sm font-bold backdrop-blur-md hover:bg-white/10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 px-1">Email Address</label>
              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@meetflow.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 focus:outline-none focus:ring-2 focus:ring-[#FA5431]/30 focus:border-[#FA5431]/40 transition-all placeholder:text-zinc-600 text-sm font-bold backdrop-blur-md hover:bg-white/10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 px-1">Password</label>
              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 focus:outline-none focus:ring-2 focus:ring-[#FA5431]/30 focus:border-[#FA5431]/40 transition-all placeholder:text-zinc-600 text-sm font-bold backdrop-blur-md hover:bg-white/10"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-[#FA5431] hover:bg-[#FF6B4A] text-white font-black py-4.5 rounded-2xl transition-all shadow-[0_15px_35px_rgba(250,84,49,0.3)] mt-4 text-sm uppercase tracking-widest h-[58px]"
            >
              Start Creating
            </motion.button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
              <span className="bg-[#111113] px-4 text-zinc-600">Or Continue With</span>
            </div>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-4 text-xs font-black transition-all text-white backdrop-blur-md"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-4 text-xs font-black transition-all text-white backdrop-blur-md"
            >
              <svg className="w-5 h-5" viewBox="0 0 23 23">
                <path fill="#f3f3f3" d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z" />
              </svg>
              Microsoft
            </motion.button>
          </div>

          {/* Footer */}
          <p className="mt-8 text-center text-[10px] text-zinc-600 leading-relaxed font-semibold">
            By continuing, you agree to our <br />
            <a href="#" className="text-[#FA5431] hover:underline transition-colors">Terms of Service</a> and <a href="#" className="text-[#FA5431] hover:underline transition-colors">Privacy Policy</a>
          </p>
        </motion.div>
      </div>

    </div>
  );
}
