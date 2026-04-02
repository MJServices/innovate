"use client"

import React, { useState } from "react";
import {
  Search, Bell, ChevronDown, LayoutDashboard, Calendar, Video, CheckSquare, BarChart2,
  Settings, LogOut, Plus, Search as SearchIcon, Filter, MoreVertical, Clock,
  MapPin, Users, ArrowRight, Sparkles, Target, Zap, Brain, X, TrendingUp,
  FileText, LayoutTemplate, Blocks, HelpCircle, Mic, Bold, Italic, Underline, List, Check,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useEffect } from "react";
import { AccountabilityEngine } from "@/lib/accountability";

export default function DashboardPage() {
  const supabase = createClient();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [organization, setOrganization] = useState<any>(null);
  const [meetings, setMeetings] = useState<any[]>([]);
  const [actionItems, setActionItems] = useState<any[]>([]);
  const [pendingReviews, setPendingReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingDescription, setMeetingDescription] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingTime, setMeetingTime] = useState("");
  const [meetingDuration, setMeetingDuration] = useState("60");
  const [meetingMode, setMeetingMode] = useState<"now" | "schedule">("now");
  const [participantSearch, setParticipantSearch] = useState("");
  const [selectedParticipants, setSelectedParticipants] = useState<any[]>([]);
  const [isCreatingMeeting, setIsCreatingMeeting] = useState(false);
  const [meetingError, setMeetingError] = useState("");

  // Command Center (Module 14) State
  const [taskFilter, setTaskFilter] = useState({ status: 'All', priority: 'All' });
  const [taskSearch, setTaskSearch] = useState("");
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [isBulkUpdating, setIsBulkUpdating] = useState(false);

  // Dynamic KPI state
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [todayMeetingCount, setTodayMeetingCount] = useState(0);
  const [todayMeetingDelta, setTodayMeetingDelta] = useState(0);
  const [totalActionItems, setTotalActionItems] = useState(0);
  const [completionPercent, setCompletionPercent] = useState(0);
  const [timeSavedHours, setTimeSavedHours] = useState(0);

  const handleStartNow = async () => {
    if (!meetingTitle.trim() || !profile?.org_id) return;
    setIsCreatingMeeting(true);
    setMeetingError("");
    try {
      const { data, error } = await supabase
        .from('meetings')
        .insert({
          org_id: profile.org_id,
          host_id: user.id,
          title: meetingTitle.trim(),
          description: meetingDescription.trim() || null,
          status: 'Live',
          scheduled_at: new Date().toISOString(),
          duration_minutes: parseInt(meetingDuration) || 60,
        })
        .select()
        .single();
      if (error) throw error;
      if (data) router.push(`/meetflow/meeting/${data.id}`);
    } catch (err: any) {
      setMeetingError(err.message || "Failed to start meeting.");
    } finally {
      setIsCreatingMeeting(false);
    }
  };

  const handleScheduleMeeting = async () => {
    if (!meetingTitle.trim() || !profile?.org_id) return;
    if (!meetingDate || !meetingTime) {
      setMeetingError("Please pick a date and time to schedule.");
      return;
    }
    setIsCreatingMeeting(true);
    setMeetingError("");
    try {
      const scheduledAt = new Date(`${meetingDate}T${meetingTime}`).toISOString();
      const { data, error } = await supabase
        .from('meetings')
        .insert({
          org_id: profile.org_id,
          host_id: user.id,
          title: meetingTitle.trim(),
          description: meetingDescription.trim() || null,
          status: 'Scheduled',
          scheduled_at: scheduledAt,
          duration_minutes: parseInt(meetingDuration) || 60,
        })
        .select()
        .single();
      if (error) throw error;
      if (data) {
        setMeetings(prev => [...prev, data]);
        setTodayMeetingCount(prev => prev + 1);
        setIsMeetingModalOpen(false);
        // Reset form
        setMeetingTitle("");
        setMeetingDescription("");
        setMeetingDate("");
        setMeetingTime("");
        setMeetingDuration("60");
        setSelectedParticipants([]);
        setMeetingMode("now");
      }
    } catch (err: any) {
      setMeetingError(err.message || "Failed to schedule meeting.");
    } finally {
      setIsCreatingMeeting(false);
    }
  };

  const handleToggleTask = async (taskId: string, currentStatus: string) => {
    try {
      const nextStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed';
      const updated = await AccountabilityEngine.updateTaskStatus(taskId, nextStatus);
      if (updated) {
        setActionItems(prev => prev.map(t => t.id === taskId ? updated : t));
      }
    } catch (err) {
      console.error("Error toggling task:", err);
    }
  };

  const handleBulkUpdate = async (status: string) => {
    if (selectedTasks.length === 0) return;
    setIsBulkUpdating(true);
    try {
      const updated = await AccountabilityEngine.bulkUpdateTasks(selectedTasks, { status });
      if (updated) {
        setActionItems(prev => prev.map((t: any) => {
          const up = updated.find((u: any) => u.id === t.id);
          return up ? up : t;
        }));
        setSelectedTasks([]);
      }
    } catch (err) {
      console.error("Bulk update error:", err);
    } finally {
      setIsBulkUpdating(false);
    }
  };

  useEffect(() => {
    async function getProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
        
        // Fetch profile
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*, organizations(name)')
          .eq('id', user.id)
          .single();
        
        if (profileData) {
          setProfile(profileData);
          setOrganization(profileData.organizations);
          
          // Fetch meetings for this organization
          const { data: meetingsData } = await supabase
            .from('meetings')
            .select('*')
            .eq('org_id', profileData.org_id)
            .order('scheduled_at', { ascending: true });
            
          if (meetingsData) {
            setMeetings(meetingsData);

            // Compute today's meetings
            const today = new Date();
            const todayStr = today.toISOString().split('T')[0];
            const yesterday = new Date(today);
            yesterday.setDate(today.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            const todayMeetings = meetingsData.filter((m: any) =>
              m.scheduled_at?.startsWith(todayStr)
            );
            const yesterdayMeetings = meetingsData.filter((m: any) =>
              m.scheduled_at?.startsWith(yesterdayStr)
            );
            setTodayMeetingCount(todayMeetings.length);
            setTodayMeetingDelta(todayMeetings.length - yesterdayMeetings.length);

            // Compute time saved: completed meetings * avg_duration * 0.3 (AI saves ~30% of note/recap time)
            const completedMeetings = meetingsData.filter((m: any) => m.status === 'Completed');
            const totalMinutes = completedMeetings.reduce((acc: number, m: any) => acc + (m.duration_minutes || 45), 0);
            setTimeSavedHours(parseFloat((totalMinutes * 0.3 / 60).toFixed(1)));
          }

          // Fetch action items
          const { data: tasksData } = await supabase
            .from('action_items')
            .select('*')
            .eq('org_id', profileData.org_id)
            .order('created_at', { ascending: false });
          
          if (tasksData) {
            setActionItems(tasksData);
            // Compute completion stats
            const total = tasksData.length;
            const done = tasksData.filter((t: any) => t.status === 'Completed').length;
            setTotalActionItems(total);
            setCompletionPercent(total > 0 ? Math.round((done / total) * 100) : 0);
          }

          // Fetch team members (other profiles in the same org)
          const { data: membersData } = await supabase
            .from('profiles')
            .select('id, full_name, avatar_url')
            .eq('org_id', profileData.org_id)
            .limit(10);
          if (membersData) setTeamMembers(membersData);

          // Fetch Pending Reviews (Summaries in 'Draft' status)
          const { data: summaryData } = await supabase
            .from('summaries')
            .select('*, meetings(title, scheduled_at, duration_minutes)')
            .eq('org_id', profileData.org_id)
            .eq('status', 'Draft')
            .order('updated_at', { ascending: false })
            .limit(3);

          if (summaryData) setPendingReviews(summaryData);

          AccountabilityEngine.checkAndEscalateOverdueTasks();
        }
      }
      setLoading(false);
    }
    getProfile();
  }, []);

  const filteredTasks = actionItems.filter(task => {
    const matchesStatus = taskFilter.status === 'All' || task.status === taskFilter.status;
    const matchesPriority = taskFilter.priority === 'All' || task.priority === taskFilter.priority;
    const matchesSearch = task.description.toLowerCase().includes(taskSearch.toLowerCase());
    return matchesStatus && matchesPriority && matchesSearch;
  });

  const toggleTaskSelection = (id: string) => {
    setSelectedTasks(prev => 
      prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]
    );
  };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ clientX, clientY, currentTarget }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const renderActionDashboard = () => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-10"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-1 shadow-2xl backdrop-blur-3xl">
                        {['All', 'Pending', 'In Progress', 'Completed'].map(status => (
                            <button
                                key={status}
                                onClick={() => setTaskFilter(prev => ({ ...prev, status }))}
                                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${taskFilter.status === status ? 'bg-[#FA5431] text-white shadow-lg' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-1 shadow-2xl backdrop-blur-3xl">
                        {['All', 'High', 'Medium', 'Low'].map(priority => (
                            <button
                                key={priority}
                                onClick={() => setTaskFilter(prev => ({ ...prev, priority }))}
                                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${taskFilter.priority === priority ? 'bg-[#FA5431] text-white shadow-lg' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
                            >
                                {priority}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative w-full md:w-80">
                    <Search className="w-4 h-4 text-zinc-600 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                        type="text"
                        placeholder="Filter command center..."
                        value={taskSearch}
                        onChange={(e) => setTaskSearch(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-3.5 text-xs font-bold text-white placeholder:text-zinc-700 focus:outline-none focus:border-[#FA5431]/50 transition-all font-mono"
                    />
                </div>
            </div>

            {selectedTasks.length > 0 && (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-[#FA5431] text-white px-8 py-4 rounded-[2rem] flex items-center gap-8 shadow-[0_20px_60px_rgba(250,84,49,0.4)] backdrop-blur-3xl border border-white/20"
                >
                    <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-white text-[#FA5431] flex items-center justify-center font-black text-sm">{selectedTasks.length}</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Actions Selected</span>
                    </div>
                    <div className="w-[1px] h-6 bg-white/20" />
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => handleBulkUpdate('Completed')}
                            className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all hover:scale-105"
                        >
                            Mark Completed
                        </button>
                        <button 
                            onClick={() => handleBulkUpdate('Pending')}
                            className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all hover:scale-105"
                        >
                            Re-open
                        </button>
                        <button 
                            onClick={() => setSelectedTasks([])}
                            className="p-2 hover:bg-white/10 rounded-xl transition-all"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 gap-4">
                {filteredTasks.length === 0 ? (
                    <div className="glass-card rounded-[2rem] p-20 flex flex-col items-center justify-center text-center">
                        <CheckSquare className="w-12 h-12 text-zinc-800 mb-6" />
                        <h3 className="text-lg font-black text-zinc-500 uppercase tracking-widest">Command Center Clear</h3>
                        <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em] mt-2">All tasks synchronized and accounted for.</p>
                    </div>
                ) : (
                    filteredTasks.map(task => (
                        <motion.div 
                            key={task.id}
                            className={`glass-card rounded-[2rem] p-8 flex items-center justify-between group transition-all duration-500 hover:bg-white/[0.03] ${selectedTasks.includes(task.id) ? 'border-[#FA5431]' : ''}`}
                        >
                            <div className="flex items-center gap-6 flex-1 min-w-0">
                                <button 
                                    onClick={() => toggleTaskSelection(task.id)}
                                    className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 transition-all ${selectedTasks.includes(task.id) ? 'bg-[#FA5431] border-[#FA5431] text-white shadow-lg rotate-12' : 'border-white/10 text-zinc-700 hover:border-[#FA5431]/50'}`}
                                >
                                    <Check className={`w-5 h-5 transition-transform ${selectedTasks.includes(task.id) ? 'scale-100' : 'scale-0'}`} />
                                </button>
                                <div className="flex flex-col min-w-0">
                                    <h4 className={`text-base font-bold transition-all truncate ${task.status === 'Completed' ? 'text-zinc-600 line-through' : 'text-zinc-200 group-hover:text-white'}`}>
                                        {task.description}
                                    </h4>
                                    <div className="flex items-center gap-4 mt-2">
                                        <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Assigned to: <span className="text-zinc-400">Host Alpha</span></span>
                                        <div className="w-1 h-1 rounded-full bg-zinc-800" />
                                        <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Due: <span className={new Date(task.due_date) < new Date() && task.status !== 'Completed' ? 'text-red-500' : 'text-zinc-400'}>{task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No date'}</span></span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-8 pl-8 border-l border-white/5">
                                <div className="flex flex-col items-end">
                                    <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full border ${
                                        task.priority === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                        task.priority === 'Medium' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                        'bg-zinc-500/10 text-zinc-500 border-zinc-500/20'
                                    }`}>
                                        {task.priority || 'MEDIUM'} PRIORITY
                                    </span>
                                    <span className={`text-[9px] font-black uppercase tracking-[0.2em] mt-3 ${task.status === 'Completed' ? 'text-emerald-500' : 'text-zinc-500'}`}>
                                        {task.status.toUpperCase()}
                                    </span>
                                </div>
                                <button 
                                    onClick={() => handleToggleTask(task.id, task.status)}
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${task.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'bg-white/5 text-zinc-600 border border-white/10 hover:text-white hover:bg-white/10'}`}
                                >
                                    <CheckSquare className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </motion.div>
    );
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

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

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
      
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 bottom-0 w-24 flex flex-col items-center py-10 glass-nav z-50">
        <Link href="/meetflow/dashboard" className="mb-12 group cursor-pointer">
          <div className="w-12 h-12 bg-gradient-to-br from-[#FA5431] to-[#FF8A50] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(250,84,49,0.3)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
            </svg>
          </div>
        </Link>

        <nav className="flex-1 flex flex-col gap-8">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'calendar', icon: Calendar, label: 'Calendar', href: '/meetflow/ai-calender' },
            { id: 'meetings', icon: Video, label: 'Meetings' },
            { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
            { id: 'analytics', icon: BarChart2, label: 'Analytics' },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => {
                if ((item as any).href) {
                    router.push((item as any).href);
                } else {
                    setActiveTab(item.id);
                }
              }}
              className={`p-3.5 rounded-2xl transition-all duration-500 group relative ${activeTab === item.id ? 'bg-[#FA5431] text-white shadow-[0_0_20px_rgba(250,84,49,0.4)]' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
            >
              <item.icon className="w-6 h-6" />
              <span className="absolute left-full ml-4 px-3 py-1.5 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:ml-6 transition-all shadow-2xl">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-6 mt-auto">
          <button className="p-3.5 text-zinc-500 hover:text-white transition-colors group">
            <Settings className="w-6 h-6 group-hover:rotate-45 transition-transform duration-700" />
          </button>
          <button 
            onClick={async () => {
              await supabase.auth.signOut();
              router.push("/meetflow/login");
            }}
            className="p-3.5 text-zinc-500 hover:text-[#FA5431] transition-colors"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="pl-24 flex flex-col min-h-screen">
        <header className="h-24 px-10 flex items-center justify-between glass border-b border-white/[0.05] sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-black tracking-tighter">
              {organization?.name || "MeetFlow"} Command Center
            </h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">System Online</span>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className={`relative flex items-center transition-all duration-500 ${isSearchFocused ? 'w-96' : 'w-72'}`}>
              <SearchIcon className={`w-4 h-4 absolute left-4 transition-colors ${isSearchFocused ? 'text-[#FA5431]' : 'text-zinc-500'}`} />
              <input
                type="text"
                placeholder="Find anything..."
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="bg-white/5 border border-white/10 rounded-[1.25rem] pl-12 pr-5 py-3 text-xs text-white placeholder:text-zinc-600 w-full focus:outline-none focus:ring-2 focus:ring-[#FA5431]/20 transition-all font-bold backdrop-blur-3xl"
              />
            </div>

            <div className="flex items-center gap-4">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-3 text-zinc-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-3 right-3 w-2 h-2 bg-[#FA5431] rounded-full border-2 border-[#050506] shadow-[0_0_10px_#FA5431]" />
              </motion.button>
              <div className="w-[1px] h-8 bg-white/10" />
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-4 pl-2 cursor-pointer group">
                <div className="text-right flex flex-col">
                  <span className="text-xs font-black text-white group-hover:text-[#FA5431] transition-colors leading-none mb-1">
                    {profile?.full_name || user?.email?.split('@')[0] || "User"}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter leading-none">
                    {profile?.role || "Member"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-[#FA5431]/30 transition-all shadow-2xl group-hover:rotate-3">
                  <img src={profile?.avatar_url || `https://i.pravatar.cc/150?u=${user?.id}`} alt="User" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full p-10">
          {/* Header Row */}
          <motion.div 
            variants={fadeIn}
            initial="initial"
            animate="animate"
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-12"
          >
            <div>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-3">
                Good morning, <span className="text-gradient">
                  {profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || "there"}!
                </span>
              </h2>
              <p className="text-base text-zinc-400 font-medium">
                Here's what's happening with your meetings today.
              </p>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.href = "/meetflow/new-meeting"}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 px-6 sm:px-8 rounded-2xl transition-all text-sm h-12 backdrop-blur-md"
              >
                Schedule Meeting
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsMeetingModalOpen(true)}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#FA5431] hover:bg-[#FF6B4A] text-white font-bold py-3 px-6 sm:px-8 rounded-2xl shadow-[0_8px_25px_rgba(250,84,49,0.3)] transition-all text-sm h-12"
              >
                <Plus className="w-5 h-5" /> New Meeting
              </motion.button>
            </div>
          </motion.div>

          {/* KPI Cards */}
          <motion.div 
            variants={stagger}
            initial="initial"
            animate="animate"
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16"
          >
            {/* KPI 1 */}
            <motion.div 
              variants={fadeIn}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card hover:border-[#FA5431]/30 transition-all duration-300 rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between h-[140px] sm:h-[160px] group"
            >
              <span className="text-xs sm:text-sm font-bold text-zinc-400 group-hover:text-zinc-300 transition-colors uppercase tracking-widest">
                Today's Meetings
              </span>
              <div className="flex items-end justify-between mt-auto">
                <span className="text-4xl sm:text-5xl font-black text-white">{todayMeetingCount}</span>
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-emerald-400 mb-1">
                  <TrendingUp className="w-4 h-4" />
                  {todayMeetingDelta >= 0 ? '+' : ''}{todayMeetingDelta}{' '}
                  <span className="text-zinc-500 font-bold">today</span>
                </div>
              </div>
            </motion.div>
            {/* KPI 2 */}
            <motion.div 
              variants={fadeIn}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card hover:border-[#FA5431]/30 transition-all duration-300 rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between h-[140px] sm:h-[160px] relative overflow-hidden group"
            >
              <span className="text-xs sm:text-sm font-bold text-zinc-400 group-hover:text-zinc-300 transition-colors uppercase tracking-widest">
                Action Items Due
              </span>
              <div className="flex items-end justify-between mt-auto">
                <span className="text-4xl sm:text-5xl font-black text-white">{totalActionItems}</span>
                <div className="w-12 h-12 sm:w-14 sm:h-14 absolute bottom-6 right-6 sm:right-8 shrink-0">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-full h-full transform -rotate-90 text-[#FA5431] drop-shadow-[0_0_8px_rgba(250,84,49,0.4)]"
                  >
                    <path
                      className="text-white/5"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none" stroke="currentColor" strokeWidth="3"
                    />
                    <motion.path
                      initial={{ strokeDasharray: "0, 100" }}
                      animate={{ strokeDasharray: `${completionPercent}, 100` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="text-[#FA5431]"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] sm:text-xs font-black text-white">
                    {completionPercent}%
                  </span>
                </div>
              </div>
            </motion.div>
            {/* KPI 3 */}
            <motion.div 
              variants={fadeIn}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card hover:border-[#FA5431]/30 transition-all duration-300 rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between h-[140px] sm:h-[160px] group"
            >
              <span className="text-xs sm:text-sm font-bold text-zinc-400 group-hover:text-zinc-300 transition-colors uppercase tracking-widest">
                Team Activity
              </span>
              <div className="flex items-end mt-auto">
                <div className="flex -space-x-4 items-center">
                  {teamMembers.slice(0, 3).map((member) => (
                    <motion.div
                      key={member.id}
                      whileHover={{ scale: 1.1, zIndex: 20 }}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-[#080809] bg-zinc-800 flex items-center justify-center overflow-hidden shadow-xl"
                      title={member.full_name || 'Member'}
                    >
                      {member.avatar_url ? (
                        <img src={member.avatar_url} alt={member.full_name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xs font-black text-white">
                          {(member.full_name || '?').charAt(0).toUpperCase()}
                        </span>
                      )}
                    </motion.div>
                  ))}
                  {teamMembers.length > 3 && (
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-[#080809] bg-zinc-900 flex items-center justify-center text-xs font-black z-10 text-white shadow-xl">
                      +{teamMembers.length - 3}
                    </div>
                  )}
                  {teamMembers.length === 0 && (
                    <span className="text-xs text-zinc-600 font-bold uppercase tracking-widest">No members yet</span>
                  )}
                </div>
              </div>
            </motion.div>
            {/* KPI 4 */}
            <motion.div 
              variants={fadeIn}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card hover:border-[#FA5431]/30 transition-all duration-300 rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between h-[140px] sm:h-[160px] group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4">
                 <span className="bg-[#FA5431]/10 text-[#FA5431] border border-[#FA5431]/20 text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full backdrop-blur-md">
                  AI INSIGHT
                </span>
              </div>
              <span className="text-xs sm:text-sm font-bold text-zinc-400 group-hover:text-zinc-300 transition-colors uppercase tracking-widest">
                Time Saved
              </span>
              <div className="flex items-end justify-between mt-auto">
                <span className="text-4xl sm:text-5xl font-black text-white">
                  {timeSavedHours}
                  <span className="text-2xl sm:text-3xl text-zinc-600 font-bold ml-1">h</span>
                </span>
              </div>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {activeTab === 'overview' ? (
              <>
                {/* LEFT COLUMN - MAIN SCHEDULE (Takes 2 columns of space on XL) */}
                <div className="xl:col-span-2 flex flex-col gap-8 sm:gap-10">
                  {/* Today's Schedule Section */}
                  <section>
                    <div className="flex items-center justify-between mb-4 sm:mb-6 px-1 sm:px-2">
                  <h3 className="text-lg font-bold text-white">
                    Today's Schedule
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] sm:text-xs text-zinc-500 font-semibold">
                    <div className="w-2 h-2 rounded-full bg-[#FA5431] animate-pulse" />
                    Current Time: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                <div className="flex flex-col relative">
                  {/* Vertical Current Time Line Component */}
                  <div className="absolute top-[160px] left-0 right-0 h-[1px] bg-[#FA5431] z-0 opacity-50 hidden sm:block pointer-events-none"></div>
                  <div className="absolute top-[156px] -left-[4px] w-2 h-2 rounded-full bg-[#FA5431] z-10 hidden sm:block shadow-[0_0_10px_#FA5431]"></div>

                  <div className="flex flex-col gap-3 sm:gap-4 sm:ml-4 overflow-hidden relative pb-2 sm:pb-0">
                    {meetings.length === 0 ? (
                      <div className="glass-card rounded-[1.5rem] p-10 flex flex-col items-center justify-center text-center opacity-60 border-dashed border-white/10">
                        <Video className="w-10 h-10 text-zinc-600 mb-4" />
                        <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest">No meetings scheduled</p>
                        <p className="text-[10px] text-zinc-600 font-medium mt-1 uppercase tracking-widest">Synchronize your calendar or create a new sync node</p>
                      </div>
                    ) : (
                      meetings.map((meeting, index) => {
                        const scheduledDate = new Date(meeting.scheduled_at);
                        const isUpcoming = scheduledDate > new Date();
                        
                        return (
                          <motion.div 
                            key={meeting.id}
                            variants={fadeIn}
                            whileHover={{ scale: 1.01 }}
                            className={`glass-card rounded-[1.5rem] p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative z-10 transition-all hover:bg-white/5 cursor-pointer ${meeting.status === 'Completed' ? 'opacity-80 border-[#FA5431]/20' : ''}`}
                            onClick={() => {
                              if (meeting.status === 'Completed') {
                                router.push(`/meetflow/meeting-summary/${meeting.id}`);
                              } else if (meeting.status === 'Live') {
                                router.push(`/meetflow/meeting/${meeting.id}`);
                              }
                            }}
                          >
                            <div className="flex flex-col">
                              <span className="text-xs text-zinc-500 font-black mb-2 uppercase tracking-widest">
                                {scheduledDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — {meeting.duration_minutes} MINS
                              </span>
                              <h4 className="text-base sm:text-lg font-black text-white mb-2">
                                {meeting.title}
                              </h4>
                              <p className="text-sm text-zinc-500 font-medium truncate max-w-md">
                                {meeting.description || "No agenda provided."}
                              </p>
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full self-start sm:self-auto shrink-0 border ${
                              meeting.status === 'Completed' 
                                ? 'bg-white/5 text-zinc-400 border-white/10' 
                                : isUpcoming 
                                  ? 'bg-[#FA5431]/10 text-[#FA5431] border-[#FA5431]/20'
                                  : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            }`}>
                              {meeting.status.toUpperCase()}
                            </span>
                          </motion.div>
                        );
                      })
                    )}
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-lg font-bold text-white mb-4 sm:mb-6 px-1 sm:px-2">
                  Pending Review
                </h3>

                <div className="flex overflow-x-auto pb-4 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar">
                  {pendingReviews.length === 0 ? (
                    <div className="col-span-full py-10 glass-card rounded-[1.5rem] flex flex-col items-center justify-center text-center opacity-40">
                       <p className="text-xs font-bold uppercase tracking-widest italic">All syntheses confirmed</p>
                    </div>
                  ) : (
                    pendingReviews.map((item) => (
                      <motion.div 
                        key={item.id}
                        variants={fadeIn}
                        whileHover={{ y: -5 }}
                        className="min-w-[260px] sm:min-w-0 glass-card rounded-[1.5rem] p-6 flex flex-col relative overflow-hidden transition-all duration-300 group cursor-pointer"
                        onClick={() => router.push(`/meetflow/meeting-summary/${item.meeting_id}`)}
                      >
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-yellow-500/50 via-yellow-400 to-transparent"></div>
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-xl bg-yellow-400/10 flex items-center justify-center border border-yellow-400/20 text-yellow-400 group-hover:bg-yellow-400/20 transition-colors">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-yellow-500 bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">
                            {item.perspective || 'DRAFT'}
                          </span>
                        </div>
                        <h4 className="font-black text-base text-white mb-1 truncate">
                          {item.meetings?.title || "Untitled Meeting"}
                        </h4>
                        <span className="text-xs text-zinc-500 font-bold mb-6 italic">
                          {item.meetings?.scheduled_at ? new Date(item.meetings.scheduled_at).toLocaleDateString() : 'Recent'} • {item.meetings?.duration_minutes || 0} mins
                        </span>
                        <button className="w-full bg-white/5 hover:bg-white/10 text-white font-black text-[10px] uppercase tracking-widest py-3 rounded-xl border border-white/5 transition-colors mt-auto">
                          Review synthesis
                        </button>
                      </motion.div>
                    ))
                  )}
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN - ACTIONS & INSIGHTS (Takes 1 column space on XL) */}
            <motion.div 
              variants={stagger}
              initial="initial"
              animate="animate"
              className="flex flex-col gap-8 mt-4 sm:mt-0"
            >
              {/* Action Items List */}
              <motion.div 
                variants={fadeIn}
                className="glass-card rounded-[2rem] p-8 flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-black text-white">
                    Action Items
                  </h3>
                  <button className="text-[#FA5431] text-xs font-black hover:text-[#FF6B4A] transition-colors uppercase tracking-[0.2em]">
                    View All
                  </button>
                </div>

                <div className="flex flex-col gap-6">
                  {actionItems.length === 0 ? (
                    <div className="py-4 text-center opacity-50">
                      <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 italic">No tasks identified</p>
                    </div>
                  ) : (
                    actionItems.slice(0, 5).map((task) => {
                      const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'Completed';
                      return (
                        <motion.div 
                          key={task.id}
                          whileHover={{ x: 5 }}
                          className="flex items-start gap-4 group cursor-pointer"
                          onClick={() => handleToggleTask(task.id, task.status)}
                        >
                          <div className={`w-5 h-5 rounded-lg border-2 mt-0.5 transition-colors shrink-0 flex items-center justify-center ${task.status === 'Completed' ? 'bg-[#FA5431] border-[#FA5431]' : 'border-zinc-700 group-hover:border-[#FA5431]'}`}>
                            {task.status === 'Completed' ? (
                               <Check className="w-3 h-3 text-white" />
                            ) : (
                              <div className="w-2 h-2 rounded bg-[#FA5431] opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </div>
                          <div className="flex flex-col gap-2 flex-1 w-full max-w-[calc(100%-2.5rem)]">
                            <span className={`text-sm font-bold transition-colors truncate pr-2 ${task.status === 'Completed' ? 'text-zinc-600 line-through' : 'text-zinc-200 group-hover:text-white'}`}>
                              {task.description}
                            </span>
                            <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full self-start border ${
                              task.status === 'Completed' 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                : isOverdue
                                  ? 'bg-red-500/10 text-red-400 border-red-500/20'
                                  : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                            }`}>
                              {task.status === 'Completed' ? 'COMPLETED' : isOverdue ? 'OVERDUE' : task.status.toUpperCase()}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </motion.div>

              {/* AI Insights Box */}
              <motion.div 
                variants={fadeIn}
                whileHover={{ y: -5 }}
                className="relative overflow-hidden group cursor-pointer rounded-[2rem] border border-[#FA5431]/30 bg-[#FA5431]/10 backdrop-blur-3xl p-8"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#FA5431]/20 rounded-full blur-[60px] pointer-events-none group-hover:bg-[#FA5431]/30 transition-colors duration-500" />
                <div className="flex items-center gap-3 mb-5 relative z-10">
                  <div className="p-2 bg-[#FA5431]/20 rounded-lg border border-[#FA5431]/30">
                    <Sparkles className="w-5 h-5 text-[#FA5431]" />
                  </div>
                  <h3 className="text-base font-black text-[#FA5431] tracking-widest uppercase">
                    AI Insights
                  </h3>
                </div>
                <p className="text-base text-zinc-200 leading-relaxed mb-8 relative z-10 font-medium">
                  Based on your morning sync, you have a <span className="text-white font-black">45-minute gap</span> at 2 PM.
                  Perfect for focusing on the <span className="text-[#FA5431] font-black">Design Tokens</span> task.
                </p>
                <button className="text-[#FA5431] hover:text-[#FF6B4A] transition-colors text-sm font-black flex items-center gap-2 self-start relative z-10 group uppercase tracking-widest">
                  Optimize my calendar{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>

              {/* Recent Activity */}
              <motion.div 
                variants={fadeIn}
                className="glass-card rounded-[2rem] p-8 flex flex-col"
              >
                <h3 className="text-lg font-black text-white mb-8">
                  Recent Activity
                </h3>

                <div className="flex flex-col gap-0 relative">
                  {/* Vertical connecting line */}
                  <div className="absolute top-4 bottom-4 left-4 w-[2px] bg-white/5 z-0"></div>

                  {[
                    { user: "Sarah Chen", action: 'completed action item: "Finalize API spec"', time: "10 minutes ago", img: "https://i.pravatar.cc/150?u=4", accent: "emerald-500" },
                    { user: "Meetflow AI", action: 'generated a summary for "Engineering Sync"', time: "1 hour ago", icon: true },
                    { user: "Marcus Wright", action: 'created a new meeting: "Q4 Planning"', time: "2 hours ago", img: "https://i.pravatar.cc/150?u=44" }
                  ].map((activity, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ x: 5 }}
                      className="flex items-start gap-5 mb-8 last:mb-0 relative z-10 group cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-full border-2 border-zinc-800 bg-zinc-900 flex items-center justify-center shrink-0 shadow-lg relative overflow-hidden group-hover:border-[#FA5431]/50 transition-colors">
                        {activity.icon ? (
                           <div className="bg-[#FA5431]/10 w-full h-full flex items-center justify-center">
                              <Sparkles className="w-4 h-4 text-[#FA5431]" />
                           </div>
                        ) : (
                          <img src={activity.img} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex flex-col gap-1">
                        <p className="text-sm text-zinc-300 font-medium leading-snug group-hover:text-white transition-colors">
                          <span className={`font-black ${activity.icon ? 'text-[#FA5431]' : 'text-white'}`}>{activity.user}</span>{" "}
                          {activity.action}
                        </p>
                        <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">
                          {activity.time}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </>
        ) : activeTab === 'tasks' ? (
            <div className="xl:col-span-3">
                {renderActionDashboard()}
            </div>
        ) : (
            <div className="xl:col-span-3 glass-card rounded-[2rem] p-20 flex flex-col items-center justify-center text-center">
                <LayoutTemplate className="w-12 h-12 text-zinc-800 mb-6" />
                <h3 className="text-lg font-black text-zinc-500 uppercase tracking-widest">{activeTab.toUpperCase()} Coming Soon</h3>
                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em] mt-2">Intelligence modules are being synchronized.</p>
            </div>
        )}
      </div>

          {/* Quick Access Section (Full Width Bottom) */}
          <motion.section 
            variants={fadeIn}
            className="mt-16 sm:mt-24 w-full"
          >
            <h3 className="text-xl font-black text-white mb-8 px-2 uppercase tracking-widest">
              Quick Access
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              {[
                { label: "Templates", icon: LayoutTemplate, path: "/meetflow/dashboard/meeting-template" },
                { label: "Team", icon: Users, path: "/meetflow/dashboard/team-management" },
                { label: "Integrations", icon: Blocks, path: "/meetflow/integrations" },
                { label: "Help Center", icon: HelpCircle, path: "/meetflow/dashboard/help" }
              ].map((item, i) => (
                <motion.button
                  key={i}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.location.href = item.path}
                  className="cursor-pointer glass-card group rounded-[2rem] p-8 flex flex-col items-center justify-center gap-6 transition-all duration-300 h-[160px] sm:h-[180px]"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-zinc-400 group-hover:text-white group-hover:bg-[#FA5431] group-hover:border-[#FA5431] group-hover:shadow-[0_0_20px_rgba(250,84,49,0.4)] transition-all duration-300">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-black text-zinc-400 group-hover:text-white transition-colors uppercase tracking-[0.2em]">
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Footer Tagline */}
          <div className="flex justify-center mt-12 sm:mt-16 pt-8 border-t border-white/5">
            <p className="text-[10px] text-zinc-600 font-medium tracking-wide">
              © 2024 Meetflow. Powered by Next-Gen AI Insights.
            </p>
          </div>
        </main>
      </div>

      {/* Create Meeting Modal Overlay */}
      <AnimatePresence>
        {isMeetingModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setIsMeetingModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111113] w-full max-w-[640px] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="px-8 pt-8 pb-6 border-b border-white/5 flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">New Meeting</h2>
                  <p className="text-xs text-zinc-500 font-medium mt-1">Set up your meeting details below</p>
                </div>
                <button
                  onClick={() => setIsMeetingModalOpen(false)}
                  className="p-2 text-zinc-500 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                ><X className="w-5 h-5" /></button>
              </div>

              {/* Mode Toggle */}
              <div className="px-8 pt-6">
                <div className="flex gap-3 bg-white/5 p-1 rounded-2xl border border-white/10">
                  <button
                    onClick={() => setMeetingMode("now")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                      meetingMode === "now"
                        ? "bg-[#FA5431] text-white shadow-lg shadow-orange-600/20"
                        : "text-zinc-500 hover:text-white"
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Start Now
                  </button>
                  <button
                    onClick={() => setMeetingMode("schedule")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                      meetingMode === "schedule"
                        ? "bg-[#FA5431] text-white shadow-lg shadow-orange-600/20"
                        : "text-zinc-500 hover:text-white"
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Schedule
                  </button>
                </div>
              </div>

              {/* Form Body */}
              <div className="flex-1 overflow-y-auto px-8 py-6 flex flex-col gap-5">
                {/* Title */}
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Meeting Title *</label>
                  <input
                    type="text"
                    value={meetingTitle}
                    onChange={(e) => setMeetingTitle(e.target.value)}
                    placeholder="e.g. Q4 Strategy Review"
                    className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Description</label>
                  <textarea
                    rows={2}
                    value={meetingDescription}
                    onChange={(e) => setMeetingDescription(e.target.value)}
                    placeholder="Agenda, goals, context..."
                    className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all resize-none"
                  />
                </div>

                {/* Date + Time (only in schedule mode) */}
                <AnimatePresence>
                  {meetingMode === "schedule" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="grid grid-cols-2 gap-4 overflow-hidden"
                    >
                      <div>
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Date *</label>
                        <input
                          type="date"
                          value={meetingDate}
                          onChange={(e) => setMeetingDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Time *</label>
                        <input
                          type="time"
                          value={meetingTime}
                          onChange={(e) => setMeetingTime(e.target.value)}
                          className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Duration */}
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Duration</label>
                  <div className="flex gap-2">
                    {["30", "45", "60", "90", "120"].map((d) => (
                      <button
                        key={d}
                        onClick={() => setMeetingDuration(d)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${
                          meetingDuration === d
                            ? "bg-[#FA5431]/10 border-[#FA5431]/40 text-[#FA5431]"
                            : "bg-[#18181B] border-white/5 text-zinc-500 hover:text-white hover:border-white/20"
                        }`}
                      >
                        {d}m
                      </button>
                    ))}
                  </div>
                </div>

                {/* Participants */}
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Participants</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search team members..."
                      value={participantSearch}
                      onChange={(e) => setParticipantSearch(e.target.value)}
                      className="w-full bg-[#18181B] border border-white/5 rounded-xl px-4 py-3 text-sm font-medium text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#FA5431]/50 transition-all"
                    />
                    {/* Suggestions Dropdown */}
                    <AnimatePresence>
                      {participantSearch.trim().length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="absolute top-full left-0 right-0 mt-2 bg-[#1C1C1F] border border-white/10 rounded-xl overflow-hidden z-20 shadow-2xl"
                        >
                          {teamMembers
                            .filter((m) =>
                              (m.full_name || "").toLowerCase().includes(participantSearch.toLowerCase()) &&
                              !selectedParticipants.find((p) => p.id === m.id)
                            )
                            .map((member) => (
                              <button
                                key={member.id}
                                onClick={() => {
                                  setSelectedParticipants((prev) => [...prev, member]);
                                  setParticipantSearch("");
                                }}
                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                              >
                                <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center overflow-hidden shrink-0">
                                  {member.avatar_url ? (
                                    <img src={member.avatar_url} className="w-full h-full object-cover" alt="" />
                                  ) : (
                                    <span className="text-xs font-black text-white">{(member.full_name || "?").charAt(0)}</span>
                                  )}
                                </div>
                                <span className="text-sm font-semibold text-white">{member.full_name || "Unknown"}</span>
                              </button>
                            ))}
                          {teamMembers.filter((m) =>
                            (m.full_name || "").toLowerCase().includes(participantSearch.toLowerCase()) &&
                            !selectedParticipants.find((p) => p.id === m.id)
                          ).length === 0 && (
                            <p className="text-xs text-zinc-600 font-bold px-4 py-3">No members found</p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {/* Selected participants */}
                  {selectedParticipants.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selectedParticipants.map((p) => (
                        <div key={p.id} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl pl-2 pr-3 py-1.5">
                          <div className="w-5 h-5 rounded-full bg-zinc-700 flex items-center justify-center overflow-hidden">
                            {p.avatar_url ? (
                              <img src={p.avatar_url} className="w-full h-full object-cover" alt="" />
                            ) : (
                              <span className="text-[9px] font-black text-white">{(p.full_name || "?").charAt(0)}</span>
                            )}
                          </div>
                          <span className="text-[11px] font-bold text-white">{p.full_name}</span>
                          <button onClick={() => setSelectedParticipants((prev) => prev.filter((x) => x.id !== p.id))}>
                            <X className="w-3 h-3 text-zinc-500 hover:text-white transition-colors" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* AI Engine Badge */}
                <div className="flex items-center gap-3 bg-[#FA5431]/5 border border-[#FA5431]/15 rounded-xl p-4">
                  <Sparkles className="w-4 h-4 text-[#FA5431] shrink-0" />
                  <div>
                    <p className="text-xs font-black text-white">AI Engine Enabled</p>
                    <p className="text-[10px] text-zinc-500">Real-time transcription, analysis & summaries</p>
                  </div>
                </div>

                {/* Error */}
                {meetingError && (
                  <p className="text-red-400 text-xs font-semibold bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                    {meetingError}
                  </p>
                )}
              </div>

              {/* Footer Actions */}
              <div className="px-8 py-6 border-t border-white/5 flex gap-3">
                <button
                  onClick={() => setIsMeetingModalOpen(false)}
                  className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={meetingMode === "now" ? handleStartNow : handleScheduleMeeting}
                  disabled={isCreatingMeeting || !meetingTitle.trim()}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FA5431] hover:bg-[#FF6B4A] text-white text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-orange-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCreatingMeeting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : meetingMode === "now" ? (
                    <><Zap className="w-4 h-4" /> Start Meeting Now</>
                  ) : (
                    <><Calendar className="w-4 h-4" /> Schedule Meeting</>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
