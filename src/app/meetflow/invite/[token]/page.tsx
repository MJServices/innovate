"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
    Users, CheckCircle2, XCircle, Loader2, 
    ArrowRight, Mail, Shield, ShieldCheck, Building2
} from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function InviteAcceptancePage() {
    const supabase = createClient();
    const router = useRouter();
    const params = useParams();
    const token = params.token as string;

    const [loading, setLoading] = useState(true);
    const [verifying, setVerifying] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [invitation, setInvitation] = useState<any>(null);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        async function checkInvitation() {
            setLoading(true);
            try {
                // Check if user is logged in
                const { data: { user: authUser } } = await supabase.auth.getUser();
                setUser(authUser);

                // Fetch invitation details
                const { data: invite, error: inviteError } = await supabase
                    .from("invitations")
                    .select("*, organizations(name)")
                    .eq("token", token)
                    .eq("status", "Pending")
                    .single();

                if (inviteError || !invite) {
                    setError("This invitation is invalid or has already been accepted.");
                    return;
                }

                // Check if invitation has expired
                if (new Date(invite.expires_at) < new Date()) {
                    setError("This invitation has expired.");
                    return;
                }

                setInvitation(invite);
            } catch (err) {
                setError("An error occurred while verifying the invitation.");
            } finally {
                setLoading(false);
            }
        }
        checkInvitation();
    }, [token, router]);

    const handleAccept = async () => {
        if (!user) {
            // Redirect to login with redirect back to this page
            const currentPath = window.location.pathname;
            router.push(`/meetflow/login?redirect=${encodeURIComponent(currentPath)}`);
            return;
        }

        setVerifying(true);
        setError(null);

        try {
            // 1. Update user's profile to the new organization and role
            const { error: profileError } = await supabase
                .from("profiles")
                .upsert({
                    id: user.id,
                    org_id: invitation.org_id,
                    role: invitation.role,
                    updated_at: new Date().toISOString()
                });

            if (profileError) throw profileError;

            // 2. Mark invitation as accepted
            const { error: inviteUpdateError } = await supabase
                .from("invitations")
                .update({ status: "Accepted" })
                .eq("id", invitation.id);

            if (inviteUpdateError) throw inviteUpdateError;

            // 3. Redirect to dashboard
            router.push("/meetflow/dashboard");
        } catch (err: any) {
            setError(err.message || "Failed to join organization.");
        } finally {
            setVerifying(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[100dvh] bg-[#0A0A0B] items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#FA5431] animate-spin" />
            </div>
        );
    }

    return (
        <div className="flex min-h-[100dvh] bg-[#0A0A0B] text-white font-sans flex-col selection:bg-[#FA5431]/30 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-[-10%] left-[10%] sm:left-[20%] w-[80%] h-[500px] bg-[#FA5431]/10 blur-[120px] rounded-[100%] pointer-events-none z-0" />
            
            <main className="flex-1 flex flex-col items-center justify-center px-4 z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md bg-[#111113] border border-white/5 rounded-[40px] p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center"
                >
                    {error ? (
                        <div className="space-y-6">
                            <div className="w-20 h-20 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mx-auto">
                                <XCircle className="w-10 h-10 text-red-500" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold mb-3 text-white">Oops!</h2>
                                <p className="text-sm text-zinc-400 leading-relaxed">{error}</p>
                            </div>
                            <button 
                                onClick={() => router.push("/meetflow/login")}
                                className="w-full bg-[#18181B] hover:bg-[#202023] text-white font-bold py-4 rounded-2xl transition-all border border-white/5"
                            >
                                Back to Login
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            <div className="w-20 h-20 bg-[#FA5431]/10 border border-[#FA5431]/20 rounded-3xl flex items-center justify-center mx-auto rotate-12">
                                <Building2 className="w-10 h-10 text-[#FA5431] -rotate-12" />
                            </div>
                            
                            <div>
                                <div className="text-[10px] font-black text-[#FA5431] tracking-[0.3em] uppercase mb-1">Invitation Received</div>
                                <h1 className="text-3xl font-bold text-white mb-4">Join {invitation?.organizations?.name}</h1>
                                <p className="text-sm text-zinc-400 leading-relaxed max-w-xs mx-auto">
                                    You&apos;ve been invited to join the workspace as a <span className="text-white font-bold">{invitation?.role}</span>.
                                </p>
                            </div>

                            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 text-left">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                                        <Mail className="w-4 h-4 text-zinc-500" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-wider">Email</p>
                                        <p className="text-xs font-semibold text-zinc-300">{invitation?.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                                        {invitation?.role === 'Admin' ? <ShieldCheck className="w-4 h-4 text-[#FA5431]" /> : <Shield className="w-4 h-4 text-zinc-500" />}
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-wider">Assigned Role</p>
                                        <p className="text-xs font-semibold text-zinc-300">{invitation?.role}</p>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={handleAccept}
                                disabled={verifying}
                                className="w-full bg-[#FA5431] hover:bg-[#FF6B4A] text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-orange-600/20 flex items-center justify-center gap-2 group disabled:opacity-70"
                            >
                                {verifying ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                                {user ? "Join Organization" : "Login to Join"}
                                {!verifying && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                            </button>
                            
                            <p className="text-[10px] text-zinc-500 font-medium">
                                By joining, you agree to the organization&apos;s workspace policies.
                            </p>
                        </div>
                    )}
                </motion.div>
            </main>
        </div>
    );
}
