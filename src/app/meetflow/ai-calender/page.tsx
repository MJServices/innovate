"use client";

import React, { useEffect, useState } from "react";
import {
    Search, Bell, ChevronDown, Calendar as CalendarIcon, Clock, ArrowUpRight, ArrowDownRight,
    Sparkles, AlertCircle, Zap, Shield, Target, BrainCircuit, Columns, LayoutDashboard, X,
    Plus, ExternalLink, RefreshCw, Loader2, Video as VideoIcon
} from "lucide-react";
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import { createClient } from "@/lib/supabase/client";

export default function AICalendarOptimization() {
    const supabase = createClient();
    const router = useRouter();
    // 1. All hooks at the top level
    const [profile, setProfile] = useState<any>(null);
    const [connections, setConnections] = useState<any[]>([]);
    const [meetings, setMeetings] = useState<any[]>([]);
    const [externalEvents, setExternalEvents] = useState<any[]>([]);
    const [isConnecting, setIsConnecting] = useState(false);
    const [showConnectModal, setShowConnectModal] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const background = useMotionTemplate`
        radial-gradient(
            800px circle at ${mouseX}px ${mouseY}px,
            rgba(250, 84, 49, 0.05),
            transparent 80%
        )
    `;

    const loadData = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data: profileData } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single();
                setProfile(profileData);

                // Load connections
                const { data: connData } = await supabase
                    .from('calendar_connections')
                    .select('*')
                    .eq('profile_id', user.id);
                if (connData) setConnections(connData);

                // Load MeetFlow meetings
                const { data: meetData } = await supabase
                    .from('meetings')
                    .select('*')
                    .eq('org_id', profileData?.org_id)
                    .order('scheduled_at', { ascending: true });
                if (meetData) setMeetings(meetData);

                // Load external events
                const { data: extData } = await supabase
                    .from('external_events')
                    .select('*')
                    .eq('profile_id', user.id);
                if (extData) setExternalEvents(extData);
            }
        } catch (err) {
            console.error("LoadData error:", err);
        }
    };

    useEffect(() => {
        setIsMounted(true);
        loadData();
    }, []);

    const syncExternalEvents = async (connId: string, profId: string) => {
        setIsSyncing(true);
        try {
            // Clear existing events for this connection to avoid duplicates
            await supabase.from('external_events').delete().eq('connection_id', connId);

            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            const providers = ['Google', 'Outlook'];
            const mockEvents = [
                {
                    profile_id: profId,
                    connection_id: connId,
                    external_id: `gcal_${Math.random().toString(36).substr(2, 9)}`,
                    title: "Focus Block: Product Vision",
                    description: "External event from synced hub",
                    start_at: new Date(new Date(tomorrow).setHours(10, 0, 0)).toISOString(),
                    end_at: new Date(new Date(tomorrow).setHours(12, 0, 0)).toISOString(),
                },
                {
                    profile_id: profId,
                    connection_id: connId,
                    external_id: `gcal_${Math.random().toString(36).substr(2, 9)}`,
                    title: "Architecture Review",
                    description: "External event from synced hub",
                    start_at: new Date(new Date(tomorrow).setHours(14, 0, 0)).toISOString(),
                    end_at: new Date(new Date(tomorrow).setHours(15, 30, 0)).toISOString(),
                }
            ];

            await supabase.from('external_events').insert(mockEvents);
            
            // Update last synced at
            await supabase
                .from('calendar_connections')
                .update({ last_synced_at: new Date().toISOString(), sync_status: 'synced' })
                .eq('id', connId);

            await loadData();
        } catch (err) {
            console.error("Sync error:", err);
        } finally {
            setIsSyncing(false);
        }
    };

    const handleDisconnectProvider = async (connId: string) => {
        if (!confirm("Are you sure you want to revoke this connection? All synced events will be removed.")) return;
        
        setIsSyncing(true);
        try {
            const { error } = await supabase
                .from('calendar_connections')
                .delete()
                .eq('id', connId);

            if (error) throw error;
            await loadData();
        } catch (err) {
            console.error("Disconnect error:", err);
        } finally {
            setIsSyncing(false);
        }
    };

    const handleConnectProvider = async (provider: 'google' | 'outlook') => {
        setIsConnecting(true);
        
        setTimeout(async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) {
                    alert("Authentication required for calendar sync.");
                    setIsConnecting(false);
                    setShowConnectModal(false);
                    return;
                }

                // Check if already connected
                const exists = connections.find(c => c.provider === provider && c.profile_id === user.id);
                if (exists) {
                    alert(`You already have a ${provider} connection.`);
                    setIsConnecting(false);
                    setShowConnectModal(false);
                    return;
                }

                const { data, error } = await supabase
                    .from('calendar_connections')
                    .insert({
                        profile_id: user.id,
                        provider,
                        email: `${user.email?.split('@')[0]}@${provider}.com`,
                        sync_status: 'syncing',
                    })
                    .select()
                    .single();

                if (!error && data) {
                    await syncExternalEvents(data.id, user.id);
                }
                setShowConnectModal(false);
            } catch (err) {
                console.error("Connect error:", err);
            } finally {
                setIsConnecting(false);
            }
        }, 1500);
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
        initial: { opacity: 0, scale: 0.95, y: 30 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: springTransition
    };

    const stagger = {
        animate: {
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.2
            }
        }
    };

    const sidebarItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', active: false, href: '/meetflow/dashboard' },
        { id: 'calendar', icon: CalendarIcon, label: 'Calendar', active: true, href: '/meetflow/ai-calender' },
        { id: 'meetings', icon: Sparkles, label: 'Meetings', active: false, href: '/meetflow/meetings' },
        { id: 'action', icon: Target, label: 'Action Items', active: false, href: '/meetflow/action-items' },
    ];

    if (!isMounted) {
        return <div className="min-h-screen bg-[#050506]" />;
    }

    return (
        <div 
            onMouseMove={handleMouseMove}
            suppressHydrationWarning
            className="relative min-h-screen bg-[#050506] text-white font-sans flex selection:bg-orange-500/30 overflow-hidden group/main"
        >
            {/* Interactive Spotlight */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover/main:opacity-100 transition-opacity duration-500 z-30"
                style={{ background }}
            />

            <div className="mesh-gradient opacity-40 shrink-0" />

            {/* Left Sidebar */}
            <aside className="w-[280px] border-r border-white/5 flex flex-col hidden lg:flex shrink-0 h-screen sticky top-0 glass backdrop-blur-3xl z-40">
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
                            <Link
                                key={item.id}
                                href={item.href}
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
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-8 border-t border-white/5 bg-white/[0.01]">
                    <div className="flex items-center gap-4 cursor-pointer group p-3 rounded-2xl hover:bg-white/5 transition-all">
                        <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 group-hover:border-[#FA5431]/50 transition-colors shadow-2xl group-hover:rotate-3">
                            <img src={profile?.avatar_url || "https://i.pravatar.cc/150?u=a042581f4e"} className="w-full h-full object-cover" alt="User" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-black text-white group-hover:text-[#FA5431] transition-colors leading-none mb-1">{profile?.full_name || "User"}</span>
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">{profile?.role || "Member"}</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Area */}
            <main className="flex-1 flex flex-col h-screen overflow-y-auto w-full relative z-40 hide-scrollbar pt-6 px-4 lg:px-12 pb-24">
                {/* Header Row */}
                <motion.div 
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={springTransition}
                    className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16 pt-10"
                >
                    <div className="max-w-3xl">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, ...springTransition }}
                            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FA5431]/10 border border-[#FA5431]/20 text-[#FA5431] text-[10px] font-black tracking-[0.25em] uppercase mb-6"
                        >
                            <Sparkles className="w-3.5 h-3.5" /> Elite Optimization Active
                        </motion.div>
                        <h2 className="text-5xl sm:text-7xl font-black tracking-tight mb-6 leading-[0.95]">
                            Hub <span className="text-gradient">Redefined.</span>
                        </h2>
                        <p className="text-xl text-zinc-400 font-medium max-w-2xl leading-relaxed">
                            Precision-engineered calendar synthesis, merging MeetFlow sessions with your external ecosystems.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <motion.button 
                            onClick={loadData}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white font-black py-4 px-8 rounded-2xl transition-all text-xs uppercase"
                        >
                            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                            Force Sync
                        </motion.button>
                        <motion.button 
                            onClick={() => setShowConnectModal(true)}
                            whileHover={{ scale: 1.05, y: -4, boxShadow: "0 20px 40px rgba(250, 84, 49, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-[#FA5431] to-[#FF8A50] text-white font-black py-4 px-10 rounded-2xl shadow-2xl transition-all text-sm group uppercase tracking-[0.15em] h-[60px]"
                        >
                            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" /> 
                            Link New Hub
                        </motion.button>
                    </div>
                </motion.div>

                {/* Grid Layout */}
                <motion.div 
                    variants={stagger}
                    initial="initial"
                    animate="animate"
                    className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-12"
                >
                    {/* Left Column (KPIs + Calendar) */}
                    <div className="flex flex-col gap-12">
                        {/* KPIs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                { label: 'MEETFLOW SESSIONS', value: meetings.length, icon: VideoIcon, color: '#FA5431' },
                                { label: 'EXTERNAL EVENTS', value: externalEvents.length, icon: CalendarIcon, color: '#6366f1' }
                            ].map((kpi: any, i: number) => (
                                <motion.div 
                                    key={i}
                                    variants={fadeIn}
                                    className="glass-card rounded-[2.5rem] p-10 flex justify-between items-center group shadow-elite"
                                >
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-4">
                                            {kpi.label}
                                        </span>
                                        <span className="text-5xl font-black text-white tracking-tighter">{kpi.value}</span>
                                    </div>
                                    <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                                        <kpi.icon className="w-10 h-10" style={{ color: kpi.color }} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Unified Calendar View */}
                        <motion.div 
                            variants={fadeIn}
                            className="glass-card rounded-[3rem] p-10 relative flex flex-col min-h-[700px] overflow-hidden shadow-elite"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <h3 className="text-2xl font-black tracking-tight flex items-center gap-4">
                                    Unified Ecosystem <span className="text-zinc-700">/</span> Week 11
                                </h3>
                                <div className="flex items-center gap-3 p-1.5 glass rounded-2xl">
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                                        <div key={day} className={`w-12 h-12 rounded-xl flex items-center justify-center text-xs font-black ${i === 2 ? 'bg-[#FA5431] text-white shadow-lg' : 'text-zinc-500'}`}>
                                            {day[0]}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mock Calendar Grid with Dynamic Data */}
                            <div className="relative flex-1 bg-white/[0.01] rounded-3xl border border-white/5 p-8 flex items-center justify-center">
                                {meetings.length === 0 && externalEvents.length === 0 ? (
                                    <div className="flex flex-col items-center gap-6 opacity-30">
                                        <div className="w-20 h-20 rounded-full border-4 border-dashed border-white/20" />
                                        <p className="text-xs font-black uppercase tracking-[0.4em]">No Dynamic Payloads Detected</p>
                                    </div>
                                ) : (
                                    <div className="w-full flex flex-col gap-6">
                                        <div className="flex items-center gap-6 p-6 rounded-[2rem] bg-[#FA5431]/10 border border-[#FA5431]/20">
                                            <div className="w-12 h-12 rounded-2xl bg-[#FA5431] flex items-center justify-center shadow-lg">
                                                <Target className="w-6 h-6 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xs font-black text-white uppercase tracking-wider mb-1">MeetFlow Prime Directive</p>
                                                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-loose">Automated synchronization active across all nodes.</p>
                                            </div>
                                        </div>
                                        {externalEvents.slice(0, 3).map((event: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.05] transition-all group">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                                                        <CalendarIcon className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-white tracking-tight uppercase">{event.title}</p>
                                                        <p className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.2em] mt-1 italic">Synced from External Hub</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs font-black text-white tracking-tighter">
                                                        {new Date(event.start_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </p>
                                                    <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mt-1">NO CONFLICT</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column (Integrations + Analysis) */}
                    <div className="flex flex-col gap-12">
                        {/* Hub Connections */}
                        <motion.div 
                            variants={fadeIn}
                            className="glass-card rounded-[3rem] p-10 flex flex-col gap-8 border-white/5 shadow-elite relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <RefreshCw className={`w-20 h-20 ${isSyncing ? 'animate-spin' : ''}`} />
                            </div>
                            
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 shadow-inner">
                                        <Zap className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="text-xl font-black tracking-tight uppercase">Integrations</h3>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                {connections.length === 0 ? (
                                    <div className="p-8 rounded-[2rem] border border-dashed border-white/10 flex flex-col items-center text-center gap-6 py-12">
                                        <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em] leading-relaxed">No active external hubs detected in ecosystem hub.</p>
                                        <button 
                                            onClick={() => setShowConnectModal(true)}
                                            className="px-8 py-4 rounded-xl bg-white/5 text-[9px] font-black text-white uppercase tracking-[0.3em] hover:bg-white/10 border border-white/10 transition-all"
                                        >
                                            Initialize Handshake
                                        </button>
                                    </div>
                                ) : (
                                    connections.map((conn) => (
                                        <div key={conn.id} className="p-6 rounded-[2.5rem] bg-white/[0.03] border border-white/10 flex items-center justify-between group hover:bg-white/[0.05] transition-all">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center p-3 shadow-xl group-hover:rotate-3 transition-transform">
                                                    <img src={conn.provider === 'google' ? "https://www.google.com/favicon.ico" : "https://www.microsoft.com/favicon.ico"} className="w-full h-full" alt="Icon" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-black text-white uppercase tracking-tight mb-1">{conn.email}</p>
                                                    <p className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.2em] flex items-center gap-1.5">
                                                        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /> SYNCED
                                                    </p>
                                                </div>
                                            </div>
                                            <button 
                                                onClick={() => handleDisconnectProvider(conn.id)}
                                                className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-700 hover:text-red-500 transition-all opacity-30 group-hover:opacity-100"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>

                        {/* AI Insights (Module 7 Sneak Peek) */}
                        <motion.div 
                            variants={fadeIn}
                            className="glass-card rounded-[3rem] p-10 border-white/5 shadow-elite flex flex-col gap-8"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-[#FA5431]/20 flex items-center justify-center border border-[#FA5431]/20">
                                    <Sparkles className="w-5 h-5 text-[#FA5431]" />
                                </div>
                                <h3 className="text-xl font-black tracking-tight uppercase">AI Optimization</h3>
                            </div>
                            
                            <div className="p-8 rounded-[2rem] bg-orange-500/5 border border-orange-500/10 flex flex-col gap-4">
                                <p className="text-[11px] text-zinc-400 font-medium leading-relaxed italic">
                                    "We've analyzed 48 hours of cross-hub data. Recommended: Quarantine Thursday for Deep Work sync."
                                </p>
                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-orange-500/50" />
                                </div>
                                <div className="flex justify-between items-center text-[9px] font-black text-zinc-500 uppercase tracking-widest">
                                    <span>ENTROPY REDUCTION</span>
                                    <span className="text-[#FA5431]">85%</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
                
                {/* Onboarding Navigation */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="fixed bottom-12 left-0 w-full flex justify-center z-50 pointer-events-none"
                >
                    <div className="bg-[#111113]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-2xl flex items-center gap-6 pointer-events-auto">
                        <div className="flex flex-col gap-0.5 px-4 hidden sm:block">
                            <span className="text-[10px] font-black text-[#FA5431] uppercase tracking-[0.2em]">Step 3 of 5</span>
                            <span className="text-[11px] font-bold text-white uppercase tracking-widest">Calendar Sync</span>
                        </div>
                        <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
                        <button 
                            onClick={() => router.push("/meetflow/team")}
                            className="bg-[#FA5431] hover:bg-[#FF6B4A] active:scale-[0.98] text-white font-black py-3 px-10 rounded-2xl transition-all shadow-lg shadow-orange-600/20 flex items-center gap-3 text-xs uppercase tracking-widest"
                        >
                            Next: Setup Team
                            <ArrowUpRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            </main>

            {/* Connect Calendar Modal */}
            <AnimatePresence>
                {showConnectModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                        <div onClick={() => !isConnecting && setShowConnectModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, y: 20, opacity: 0 }} className="relative w-full max-w-[500px] glass-card rounded-[3.5rem] p-10 border-white/10 shadow-2xl overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[100px] -mr-32 -mt-32" />
                            
                            <div className="flex justify-between items-center mb-10">
                                <h2 className="text-2xl font-black text-white tracking-tight uppercase">Initialize Sync</h2>
                                {!isConnecting && (
                                    <button onClick={() => setShowConnectModal(false)} className="p-2 text-zinc-500 hover:text-white transition-all">
                                        <X className="w-6 h-6" />
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-col gap-6">
                                {[
                                    { id: 'google', name: 'Google Workspace', desc: 'Enterprise G-Cal Access', icon: 'https://www.google.com/favicon.ico' },
                                    { id: 'outlook', name: 'Microsoft 365', desc: 'Corporate Outlook Sync', icon: 'https://www.microsoft.com/favicon.ico' }
                                ].map((hub: any) => (
                                    <button 
                                        key={hub.id}
                                        disabled={isConnecting}
                                        onClick={() => handleConnectProvider(hub.id)}
                                        className="flex items-center gap-6 p-6 rounded-[2.5rem] bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all text-left relative group disabled:opacity-50"
                                    >
                                        <div className="w-16 h-16 rounded-[1.5rem] bg-white flex items-center justify-center p-3 shadow-xl group-hover:scale-110 transition-transform">
                                            <img src={hub.icon} className="w-full h-full" alt="Icon" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-black text-white uppercase tracking-wider mb-1">{hub.name}</p>
                                            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{hub.desc}</p>
                                        </div>
                                        <ExternalLink className="w-5 h-5 text-zinc-800 group-hover:text-white transition-all" />
                                    </button>
                                ))}
                            </div>

                            {isConnecting && (
                                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-6">
                                    <div className="w-16 h-16 rounded-3xl bg-[#FA5431] flex items-center justify-center shadow-2xl">
                                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                                    </div>
                                    <p className="text-[10px] font-black text-white uppercase tracking-[0.4em] animate-pulse">Establishing Secure Hub Connection...</p>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
