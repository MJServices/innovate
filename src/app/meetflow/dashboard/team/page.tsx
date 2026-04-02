"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Users, UserPlus, Mail, Shield, ShieldCheck, 
    MoreVertical, Trash2, X, Check, Loader2, 
    AlertCircle, Search, Filter, ArrowLeft, Send
} from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface Profile {
    id: string;
    full_name: string | null;
    email?: string;
    role: string;
    avatar_url: string | null;
}

interface Invitation {
    id: string;
    email: string;
    role: string;
    status: string;
    created_at: string;
}

export default function TeamManagementPage() {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [org, setOrg] = useState<{ id: string; name: string } | null>(null);
    const [members, setMembers] = useState<Profile[]>([]);
    const [invitations, setInvitations] = useState<Invitation[]>([]);
    const [currentUser, setCurrentUser] = useState<{ id: string; role: string } | null>(null);
    
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("Member");
    const [isInviting, setIsInviting] = useState(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push("/meetflow/login");
                return;
            }

            // Get user's profile and org
            const { data: profile, error: profileError } = await supabase
                .from("profiles")
                .select("id, org_id, role, organizations(id, name)")
                .eq("id", user.id)
                .single();

            if (profileError || !profile) throw new Error("Profile not found");
            
            const organization = Array.isArray(profile.organizations) 
                ? profile.organizations[0] 
                : profile.organizations;

            setOrg({ id: organization.id, name: organization.name });
            setCurrentUser({ id: profile.id, role: profile.role });

            // Get all members of the org
            const { data: teamMembers, error: membersError } = await supabase
                .from("profiles")
                .select("id, full_name, role, avatar_url")
                .eq("org_id", organization.id);

            if (membersError) throw membersError;
            setMembers(teamMembers);

            // Get all pending invitations
            const { data: pendingInvites, error: invitesError } = await supabase
                .from("invitations")
                .select("id, email, role, status, created_at")
                .eq("org_id", organization.id)
                .eq("status", "Pending");

            if (invitesError) throw invitesError;
            setInvitations(pendingInvites);

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleInvite = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!org || !currentUser) return;
        
        setIsInviting(true);
        setError(null);

        try {
            const { error: inviteError } = await supabase
                .from("invitations")
                .insert([{
                    org_id: org.id,
                    email: inviteEmail,
                    role: inviteRole,
                    inviter_id: currentUser.id,
                    status: 'Pending'
                }]);

            if (inviteError) throw inviteError;
            
            setIsInviteModalOpen(false);
            setInviteEmail("");
            fetchData();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsInviting(false);
        }
    };

    const handleRevokeInvite = async (id: string) => {
        try {
            const { error } = await supabase
                .from("invitations")
                .update({ status: 'Revoked' })
                .eq("id", id);
            
            if (error) throw error;
            fetchData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-[#0A0A0B] items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#FA5431] animate-spin" />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-[#FA5431]/30">
            {/* Ambient backgrounds */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[20%] w-[60%] h-[40%] bg-[#FA5431]/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[10%] w-[40%] h-[30%] bg-[#FA5431]/3 blur-[100px] rounded-full" />
            </div>

            <main className="flex-1 p-6 lg:p-10 relative z-10 w-full max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => router.back()}
                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2 mb-1 text-[10px] font-bold text-[#FA5431] tracking-widest uppercase">
                                <Users className="w-3 h-3" />
                                <span>Organization Management</span>
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight text-white">{org?.name}</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setIsInviteModalOpen(true)}
                            className="bg-[#FA5431] hover:bg-[#FF6B4A] text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-lg shadow-orange-600/20 flex items-center gap-2 text-sm active:scale-95"
                        >
                            <UserPlus className="w-4 h-4" />
                            Invite Member
                        </button>
                    </div>
                </div>

                {error && (
                    <div className="mb-6 bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3 text-red-500 text-sm">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Members List Container */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-[#111113] border border-white/5 rounded-3xl overflow-hidden shadow-sm">
                            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                                <h3 className="text-sm font-bold tracking-wider uppercase text-zinc-400">Team Members</h3>
                                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full">
                                    <span className="text-[10px] font-bold text-zinc-500">{members.length} Active</span>
                                </div>
                            </div>
                            
                            <div className="divide-y divide-white/5">
                                {members.map((member) => (
                                    <div key={member.id} className="p-5 flex items-center justify-between group hover:bg-white/[0.01] transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-11 h-11 rounded-2xl bg-zinc-800 border border-white/5 overflow-hidden flex items-center justify-center text-zinc-500">
                                                {member.avatar_url ? (
                                                    <img src={member.avatar_url} alt={member.full_name || ""} className="w-full h-full object-cover" />
                                                ) : (
                                                    <Users className="w-5 h-5" />
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-white group-hover:text-[#FA5431] transition-colors">
                                                    {member.full_name || "New Member"}
                                                    {member.id === currentUser?.id && <span className="ml-2 text-[9px] bg-white/10 text-zinc-400 px-1.5 py-0.5 rounded uppercase">You</span>}
                                                </h4>
                                                <div className="flex items-center gap-2 mt-1">
                                                    {member.role === 'Admin' ? (
                                                        <ShieldCheck className="w-3 h-3 text-[#FA5431]" />
                                                    ) : (
                                                        <Shield className="w-3 h-3 text-zinc-600" />
                                                    )}
                                                    <span className="text-[10px] font-semibold text-zinc-500 tracking-wide uppercase">{member.role}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-colors">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Info Panels */}
                    <div className="space-y-8">
                        {/* Invitations Panel */}
                        <div className="bg-[#111113] border border-white/5 rounded-3xl overflow-hidden shadow-sm">
                            <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                                <h3 className="text-sm font-bold tracking-wider uppercase text-zinc-400">Pending Invites</h3>
                            </div>
                            
                            <div className="divide-y divide-white/5 max-h-[400px] overflow-y-auto custom-scrollbar">
                                {invitations.length === 0 ? (
                                    <div className="p-10 text-center">
                                        <div className="w-12 h-12 rounded-2xl bg-zinc-900 mx-auto flex items-center justify-center mb-4 border border-white/5">
                                            <Mail className="w-5 h-5 text-zinc-700" />
                                        </div>
                                        <p className="text-xs text-zinc-600 font-medium">No pending invitations</p>
                                    </div>
                                ) : (
                                    invitations.map((invite) => (
                                        <div key={invite.id} className="p-5 hover:bg-white/[0.01] transition-colors group">
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                                                    <span className="text-[10px] font-bold text-orange-500/80 tracking-widest uppercase">{invite.status}</span>
                                                </div>
                                                <button 
                                                    onClick={() => handleRevokeInvite(invite.id)}
                                                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-zinc-600 hover:text-red-500 transition-colors"
                                                    title="Revoke Invitation"
                                                >
                                                    <X className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                            <h4 className="text-sm font-bold text-zinc-300 mb-1 truncate">{invite.email}</h4>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] font-semibold text-zinc-600 uppercase tracking-tighter">Role: {invite.role}</span>
                                                <span className="text-[9px] text-zinc-700 font-medium italic">
                                                    {new Date(invite.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Usage / Stats Panel (Placeholder for Future Modules) */}
                        <div className="bg-gradient-to-br from-[#111113] to-[#0A0A0B] border border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Users className="w-20 h-20 text-[#FA5431] -mr-6 -mt-6 rotate-12" />
                            </div>
                            <h3 className="text-xs font-black tracking-[0.2em] uppercase text-zinc-600 mb-4">Plan Limit</h3>
                            <div className="space-y-4 relative z-10">
                                <div className="flex justify-between items-end mb-1">
                                    <span className="text-2xl font-bold text-white">{members.length}<span className="text-zinc-700 text-lg mx-1">/</span>10</span>
                                    <span className="text-[10px] font-bold text-zinc-500 mb-1">FREE TRIAL</span>
                                </div>
                                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(members.length / 10) * 100}%` }}
                                        className="h-full bg-[#FA5431]"
                                    />
                                </div>
                                <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
                                    Upgrade your organization to add more members and unlock premium AI features.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Invite Modal */}
            <AnimatePresence>
                {isInviteModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-md bg-[#111113] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 pb-0 flex justify-between items-start">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Invite Member</h3>
                                    <p className="text-xs text-zinc-500 font-medium">Add a new colleague to your workspace.</p>
                                </div>
                                <button 
                                    onClick={() => setIsInviteModalOpen(false)}
                                    className="p-2 rounded-xl hover:bg-white/5 text-zinc-500 hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleInvite} className="p-8 pt-6 space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase px-1">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-[#FA5431] transition-colors" />
                                        <input 
                                            type="email"
                                            required
                                            value={inviteEmail}
                                            onChange={(e) => setInviteEmail(e.target.value)}
                                            className="w-full bg-[#18181A] border border-white/5 rounded-2xl py-3.5 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#FA5431]/40 transition-all placeholder:text-zinc-700"
                                            placeholder="alex@company.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase px-1">Assign Role</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button 
                                            type="button"
                                            onClick={() => setInviteRole("Member")}
                                            className={`py-3 px-4 rounded-2xl text-[11px] font-bold transition-all border ${inviteRole === 'Member' ? 'bg-[#FA5431]/10 border-[#FA5431] text-white shadow-lg shadow-orange-600/10' : 'bg-[#18181A] border-white/5 text-zinc-500 hover:border-white/20'}`}
                                        >
                                            Member
                                        </button>
                                        <button 
                                            type="button"
                                            onClick={() => setInviteRole("Admin")}
                                            className={`py-3 px-4 rounded-2xl text-[11px] font-bold transition-all border ${inviteRole === 'Admin' ? 'bg-[#FA5431]/10 border-[#FA5431] text-white shadow-lg shadow-orange-600/10' : 'bg-[#18181A] border-white/5 text-zinc-500 hover:border-white/20'}`}
                                        >
                                            Admin
                                        </button>
                                    </div>
                                    <p className="text-[9px] text-zinc-600 px-1 mt-2">
                                        {inviteRole === 'Admin' 
                                            ? "Admins can manage team members, billing, and all workspace settings." 
                                            : "Members can create meetings, view summaries, and collaborate on action items."}
                                    </p>
                                </div>

                                <button 
                                    type="submit"
                                    disabled={isInviting || !inviteEmail}
                                    className="w-full bg-[#FA5431] hover:bg-[#FF6B4A] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-orange-600/20 flex items-center justify-center gap-2 text-sm mt-4 active:scale-95"
                                >
                                    {isInviting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 shrink-0" />}
                                    {isInviting ? "Sending Invitation..." : "Send Invitation"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
