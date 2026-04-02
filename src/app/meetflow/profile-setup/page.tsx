"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, Camera, Plus, ChevronDown, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ProfileSetupPage() {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    // Form State
    const [fullName, setFullName] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [department, setDepartment] = useState("");
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        async function fetchProfile() {
            setLoading(true);
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) {
                    router.push("/meetflow/login");
                    return;
                }

                const { data: profile, error: profileError } = await supabase
                    .from("profiles")
                    .select("*")
                    .eq("id", user.id)
                    .single();

                if (profile && !profileError) {
                    setFullName(profile.full_name || user.user_metadata?.full_name || "");
                    setAvatarUrl(profile.avatar_url || user.user_metadata?.avatar_url || null);
                    setJobTitle(profile.job_title || "");
                    setDepartment(profile.department || "");
                }
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, [router]);

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setSaving(true);
        setError(null);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const fileExt = file.name.split('.').pop();
            const fileName = `${user.id}-${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath);

            setAvatarUrl(publicUrl);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError(null);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const { error: updateError } = await supabase
                .from("profiles")
                .update({
                    full_name: fullName,
                    avatar_url: avatarUrl,
                    job_title: jobTitle,
                    department: department,
                    timezone: "PST",
                    updated_at: new Date().toISOString(),
                })
                .eq("id", user.id);

            if (updateError) throw updateError;

            router.push("/meetflow/ai-calender");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const steps = [
        { num: 1, label: "WELCOME", state: "past" },
        { num: 2, label: "PROFILE", state: "active" },
        { num: 3, label: "CALENDAR", state: "future" },
        { num: 4, label: "TEAM", state: "future" },
        { num: 5, label: "READY", state: "future" },
    ];

    if (loading) {
        return (
            <div className="flex min-h-[100dvh] bg-[#0A0A0B] items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#FA5431] animate-spin" />
            </div>
        );
    }

    return (
        <div className="flex min-h-[100dvh] bg-[#0A0A0B] text-white font-sans flex-col selection:bg-orange-500/30 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-[-10%] left-[10%] sm:left-[20%] w-[80%] h-[500px] bg-[#FA5431]/10 blur-[120px] rounded-[100%] pointer-events-none z-0" />
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#FA5431]/5 to-transparent pointer-events-none z-0" />

            {/* Header */}
            <header className="flex justify-between items-center p-6 lg:p-8 lg:px-16 w-full relative z-20">
                <div className="flex flex-col items-start cursor-pointer transition-transform active:scale-95" onClick={() => router.push("/meetflow/dashboard")}>
                    <h1 className="text-xl font-black tracking-[0.25em] font-sans flex items-center">
                        <span className="text-[#FA5431]">MEET</span>
                        <span className="text-white">FLOW</span>
                    </h1>
                </div>

                <button
                    className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-[10px] md:text-xs font-semibold tracking-widest uppercase"
                    onClick={() => router.push("/meetflow/dashboard")}
                >
                    <span className="hidden sm:inline">Exit Setup</span>
                    <X className="w-5 h-5 sm:w-4 sm:h-4" />
                </button>
            </header>

            <main className="flex-1 flex flex-col items-center justify-start sm:justify-center relative px-4 sm:px-6 z-10 w-full max-w-5xl mx-auto pb-12 sm:pb-0 sm:-mt-10">
                {/* Stepper */}
                <div className="w-full max-w-2xl flex items-center justify-between mb-8 sm:mb-12 relative px-2 sm:px-0">
                    <div className="absolute top-4 sm:top-5 left-[10%] right-[10%] h-[1px] bg-white/10 z-0"></div>
                    <div className="absolute top-4 sm:top-5 left-[10%] right-[60%] h-[1px] bg-[#FA5431] z-0"></div>

                    {steps.map((step) => (
                        <div key={step.label} className="flex flex-col items-center relative z-10 gap-2 sm:gap-3">
                            {step.state === "active" ? (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FA5431] flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.4)]">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white animate-pulse" />
                                </div>
                            ) : step.state === "past" ? (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0A0A0B] border border-[#FA5431] flex items-center justify-center">
                                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FA5431]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            ) : (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#18181B] border border-white/10 flex items-center justify-center">
                                    <span className="text-xs sm:text-sm font-bold text-zinc-600">{step.num}</span>
                                </div>
                            )}
                            <span className={`text-[8px] sm:text-[10px] tracking-widest font-bold uppercase hidden sm:block ${step.state === "active" ? "text-white" : step.state === "past" ? "text-[#FA5431]" : "text-zinc-600"}`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full max-w-[800px] bg-[#111113] border border-white/5 rounded-3xl sm:rounded-[32px] p-6 sm:p-10 lg:p-12 flex flex-col relative overflow-hidden shadow-2xl"
                >
                    <div className="mb-8 sm:mb-10 text-center md:text-left">
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 text-white">Your Profile</h2>
                        <p className="text-sm text-zinc-400">Help your team recognize you in meetings</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-medium flex items-center gap-2">
                             <span className="w-1 h-1 rounded-full bg-red-500" />
                             {error}
                        </div>
                    )}

                    <form onSubmit={handleSave} className="flex flex-col md:flex-row gap-8 lg:gap-16">
                        <div className="flex flex-col items-center justify-start pt-2">
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileUpload} 
                                className="hidden" 
                                accept="image/*" 
                            />
                            <div 
                                className="relative group cursor-pointer transition-transform active:scale-95"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-dashed border-zinc-600 bg-[#18181B] flex flex-col items-center justify-center gap-2 hover:border-zinc-400 transition-colors overflow-hidden">
                                    {avatarUrl ? (
                                        <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <>
                                            <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
                                            <span className="text-xs font-semibold text-zinc-500 group-hover:text-zinc-300 transition-colors">Upload Photo</span>
                                        </>
                                    )}
                                </div>
                                <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-6 h-6 sm:w-7 sm:h-7 bg-[#FA5431] rounded-full flex items-center justify-center shadow-lg border-2 border-[#111113]">
                                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[3]" />
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] sm:text-xs font-bold text-zinc-400 uppercase tracking-widest px-1">
                                    Full Name <span className="text-[#FA5431]">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/40 focus:border-[#FA5431]/40 transition-all text-white text-sm font-medium"
                                    placeholder="e.g. Alex Rivera"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] sm:text-xs font-bold text-zinc-400 uppercase tracking-widest px-1">
                                    Job Title
                                </label>
                                <input
                                    type="text"
                                    value={jobTitle}
                                    onChange={(e) => setJobTitle(e.target.value)}
                                    className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/40 focus:border-[#FA5431]/40 transition-all text-white text-sm font-medium"
                                    placeholder="e.g. Product Designer"
                                />
                            </div>

                            <div className="space-y-2 relative">
                                <label className="text-[10px] sm:text-xs font-bold text-zinc-400 uppercase tracking-widest px-1">
                                    Department
                                </label>
                                <div className="relative">
                                    <select 
                                        value={department}
                                        onChange={(e) => setDepartment(e.target.value)}
                                        className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 pr-10 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/40 transition-all text-white text-sm appearance-none cursor-pointer font-medium"
                                    >
                                        <option value="">Select Dept</option>
                                        <option value="engineering">Engineering</option>
                                        <option value="design">Design</option>
                                        <option value="product">Product</option>
                                        <option value="marketing">Marketing</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                        <ChevronDown className="w-4 h-4 text-zinc-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>

                    <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 flex items-center justify-between border-t border-white/5">
                        <button
                            onClick={() => router.push("/meetflow/dashboard")}
                            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-xs sm:text-sm font-semibold"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>

                        <button
                            type="submit"
                            onClick={handleSave}
                            disabled={saving}
                            className="bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-bold py-2.5 px-6 sm:py-3 sm:px-10 rounded-xl transition-all shadow-lg shadow-orange-600/20 flex items-center gap-2 text-xs sm:text-sm disabled:opacity-70 disabled:cursor-not-allowed min-w-[120px] justify-center"
                        >
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Next <ArrowRight className="w-4 h-4" /></>}
                        </button>
                    </div>
                </motion.div>

                <div className="mt-8 text-center text-zinc-600 text-[10px] sm:text-xs font-semibold px-4 pb-4">
                    Changes are saved automatically when you proceed.
                </div>
            </main>
        </div>
    );
}
