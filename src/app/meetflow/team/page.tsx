"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Send, Mail, UserPlus, Trash2, Loader2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function TeamSetupPage() {
    const supabase = createClient();
    const router = useRouter();

    const steps = [
        { num: 1, label: "WELCOME", state: "past", href: "/meetflow/welcome" },
        { num: 2, label: "PROFILE", state: "past", href: "/meetflow/profile-setup" },
        { num: 3, label: "CALENDAR", state: "past", href: "/meetflow/calender" },
        { num: 4, label: "TEAM", state: "active", href: "/meetflow/team" },
        { num: 5, label: "READY", state: "future", href: "/meetflow/ready" },
    ];

    const [emails, setEmails] = useState<string[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [view, setView] = useState<"invite" | "sent" | "invite-more">("invite");
    const [loading, setLoading] = useState(false);
    const [fetchingOrg, setFetchingOrg] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [userContext, setUserContext] = useState<{ orgId: string; profileId: string } | null>(null);

    useEffect(() => {
        async function getContext() {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) {
                    router.push("/meetflow/login");
                    return;
                }

                const { data: profile, error: profileError } = await supabase
                    .from("profiles")
                    .select("id, org_id")
                    .eq("id", user.id)
                    .single();

                if (profileError || !profile) {
                    setError("Could not find your profile. Please complete setup.");
                    return;
                }

                setUserContext({ orgId: profile.org_id, profileId: profile.id });
            } catch (err) {
                setError("An error occurred while fetching your data.");
            } finally {
                setFetchingOrg(false);
            }
        }
        getContext();
    }, [router]);

    const addEmail = () => {
        const trimmed = inputValue.trim();
        if (trimmed && !emails.includes(trimmed) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            setEmails([...emails, trimmed]);
            setInputValue("");
            setError(null);
        } else if (trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            setError("Please enter a valid email address.");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addEmail();
        }
    };

    const removeEmail = (emailToRemove: string) => {
        setEmails(emails.filter(email => email !== emailToRemove));
    };

    const handleSendInvitations = async () => {
        if (emails.length === 0) {
            setError("Please add at least one email to invite.");
            return;
        }

        if (!userContext) {
            setError("You must be part of an organization to send invites.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const invitations = emails.map(email => ({
                org_id: userContext.orgId,
                email,
                inviter_id: userContext.profileId,
                role: 'Member',
                status: 'Pending'
            }));

            const { error: inviteError } = await supabase
                .from("invitations")
                .insert(invitations);

            if (inviteError) throw inviteError;

            setView("sent");
        } catch (err: any) {
            setError(err.message || "Failed to send invitations. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (fetchingOrg) {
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
            <main className="flex-1 flex flex-col items-center justify-start sm:justify-center relative px-4 sm:px-6 z-10 w-full max-w-5xl mx-auto pb-12 sm:pb-0 sm:-mt-10">

                {/* Stepper */}
                <div className="w-full max-w-2xl flex items-center justify-between mb-8 sm:mb-12 relative px-2 sm:px-0">
                    <div className="absolute top-4 sm:top-5 left-[10%] right-[10%] h-[1px] bg-white/10 z-0"></div>
                    <div className="absolute top-4 sm:top-5 left-[10%] right-[20%] h-[1px] bg-[#FA5431] z-0"></div>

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
                            ) : step.state === "past" ? (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0A0A0B] border border-[#FA5431] flex items-center justify-center group-hover:bg-[#FA5431]/10 transition-colors">
                                    <span className="text-xs sm:text-sm font-bold text-[#FA5431]">{step.num}</span>
                                </div>
                            ) : (
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#18181B] border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors">
                                    <span className="text-xs sm:text-sm font-bold text-zinc-600 group-hover:text-zinc-400">{step.num}</span>
                                </div>
                            )}
                            <span className={`text-[8px] sm:text-[10px] tracking-widest font-bold uppercase hidden sm:block transition-colors ${step.state === "active" ? "text-white" : step.state === "past" ? "text-[#FA5431]" : "text-zinc-600 group-hover:text-zinc-400"}`}>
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
                    className="w-full max-w-[600px] bg-[#111113] border border-white/5 rounded-3xl sm:rounded-[32px] p-6 sm:p-10 lg:p-12 flex flex-col relative overflow-hidden shadow-2xl min-h-[500px]"
                >
                    <AnimatePresence mode="wait">
                        {view === "invite" && (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="flex flex-col h-full"
                            >
                                <div className="mb-8 sm:mb-10 text-center">
                                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-white">Invite Your Team</h2>
                                    <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                                        MeetFlow works better together. Invite colleagues to join your workspace.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-6 flex-1">
                                    <div className="space-y-2">
                                        <label className="text-[10px] sm:text-xs font-bold text-zinc-400 px-1">
                                            Email Addresses
                                        </label>
                                        <div className="w-full min-h-[120px] bg-[#18181B] border border-white/5 rounded-xl p-4 flex flex-wrap gap-2 focus-within:ring-1 focus-within:ring-[#FA5431]/40 focus-within:border-[#FA5431]/40 transition-all content-start">
                                            {emails.map(email => (
                                                <div key={email} className="bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 flex items-center gap-2 rounded-md px-3 py-1.5 transition-colors">
                                                    <span className="text-xs font-semibold text-zinc-300">{email}</span>
                                                    <button
                                                        onClick={() => removeEmail(email)}
                                                        className="text-zinc-500 hover:text-white transition-colors"
                                                    >
                                                        <X className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            ))}
                                            <input
                                                className="bg-transparent border-none outline-none text-xs flex-1 min-w-[200px] py-1.5 px-1 placeholder:text-zinc-600 font-semibold text-white"
                                                placeholder="Add more emails..."
                                                value={inputValue}
                                                onChange={(e) => setInputValue(e.target.value)}
                                                onKeyDown={handleKeyDown}
                                                onBlur={addEmail}
                                            />
                                        </div>
                                    </div>

                                    {error && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex items-center gap-2 text-red-500 text-xs px-1"
                                        >
                                            <AlertCircle className="w-3.5 h-3.5" />
                                            {error}
                                        </motion.div>
                                    )}

                                    {/* Quick Add From */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] sm:text-xs tracking-widest font-bold text-zinc-500 px-1 uppercase">
                                            Quick Add From
                                        </label>
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <button className="flex-1 bg-[#18181B] hover:bg-[#202023] border border-white/5 rounded-xl py-3 flex items-center justify-center gap-2.5 transition-colors">
                                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                                </svg>
                                                <span className="text-xs font-semibold text-zinc-300">Google Contacts</span>
                                            </button>
                                            <button className="flex-1 bg-[#18181B] hover:bg-[#202023] border border-white/5 rounded-xl py-3 flex items-center justify-center gap-2.5 transition-colors">
                                                <svg className="w-3.5 h-3.5" viewBox="0 0 23 23">
                                                    <path fill="#f3f3f3" d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z" />
                                                </svg>
                                                <span className="text-xs font-semibold text-zinc-300">Outlook Contacts</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                                    <button
                                        onClick={() => router.push("/meetflow/ready")}
                                        className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors w-full sm:w-auto text-center sm:text-left py-2 sm:py-0"
                                    >
                                        Skip for now
                                    </button>

                                    <button
                                        onClick={handleSendInvitations}
                                        disabled={loading || emails.length === 0}
                                        className={`w-full sm:w-auto bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.99] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-orange-600/20 text-xs sm:text-sm flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                    >
                                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                                        {loading ? "Sending..." : "Send Invitations"}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {view === "sent" && (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="flex flex-col items-center justify-center flex-1 py-4"
                            >
                                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FA5431] rounded-full flex items-center justify-center mb-6 sm:mb-8 shadow-[0_0_30px_rgba(250,84,49,0.3)] border-4 border-[#111113]">
                                    <Send className="w-8 h-8 sm:w-10 sm:h-10 text-white -mt-1 -ml-1" />
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-white text-center">
                                    Invitations Sent!
                                </h2>
                                <p className="text-sm text-zinc-400 max-w-sm mx-auto text-center mb-8">
                                    Your teammates have been notified and will be joining your workspace shortly.
                                </p>

                                <div className="w-full bg-[#18181B] border border-white/5 rounded-2xl p-5 mb-8">
                                    <h4 className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-4 px-1">
                                        Invited Members
                                    </h4>
                                    <div className="flex flex-col gap-3 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                                        {emails.map((email, i) => (
                                            <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors group cursor-default">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-6 h-6 rounded-full bg-zinc-700/50 text-[10px] font-bold text-white flex items-center justify-center uppercase">
                                                        {email.charAt(0)}
                                                    </div>
                                                    <span className="text-xs font-semibold text-zinc-300 group-hover:text-white transition-colors">{email}</span>
                                                </div>
                                                <Mail className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-400 transition-colors" />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={() => router.push("/meetflow/ready")}
                                    className="w-full bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.99] text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-orange-600/20 text-sm mb-4"
                                >
                                    Continue to Final Step
                                </button>

                                <button
                                    onClick={() => {
                                        setEmails([]);
                                        setView("invite");
                                    }}
                                    className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5"
                                >
                                    <UserPlus className="w-3.5 h-3.5" />
                                    Invite more people
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </main>
        </div>
    );
}
