"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { Video, PhoneIncoming, X, Check } from "lucide-react";

export default function MeetingInvitesListener() {
    const supabase = createClient();
    const router = useRouter();
    const [userId, setUserId] = useState<string | null>(null);
    const [incomingInvite, setIncomingInvite] = useState<any | null>(null);

    useEffect(() => {
        async function init() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUserId(user.id);
            }
        }
        init();
    }, []);

    useEffect(() => {
        if (!userId) return;

        const channel = supabase.channel('meeting-invites')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'meeting_participants',
                    filter: `user_id=eq.${userId}`
                },
                async (payload: any) => {
                    const newParticipant = payload.new;
                    if (newParticipant.status === 'Invited') {
                        // Fetch meeting details to show in pop-up
                        const { data: meeting } = await supabase
                            .from('meetings')
                            .select('*, profiles!meetings_host_id_fkey(full_name, avatar_url)')
                            .eq('id', newParticipant.meeting_id)
                            .single();
                        
                        if (meeting && meeting.status === 'Live') {
                            setIncomingInvite({ ...newParticipant, meeting });
                        }
                    }
                }
            )
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'meeting_participants',
                    filter: `user_id=eq.${userId}`
                },
                async (payload: any) => {
                    const updatedParticipant = payload.new;
                    if (updatedParticipant.status === 'Invited') {
                        const { data: meeting } = await supabase
                            .from('meetings')
                            .select('*, profiles!meetings_host_id_fkey(full_name, avatar_url)')
                            .eq('id', updatedParticipant.meeting_id)
                            .single();
                        
                        if (meeting && meeting.status === 'Live') {
                            setIncomingInvite({ ...updatedParticipant, meeting });
                        }
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [userId]);

    const handleAccept = async () => {
        if (!incomingInvite) return;
        
        // Update status to accepted
        await supabase
            .from('meeting_participants')
            .update({ status: 'Accepted', joined_at: new Date().toISOString() })
            .eq('id', incomingInvite.id);

        const meetingId = incomingInvite.meeting_id;
        setIncomingInvite(null);
        router.push(`/meetflow/meeting/${meetingId}`);
    };

    const handleDecline = async () => {
        if (!incomingInvite) return;

        await supabase
            .from('meeting_participants')
            .update({ status: 'Declined' })
            .eq('id', incomingInvite.id);
            
        setIncomingInvite(null);
    };

    return (
        <AnimatePresence>
            {incomingInvite && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        className="w-full max-w-sm bg-[#111113]/95 border border-white/10 rounded-[2rem] p-8 shadow-[0_0_50px_rgba(250,84,49,0.15)] flex flex-col items-center relative overflow-hidden text-center"
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 bg-[#FA5431]/10 rounded-full blur-[50px] pointer-events-none -mr-10 -mt-10" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[40px] pointer-events-none -ml-10 -mb-10" />
                        
                        <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-6 overflow-hidden shadow-2xl relative">
                            <img 
                                src={incomingInvite.meeting.profiles?.avatar_url || `https://i.pravatar.cc/150?u=${incomingInvite.meeting.host_id}`} 
                                className="w-full h-full object-cover scale-110" 
                                alt="Host"
                            />
                            <div className="absolute inset-0 bg-[#FA5431]/20 animate-pulse mix-blend-overlay"></div>
                        </div>

                        <div className="flex items-center gap-2 mb-2 bg-[#FA5431]/10 px-3 py-1 rounded-full border border-[#FA5431]/20">
                            <div className="w-2 h-2 rounded-full bg-[#FA5431] animate-[ping_1.5s_infinite]"></div>
                            <span className="text-[9px] font-black text-[#FA5431] uppercase tracking-[0.2em]">Incoming Sync</span>
                        </div>

                        <h3 className="text-xl font-black text-white mt-2 mb-1 tracking-tight">
                            {incomingInvite.meeting.profiles?.full_name || "Network Node"}
                        </h3>
                        <p className="text-xs text-zinc-400 font-medium mb-1">
                            is requesting your presence in 
                        </p>
                        <p className="text-sm font-bold text-white tracking-wide mb-8">
                            "{incomingInvite.meeting.title}"
                        </p>

                        <div className="flex items-center gap-6 w-full px-4">
                            <button 
                                onClick={handleDecline}
                                className="flex-1 flex flex-col items-center justify-center gap-2 group"
                            >
                                <div className="w-14 h-14 rounded-full bg-[#E53E3E]/10 border border-[#E53E3E]/20 text-[#E53E3E] group-hover:bg-[#E53E3E] group-hover:text-white flex items-center justify-center transition-all shadow-lg group-hover:shadow-[#E53E3E]/30">
                                    <X className="w-6 h-6" />
                                </div>
                                <span className="text-[10px] font-black text-zinc-500 group-hover:text-[#E53E3E] uppercase tracking-widest transition-colors">Decline</span>
                            </button>

                            <button 
                                onClick={handleAccept}
                                className="flex-1 flex flex-col items-center justify-center gap-2 group"
                            >
                                <div className="w-16 h-16 rounded-full bg-emerald-500 border border-emerald-500/50 text-white hover:bg-emerald-400 flex items-center justify-center transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-105">
                                    <Check className="w-8 h-8" />
                                </div>
                                <span className="text-[10px] font-black text-emerald-500 group-hover:text-emerald-400 uppercase tracking-widest transition-colors">Accept</span>
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
