"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import {
    Video,
    FileText,
    Calendar,
    ChevronDown,
    X,
    Bold,
    Italic,
    Underline,
    Link2 as LinkIcon,
    List,
    MonitorPlay,
    Users,
    Sparkles,
    LayoutDashboard,
    ArrowLeft,
    Mic,
    Clock,
    Check,
    Loader2
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NewMeetingPage() {
    const supabase = createClient();
    const router = useRouter();
    const [isRecordingEnabled, setIsRecordingEnabled] = useState(true);
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState<any>(null);
    const [user, setUser] = useState<any>(null);

    // Form State
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("09:00 AM");
    const [duration, setDuration] = useState("1 Hour");
    const [agenda, setAgenda] = useState("");

    const [orgUsers, setOrgUsers] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedUsers, setSelectedUsers] = useState<any[]>([]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        async function getProfile() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUser(user);
                const { data: profileData } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single();
                if (profileData) {
                    setProfile(profileData);
                    // Fetch other org users
                    if (profileData.org_id) {
                        const { data: usersData } = await supabase
                            .from('profiles')
                            .select('*')
                            .eq('org_id', profileData.org_id)
                            .neq('id', user.id);
                        if (usersData) setOrgUsers(usersData);
                    }
                }
            }
        }
        getProfile();
    }, []);

    const handleCreateMeeting = async () => {
        if (!title || !profile?.org_id) return;
        
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('meetings')
                .insert({
                    org_id: profile.org_id,
                    host_id: profile.id,
                    title,
                    description: agenda, // Using agenda as description for now
                    status: 'Live', // Changed to instantly start a live meeting session
                    scheduled_at: date ? new Date(`${date} ${time}`).toISOString() : new Date().toISOString(),
                    duration_minutes: parseInt(duration) * 60 || 60,
                })
                .select()
                .single();

            if (error) throw error;

            if (selectedUsers.length > 0) {
                const participantsToInsert = selectedUsers.map(u => ({
                    meeting_id: data.id,
                    user_id: u.id,
                    status: 'Invited'
                }));
                const { error: partError } = await supabase
                    .from('meeting_participants')
                    .insert(participantsToInsert);
                if (partError) throw partError;
            }

            router.push(`/meetflow/meeting/${data.id}`);
        } catch (error) {
            console.error("Error creating meeting:", error);
        } finally {
            setLoading(false);
        }
    };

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

    const sidebarItems = [
        { id: 'info', icon: Video, label: 'Meeting Info', active: true },
        { id: 'participants', icon: Users, label: 'Participants', active: false },
        { id: 'agenda', icon: FileText, label: 'Agenda & Notes', active: false },
        { id: 'ai', icon: Sparkles, label: 'AI Settings', active: false },
    ];

    return (
        <div 
            onMouseMove={handleMouseMove}
            className="relative min-h-screen bg-[#050506] text-white font-sans selection:bg-orange-500/30 overflow-hidden group/main"
        >
            {/* Interactive Spotlight */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover/main:opacity-100 transition-opacity duration-500 z-30"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            800px circle at ${mouseX}px ${mouseY}px,
                            rgba(250, 84, 49, 0.05),
                            transparent 80%
                        )
                    `,
                }}
            />

            <div className="mesh-gradient opacity-50" />

            <div className="flex relative z-40">
                {/* Left Sidebar - Elite Style */}
                <aside className="w-[280px] border-r border-white/5 flex flex-col hidden lg:flex shrink-0 h-screen sticky top-0 glass backdrop-blur-3xl">
                    <div className="p-8">
                        <Link href="/meetflow/dashboard" className="flex items-center gap-4 mb-12 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#FA5431] to-[#FF8A50] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(250,84,49,0.3)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                                </svg>
                            </div>
                            <span className="text-xl font-black tracking-tighter text-white uppercase tracking-[0.1em]">MeetFlow</span>
                        </Link>

                        <nav className="flex flex-col gap-3">
                            {sidebarItems.map((item) => (
                                <button
                                    key={item.id}
                                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                                        item.active 
                                        ? 'bg-[#FA5431] text-white shadow-[0_10px_30px_rgba(250,84,49,0.25)]' 
                                        : 'text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10'
                                    }`}
                                >
                                    <item.icon className={`w-5 h-5 ${item.active ? 'text-white' : 'group-hover:scale-110 transition-transform'}`} />
                                    <span className="text-[11px] font-black uppercase tracking-[0.2em]">{item.label}</span>
                                    {item.active && (
                                        <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-lg" />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="mt-auto p-8 border-t border-white/5 bg-white/[0.01]">
                        <div className="flex items-center gap-4 cursor-pointer group p-3 rounded-2xl hover:bg-white/5 transition-all">
                            <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 group-hover:border-[#FA5431]/50 transition-colors shadow-2xl group-hover:rotate-3">
                                <img src={profile?.avatar_url || `https://i.pravatar.cc/150?u=${user?.id}`} className="w-full h-full object-cover" alt="User" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-white group-hover:text-[#FA5431] transition-colors leading-none mb-1">
                                    {profile?.full_name || user?.email?.split('@')[0] || "User"}
                                </span>
                                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">
                                    {profile?.role || "Member"}
                                </span>
                            </div>
                        </div>
                    </div>
                </aside>

            {/* Main Area */}
            <main className="flex-1 flex flex-col h-screen overflow-y-auto w-full relative pt-10 px-6 sm:px-12 lg:px-20 pb-32 hide-scrollbar">
                <motion.div 
                    initial="initial"
                    animate="animate"
                    variants={{
                        animate: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="w-full max-w-[900px] mx-auto"
                >
                    {/* Top Header */}
                    <motion.div variants={fadeIn} className="flex flex-col gap-6 mb-16">
                        <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
                            <LayoutDashboard className="w-3 h-3" />
                            <Link href="/meetflow/dashboard" className="hover:text-white transition-colors">Command Center</Link>
                            <span className="opacity-30">/</span>
                            <span className="text-white">Initialize Sync</span>
                        </div>
                        <h1 className="text-5xl font-black tracking-tighter text-white">
                            Schedule New <span className="text-gradient">Intelligence Sync</span>
                        </h1>
                        <p className="text-lg text-zinc-400 font-medium max-w-2xl leading-relaxed">
                            Configure the core parameters for your next collaborative session. 
                            The AI engine will automatically optimize for maximum synthesis.
                        </p>
                    </motion.div>

                    <div className="flex flex-col gap-10">
                        {/* Section 1: Meeting Basics */}
                        <motion.div variants={fadeIn} className="glass-card rounded-[2.5rem] p-10 relative overflow-hidden group hover:border-[#FA5431]/30 transition-all duration-500">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FA5431]/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />
                            
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-12 h-12 rounded-2xl bg-[#FA5431]/10 flex items-center justify-center text-[#FA5431] border border-[#FA5431]/20">
                                    <Video className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-white tracking-tight">Meeting Framework</h2>
                                    <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Core Synchronization Details</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col gap-4">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] pl-1">Meeting Title</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Weekly Strategy Refinement"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-sm font-bold text-white placeholder:text-zinc-700 focus:outline-none focus:border-[#FA5431]/50 focus:bg-white/[0.05] transition-all shadow-inner"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="flex flex-col gap-4">
                                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] pl-1">Sync Date</label>
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                placeholder="MM / DD / YYYY"
                                                value={date}
                                                onChange={(e) => setDate(e.target.value)}
                                                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-sm font-bold text-white placeholder:text-zinc-700 focus:outline-none focus:border-[#FA5431]/50 focus:bg-white/[0.05] transition-all shadow-inner pr-12"
                                            />
                                            <Calendar className="w-5 h-5 text-zinc-500 absolute right-6 top-1/2 -translate-y-1/2 group-focus-within:text-[#FA5431] transition-colors" />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] pl-1">Commencement</label>
                                        <div className="relative group">
                                            <div className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-sm font-bold text-white flex justify-between items-center cursor-pointer hover:border-white/20 transition-all shadow-inner">
                                                09:00 AM <Clock className="w-5 h-5 text-zinc-500 group-hover:text-[#FA5431]" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] pl-1">Duration</label>
                                        <select 
                                            value={duration}
                                            onChange={(e) => setDuration(e.target.value)}
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-sm font-bold text-white focus:outline-none focus:border-[#FA5431]/50 focus:bg-[#111113] transition-all shadow-inner appearance-none cursor-pointer"
                                        >
                                            <option value="1 Hour" className="bg-[#111113]">1 Hour</option>
                                            <option value="2 Hours" className="bg-[#111113]">2 Hours</option>
                                            <option value="30 Mins" className="bg-[#111113]">30 Mins</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Section 2: Participants */}
                        <motion.div variants={fadeIn} className="glass-card rounded-[2.5rem] p-10 relative overflow-hidden group hover:border-[#FA5431]/30 transition-all duration-500">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-white tracking-tight">Intelligence Nodes</h2>
                                    <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Participant Selection</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col gap-4 relative z-40">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] pl-1">Network Invitations</label>
                                    <div className="flex flex-col sm:flex-row items-center gap-4">
                                        <div className="relative flex-1 group w-full">
                                            <input
                                                type="text"
                                                placeholder="Search by name..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-sm font-bold text-white placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all shadow-inner"
                                            />
                                            {searchQuery && (
                                                <div className="absolute top-full mt-2 w-full bg-[#1A1A1D] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50">
                                                    {orgUsers
                                                        .filter(u => u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) && !selectedUsers.find(su => su.id === u.id))
                                                        .map(u => (
                                                            <div 
                                                                key={u.id}
                                                                onClick={() => { setSelectedUsers([...selectedUsers, u]); setSearchQuery(""); }}
                                                                className="flex items-center gap-3 p-4 hover:bg-white/10 cursor-pointer border-b border-white/5 last:border-0"
                                                            >
                                                                <img src={u.avatar_url || `https://i.pravatar.cc/150?u=${u.id}`} className="w-8 h-8 rounded-full" />
                                                                <span className="text-sm font-bold text-white">{u.full_name || "User"}</span>
                                                            </div>
                                                        ))
                                                    }
                                                    {orgUsers.filter(u => u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) && !selectedUsers.find(su => su.id === u.id)).length === 0 && (
                                                        <div className="p-4 text-xs text-zinc-500 text-center">No users found</div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center flex-wrap gap-4 pt-2">
                                    {selectedUsers.length === 0 ? (
                                        <div className="h-10 px-5 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center">
                                            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">No nodes selected</span>
                                        </div>
                                    ) : (
                                        selectedUsers.map((user) => (
                                            <motion.div 
                                                key={user.id}
                                                initial={{ scale: 0.9, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                className="bg-emerald-500/10 border border-emerald-500/40 rounded-2xl p-2 pr-5 flex items-center gap-3 group transition-all"
                                            >
                                                <div className="w-8 h-8 rounded-xl overflow-hidden shadow-2xl">
                                                    <img src={user.avatar_url || `https://i.pravatar.cc/150?u=${user.id}`} className="w-full h-full object-cover" alt={user.full_name} />
                                                </div>
                                                <span className="text-[11px] font-black text-emerald-400 uppercase tracking-wider">{user.full_name}</span>
                                                <button onClick={() => setSelectedUsers(selectedUsers.filter(su => su.id !== user.id))} className="p-1 text-emerald-500 hover:text-emerald-300 transition-colors ml-2">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </motion.div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </motion.div>

                        {/* Section 3: AI Configuration */}
                        <motion.div variants={fadeIn} className="glass-card rounded-[2.5rem] p-10 relative overflow-hidden group hover:border-[#FA5431]/30 transition-all duration-500">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-12 h-12 rounded-2xl bg-[#FA5431]/10 flex items-center justify-center text-[#FA5431] border border-[#FA5431]/20">
                                    <Sparkles className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-white tracking-tight">AI Engine Calibration</h2>
                                    <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Autonomous Logic Settings</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                <div className="space-y-10">
                                    <div className="flex items-center justify-between p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 group/toggle cursor-pointer" onClick={() => setIsRecordingEnabled(!isRecordingEnabled)}>
                                        <div className="flex items-center gap-5">
                                            <div className={`p-4 rounded-2xl border transition-all ${isRecordingEnabled ? 'bg-[#FA5431]/20 border-[#FA5431]/30 text-[#FA5431]' : 'bg-white/5 border-white/10 text-zinc-500'}`}>
                                                <Mic className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-white uppercase tracking-wider mb-1">Autonomous Capture</p>
                                                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Real-time voice synthesis</p>
                                            </div>
                                        </div>
                                        <div className={`w-12 h-7 rounded-full relative flex items-center px-1 transition-all ${isRecordingEnabled ? 'bg-[#FA5431]' : 'bg-zinc-700'}`}>
                                            <motion.div 
                                                animate={{ x: isRecordingEnabled ? 20 : 0 }}
                                                className="w-5 h-5 rounded-full bg-white shadow-xl"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-8 pl-2">
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Synthesis Depth</span>
                                                <span className="text-[10px] font-black text-[#FA5431] uppercase tracking-[0.2em]">MAXIMUM</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: '100%' }}
                                                    className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Transcription Precision</span>
                                                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">ULTRA-LOW LATENCY</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: '85%' }}
                                                    className="h-full bg-white rounded-full opacity-30"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 rounded-[2rem] bg-orange-500/5 border border-orange-500/10 flex flex-col justify-between group/preview relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4">
                                        <Sparkles className="w-5 h-5 text-orange-500/30 group-hover/preview:scale-125 transition-transform" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white tracking-tight mb-4">Preview Synthesis</h3>
                                        <p className="text-[11px] text-zinc-400 font-medium leading-relaxed italic pr-6">
                                            "Our engine will identify action items with 99.8% accuracy based on these settings. Recommended for high-stakes decision making."
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/5">
                                        <div className="flex -space-x-3">
                                            {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050506] bg-zinc-800" />)}
                                        </div>
                                        <span className="text-[9px] font-black text-[#FA5431] uppercase tracking-[0.2em]">3 nodes optimized</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Final Action Row */}
                    <motion.div variants={fadeIn} className="flex items-center justify-between mt-20 p-10 glass-card rounded-[2.5rem] border border-white/10">
                        <button 
                            onClick={() => router.push('/meetflow/dashboard')}
                            className="text-[10px] font-black text-zinc-500 hover:text-white uppercase tracking-[0.4em] transition-all"
                        >
                            Discard Initialization
                        </button>
                        <div className="flex items-center gap-6">
                            <button className="px-10 py-5 rounded-[1.25rem] bg-white/5 hover:bg-white/10 text-white text-[11px] font-black uppercase tracking-[0.2em] border border-white/10 transition-all">
                                Save Manifest
                            </button>
                            <button 
                                onClick={handleCreateMeeting}
                                disabled={loading}
                                className="px-12 py-5 rounded-[1.25rem] bg-[#FA5431] hover:bg-[#FF6B4A] text-white text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-2xl shadow-[#FA5431]/30 hover:scale-105 active:scale-95 flex items-center gap-3"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Authorize Synchronization"}
                            </button>
                        </div>
                    </motion.div>

                    <div className="mt-12 text-center">
                        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.4em]">MeetFlow Intelligence Protocol v4.2.0</p>
                    </div>
                </motion.div>
            </main>
        </div>
    </div>
);
}
