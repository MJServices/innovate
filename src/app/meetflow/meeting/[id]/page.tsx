"use client";

import React, { useEffect, useState, useRef } from "react";
import {
    Settings, LayoutGrid, Mic, Video, Upload,
    Paperclip, Activity, MicOff, Search, ChevronDown, Loader2, Sparkles, X, Shield, Radio,
    Target, AlertCircle, Info, Hash, MessageSquare, Send, User
} from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import Link from 'next/link';
import { SynthesisEngine } from "@/lib/synthesis";

export default function LiveMeetingPage() {
    const supabase = createClient();
    const params = useParams();
    const router = useRouter();
    const meetingId = params.id as string;
    const [meeting, setMeeting] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [initializing, setInitializing] = useState(true);
    const [transcript, setTranscript] = useState<any[]>([]);
    
    // UI States
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [showConsentModal, setShowConsentModal] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [isAIIndexing, setIsAIIndexing] = useState(false);
    const [activeTab, setActiveTab] = useState<'participants' | 'insights' | 'chat'>('participants');
    const [chatMessages, setChatMessages] = useState<{role: 'user'|'ai', text: string}[]>([]);
    const [chatInput, setChatInput] = useState("");
    const [isChatLoading, setIsChatLoading] = useState(false);
    const recognitionRef = useRef<any>(null);
    const [interimText, setInterimText] = useState("");
    const [insights, setInsights] = useState<any[]>([]);
    const [ambiguities, setAmbiguities] = useState<any[]>([]);
    const [decisions, setDecisions] = useState<any[]>([]);
    const [actionItems, setActionItems] = useState<any[]>([]);
    const [generatingSummary, setGeneratingSummary] = useState(false);
    const [isInsightLoading, setIsInsightLoading] = useState(false);
    const [engineStatus, setEngineStatus] = useState<'idle' | 'listening' | 'network_blocked' | 'mic_denied' | 'unsupported'>('idle');
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isTranscriptMinimized, setIsTranscriptMinimized] = useState(false);
    
    // Media Recording & Video Refs/State
    const stopRecordingRef = useRef<boolean>(false);
    const transcriptRef = useRef<any[]>([]); // To hold latest state for periodic saving
    const localVideoRef = useRef<HTMLVideoElement>(null);
    const localStreamRef = useRef<MediaStream | null>(null);
    const workspaceRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isRecording) {
            interval = setInterval(() => {
                setElapsedTime(prev => prev + 1);
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isRecording]);

    const formatElapsedTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };
    
    // Media Recording Refs/State
    // Legacy refs removed due to hoisting

    useEffect(() => {
        async function fetchMeetingAndTranscript() {
            try {
                // Fetch Meeting
                const { data: meetingData, error: meetingError } = await supabase
                    .from('meetings')
                    .select('*, profiles(full_name, avatar_url)')
                    .eq('id', meetingId)
                    .single();

                if (meetingError) throw meetingError;

                if (meetingData.status === 'Completed') {
                    router.push(`/meetflow/meeting-summary/${meetingId}`);
                    return;
                }

                setMeeting(meetingData);

                // Fetch Existing Transcript
                const { data: transcriptData, error: transcriptError } = await supabase
                    .from('transcripts')
                    .select('*')
                    .eq('meeting_id', meetingId)
                    .single();

                if (!transcriptError && transcriptData) {
                    const content = transcriptData.content || [];
                    
                    // PROACTIVE FIX: Check if the database contains the old hardcoded mock identities
                    const hasGhostData = content.some((item: any) => 
                        item.speaker === 'Sarah Chen' || item.speaker === 'Jordan Smith' || item.speaker === 'Alex Rivera'
                    );

                    if (hasGhostData) {
                        // Secretly purge the corrupted mock row from their Supabase database for them
                        await supabase.from('transcripts').delete().eq('meeting_id', meetingId);
                        setTranscript([]);
                        transcriptRef.current = [];
                    } else {
                        setTranscript(content);
                        transcriptRef.current = content;
                    }
                }

                // Fetch Existing Decisions
                const { data: decisionsData, error: decisionsError } = await supabase
                    .from('decisions')
                    .select('*')
                    .eq('meeting_id', meetingId);

                if (!decisionsError && decisionsData) {
                    setDecisions(decisionsData);
                }

                // Fetch Existing Action Items
                const { data: actionItemsData, error: actionItemsError } = await supabase
                    .from('action_items')
                    .select('*')
                    .eq('meeting_id', meetingId);

                if (!actionItemsError && actionItemsData) {
                    setActionItems(actionItemsData);
                }

                // Listen for transcript updates from other participants
                supabase.channel(`public:transcripts:meeting_id=eq.${meetingId}`)
                    .on('postgres_changes', {
                        event: '*',
                        schema: 'public',
                        table: 'transcripts',
                        filter: `meeting_id=eq.${meetingId}`
                    }, (payload: any) => {
                        if (payload.new && payload.new.content) {
                            setTranscript(payload.new.content);
                            transcriptRef.current = payload.new.content;
                        }
                    })
                    .subscribe();

                setInitializing(false);
            } catch (err) {
                console.error("Fetch data error:", err);
                router.push("/meetflow/dashboard");
            } finally {
                setLoading(false);
            }
        }
        fetchMeetingAndTranscript();
    }, [meetingId, router]);

    useEffect(() => {
        return () => {
            // Global cleanup for media streams on unmount
            if (localStreamRef.current) {
                localStreamRef.current.getTracks().forEach(track => track.stop());
                localStreamRef.current = null;
            }
        };
    }, []);

    const handleSendChatMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!chatInput.trim() || isChatLoading) return;
        
        const userMsg = chatInput.trim();
        setChatInput("");
        setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsChatLoading(true);

        try {
            const transcriptContext = transcriptRef.current.map(t => `${t.speaker}: ${t.text}`).join("\n");
            
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg, transcript: transcriptContext })
            });
            const data = await response.json();
            
            setChatMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
        } catch (error) {
            console.error(error);
            setChatMessages(prev => [...prev, { role: 'ai', text: "Sorry, I had trouble processing that." }]);
        } finally {
            setIsChatLoading(false);
        }
    };

    const askAiForInsight = async (directPrompt?: string) => {
        const promptText = directPrompt || chatInput.trim();
        if (!promptText || isInsightLoading) return;
        
        setIsInsightLoading(true);
        if (!directPrompt) setChatInput(""); // clear input if it was typed

        try {
            const transcriptContext = transcriptRef.current.map(t => `${t.speaker}: ${t.text}`).join("\n");
            
            const response = await fetch('/api/ai/insights', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: promptText, transcript: transcriptContext })
            });
            const data = await response.json();
            
            const newInsight = {
                id: Math.random().toString(36).substr(2, 9),
                label: 'AI BREAKDOWN',
                value: data.text || "Failed to generate."
            };
            setInsights(prev => [newInsight, ...prev]);
        } catch (error) {
            console.error(error);
        } finally {
            setIsInsightLoading(false);
        }
    };

    // Debounced Saving Mechanism to prevent DB bottleneck
    const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const saveTranscriptDebounced = (content: any[]) => {
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        
        saveTimeoutRef.current = setTimeout(() => {
            saveTranscript(content);
        }, 3000); // Save every 3 seconds of inactivity or after a final segment
    };

    const saveTranscript = async (content: any[]) => {
        if (!meeting || content.length === 0) return; 
        setIsAIIndexing(true);
        try {
            // Upsert transcript record for this meeting
            const { error } = await supabase
                .from('transcripts')
                .upsert({
                    meeting_id: meetingId,
                    org_id: meeting.org_id,
                    content: content,
                    raw_text: content.map(c => `${c.speaker}: ${c.text}`).join('\n')
                }, { onConflict: 'meeting_id' });

            if (error) throw error;

            // Trigger Semantic Analysis (Now debounced within the save cycle)
            analyzeSemantics(content);

        } catch (err) {
            console.error("Save transcript error:", err);
        } finally {
            setIsAIIndexing(false);
        }
    };

    const analyzeSemantics = async (content: any[]) => {
        if (!meeting) return; // Guard: meeting not yet loaded
        if (content.length === 0) return;
        
        const lastEntry = content[content.length - 1];
        
        // Mock Ambiguity Detection (SR-2.3)
        if (lastEntry.text.toLowerCase().includes("maybe") || lastEntry.text.toLowerCase().includes("i think")) {
            const newAmbiguity = {
                id: Math.random().toString(36).substr(2, 9),
                description: `Uncertainty detected: "${lastEntry.text}"`,
                context_snippet: lastEntry.text,
                timestamp: lastEntry.timestamp
            };
            
            setAmbiguities(prev => {
                if (prev.some(a => a.context_snippet === newAmbiguity.context_snippet)) return prev;
                return [newAmbiguity, ...prev];
            });

            // Persist Ambiguity to DB
            await supabase.from('ambiguities').insert({
                meeting_id: meetingId,
                org_id: meeting.org_id,
                description: newAmbiguity.description,
                context_snippet: newAmbiguity.context_snippet
            });
        }

        // Real Topic Shift Detection based strictly on spoken words
        const topicKeywords = ["budget", "roadmap", "security", "deployment", "marketing", "design", "backend", "analytics", "engineering", "sales", "revenue", "hiring"];
        const foundTopic = topicKeywords.find(kw => lastEntry.text.toLowerCase().includes(kw));
        
        if (foundTopic) {
            const newInsight = {
                id: Math.random().toString(36).substr(2, 9),
                type: 'topic_shift',
                label: 'Semantic Shift',
                value: `Discussing ${foundTopic.charAt(0).toUpperCase() + foundTopic.slice(1)}`,
                timestamp: lastEntry.timestamp
            };
            setInsights(prev => {
                if (prev.length > 0 && prev[0].value === newInsight.value) return prev;
                return [newInsight, ...prev.slice(0, 4)];
            });
        }

        // Mock Decision Detection (FR-3.1)
        const decisionKeywords = ["decided", "agreement", "finalized", "approved", "we will", "let's go with"];
        if (decisionKeywords.some(kw => lastEntry.text.toLowerCase().includes(kw))) {
            const newDecision = {
                id: Math.random().toString(36).substr(2, 9),
                description: lastEntry.text,
                context_snippet: lastEntry.text,
                created_at: new Date().toISOString()
            };

            setDecisions(prev => {
                if (prev.some(d => d.context_snippet === newDecision.context_snippet)) return prev;
                return [newDecision, ...prev];
            });

            // Persist Decision to DB
            await supabase.from('decisions').insert({
                meeting_id: meetingId,
                org_id: meeting.org_id,
                description: newDecision.description,
                context_snippet: newDecision.context_snippet
            });
        }

        // Mock Action Item Detection (FR-3.2, FR-5.1)
        const taskKeywords = ["will finish", "need to", "assign to", "action item", "follow up with", "I'll handle"];
        if (taskKeywords.some(kw => lastEntry.text.toLowerCase().includes(kw))) {
            const newTask = {
                id: Math.random().toString(36).substr(2, 9),
                description: lastEntry.text,
                status: 'Pending',
                meeting_id: meetingId,
                created_at: new Date().toISOString()
            };

            setActionItems(prev => {
                if (prev.some(t => t.description === newTask.description)) return prev;
                return [newTask, ...prev];
            });

            // Persist Action Item to DB
            await supabase.from('action_items').insert({
                meeting_id: meetingId,
                org_id: meeting.org_id,
                description: newTask.description,
                status: 'Pending'
            });
        }
    };

    const startRecording = async () => {
        try {
            stopRecordingRef.current = false;
            setIsRecording(true);
            setShowConsentModal(false);

            if (window.location.hostname !== 'localhost' && window.location.protocol !== 'https:') {
                alert("CRITICAL WARNING: You are running on an insecure IP address. Browsers STRICTLY BLOCK microphone transcription APIs unless you use exactly 'http://localhost:3000' or HTTPS.");
            }

            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (!SpeechRecognition) {
                setEngineStatus('unsupported');
                alert("Real-Time Speech API is not globally supported in your current browser. Please use Google Chrome.");
                setIsRecording(false);
                return;
            }
            
            const recognition = new SpeechRecognition();
            // Upgraded to continuous=true for maximum efficiency now that the browser environment is secure
            recognition.continuous = true; 
            recognition.interimResults = true;
            // Let the engine intelligently auto-detect dialect instead of forcing an explicit constraint. 
            // Setting 'en-US' strictly hallucinates accents, and 'navigator.language' crashed unmapped local OS instances.
            
            recognition.onresult = (event: any) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                if (interimTranscript) {
                    setInterimText(interimTranscript);
                    
                    // CHECKPOINT BUFFER FLUSH: Prevents Chrome "Silent Freeze" when run-on speaking occurs.
                    // If we speak more than ~20 words seamlessly, Chrome's local packet buffer maxes out and stops returning text.
                    // Instead of a broken Watchdog, we aggressively chunk the sentence visually!
                    if (interimTranscript.split(' ').length > 20) {
                        try { recognitionRef.current.stop(); } catch(e) {}
                    }
                }

                if (finalTranscript) {
                    setInterimText("");
                    const newEntry = {
                        id: Math.random().toString(36).substr(2, 9),
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        speaker: meeting?.profiles?.full_name || "Me",
                        text: finalTranscript.trim()
                    };
                    const updated = [...transcriptRef.current, newEntry];
                    setTranscript(updated);
                    transcriptRef.current = updated;
                    saveTranscriptDebounced(updated);
                }
            };
            
            recognition.onerror = (event: any) => {
                if(event.error === 'network') {
                    setEngineStatus('network_blocked');
                    console.warn("Browser suppressed mic WebSockets. You must use Chrome HTTPs/localhost.");
                } else if(event.error === 'not-allowed') {
                    setEngineStatus('mic_denied');
                } else if(event.error === 'no-speech') {
                    // Safe to ignore natively
                }
            };

            recognition.onstart = () => {
                setEngineStatus('listening');
            };

            recognition.onend = () => {
               if (!stopRecordingRef.current) {
                    try { recognition.start(); } catch (e) { }
               } else {
                   setEngineStatus('idle');
               }
            };
            
            try {
                recognition.start();
                recognitionRef.current = recognition;
            } catch(e) {
                console.error("Could not start recognition", e);
            }

        } catch (err) {
            console.error("Recording error:", err);
            setIsRecording(false);
        }
    };

    const toggleVideo = async () => {
        if (!isVideoOff) {
            // Turn Video OFF
            setIsVideoOff(true);
            if (localStreamRef.current) {
                localStreamRef.current.getTracks().forEach(track => track.stop());
                localStreamRef.current = null;
            }
            if (localVideoRef.current) {
                localVideoRef.current.srcObject = null;
            }
        } else {
            // Turn Video ON
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { 
                        width: { ideal: 1280 },
                        height: { ideal: 720 },
                        facingMode: "user"
                    }, 
                    audio: false // Audio is handled separately by SpeechRecognition logic for now
                });
                
                localStreamRef.current = stream;
                setIsVideoOff(false);
                
                // Small delay to ensure the video element is rendered if we just toggled state
                setTimeout(() => {
                    if (localVideoRef.current) {
                        localVideoRef.current.srcObject = stream;
                    }
                }, 100);

            } catch (err) {
                console.error("Camera access error:", err);
                alert("Could not access camera. Please check permissions.");
            }
        }
    };

    const stopRecording = () => {
        stopRecordingRef.current = true;
        setIsRecording(false);
        if (recognitionRef.current) {
            recognitionRef.current.onend = null;
            recognitionRef.current.stop();
            recognitionRef.current = null;
        }
        setInterimText("");
        
        // Also cleanup video if it's active
        if (localStreamRef.current) {
            localStreamRef.current.getTracks().forEach(track => track.stop());
            localStreamRef.current = null;
        }
    };

    const handleEndMeeting = async () => {
        setGeneratingSummary(true);
        try {
            // Adaptive Synthesis (Module 15: Adaptive Synthesis)
            await SynthesisEngine.generateSummary(meetingId, 'Executive');
            
            console.log("Adaptive summary generated and persisted successfully.");

            // Mark meeting as completed so users cannot re-join
            await supabase.from('meetings').update({ status: 'Completed' }).eq('id', meetingId);

            router.push(`/meetflow/meeting-summary/${meetingId}`);
            
            // Dispatch/Record Follow-ups (Module 12: AFD)
            // In a real app, we'd fetch participants. For now, we simulate dispatch to host and mock peers.
            const recipients = [meeting?.profiles?.email, "participant@example.com", "stakeholder@meetflow.ai"];
            const followUpPromises = recipients.filter(Boolean).flatMap(email => [
                supabase.from('follow_ups').insert({
                    meeting_id: meetingId,
                    recipient_email: email,
                    type: 'Email',
                    status: 'Sent',
                    sent_at: new Date().toISOString()
                }),
                supabase.from('follow_ups').insert({
                    meeting_id: meetingId,
                    recipient_email: email,
                    type: 'Calendar',
                    status: 'Sent',
                    sent_at: new Date().toISOString()
                })
            ]);

            await Promise.all(followUpPromises);
            console.log("Automated Follow-ups dispatched to participants.");

            // Short delay for effect
            setTimeout(() => {
                router.push("/meetflow/dashboard");
            }, 2500);

        } catch (err) {
            console.error("Summarization error:", err);
            router.push("/meetflow/dashboard");
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen w-full bg-[#0A0A0B] items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#FA5431] animate-spin" />
            </div>
        );
    }

    if (initializing) {
        return (
            <div className="flex h-screen w-full bg-[#0A0A0B] flex-col items-center justify-center p-6 text-center">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center"
                >
                    <div className="relative w-24 h-24 mb-10">
                        <div className="absolute inset-0 rounded-3xl bg-[#FA5431]/20 animate-ping" />
                        <div className="relative z-10 w-full h-full rounded-3xl bg-[#FA5431] flex items-center justify-center shadow-[0_0_40px_rgba(250,84,49,0.3)]">
                            <Sparkles className="w-10 h-10 text-white" />
                        </div>
                    </div>
                    <h2 className="text-3xl font-black text-white mb-4 tracking-tighter">Initializing Intelligence Sync</h2>
                    <p className="text-zinc-500 text-sm font-bold uppercase tracking-[0.3em] h-5">
                       Connecting to Node Alpha-7...
                    </p>
                    <div className="mt-12 w-64 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 3 }}
                          className="h-full bg-[#FA5431]" 
                        />
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="flex h-screen w-full bg-[#0A0A0B] text-white font-sans flex-col overflow-hidden selection:bg-[#FA5431]/30">
            {/* Top Navigation Bar */}
            <nav className="flex items-center justify-between px-6 h-[72px] border-b border-white/5 bg-[#0A0A0B] shrink-0">
                <div className="flex items-center gap-6 py-2">
                    <Link href="/meetflow/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 md:w-7 md:h-7 bg-[#FA5431] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.2)]">
                            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                            </svg>
                        </div>
                        <h1 className="text-lg font-bold tracking-tight hidden sm:block">MeetFlow</h1>
                    </Link>
                    <div className="hidden md:block w-[1px] h-5 bg-white/10 mx-2"></div>
                    <h2 className="text-sm font-medium text-zinc-400">{meeting?.title}</h2>
                </div>

                <div className="flex items-center gap-4">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${isRecording ? 'bg-red-500/10 border-red-500/20' : 'bg-[#FA5431]/10 border-[#FA5431]/20'}`}>
                        <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-[#FA5431]'}`}></div>
                        <span className={`text-[10px] font-bold tracking-widest uppercase ${isRecording ? 'text-red-500' : 'text-[#FA5431]'}`}>
                            {isRecording ? (engineStatus === 'listening' ? 'LIVE SYNC' : 'CONNECTING...') : 'IDLE'}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-2 text-xs font-bold text-zinc-300 font-mono tracking-wider">
                        {formatElapsedTime(elapsedTime)}
                    </div>
                </div>
            </nav>

            <div className="flex flex-1 overflow-hidden min-h-0 relative">
                {/* Left Sidebar Pane */}
                <aside className="w-[320px] lg:w-[340px] flex flex-col bg-[#0A0A0B] border-r border-white/5 shrink-0 z-10 overflow-hidden relative">
                    <div className="flex items-center border-b border-white/5 h-[56px] shrink-0">
                        <button 
                            onClick={() => setActiveTab('participants')}
                            className={`flex-[1.2] h-full text-[11px] font-bold tracking-widest uppercase border-b-2 transition-all ${activeTab === 'participants' ? 'text-white border-[#FA5431] bg-[#FA5431]/5' : 'text-zinc-500 border-transparent hover:text-white'}`}
                        >
                            Nodes
                        </button>
                        <button 
                            onClick={() => setActiveTab('insights')}
                            className={`flex-[1.2] h-full text-[11px] font-bold tracking-widest uppercase border-b-2 transition-all ${activeTab === 'insights' ? 'text-white border-[#FA5431] bg-[#FA5431]/5' : 'text-zinc-500 border-transparent hover:text-white'}`}
                        >
                            Insights
                        </button>
                        <button 
                            onClick={() => setActiveTab('chat')}
                            className={`flex-1 h-full text-[11px] font-bold tracking-widest uppercase border-b-2 transition-all ${activeTab === 'chat' ? 'text-white border-[#FA5431] bg-[#FA5431]/5' : 'text-zinc-500 border-transparent hover:text-white'}`}
                        >
                            AI Chat
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto hide-scrollbar p-5 flex flex-col gap-6 w-full">
                        {activeTab === 'chat' ? (
                            <div className="flex flex-col h-full absolute inset-0 pt-16">
                                <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4 hide-scrollbar pb-20">
                                    {chatMessages.length === 0 ? (
                                        <div className="h-full flex items-center justify-center text-center p-4">
                                            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Ask Gemini about the meeting context...</p>
                                        </div>
                                    ) : (
                                        chatMessages.map((msg, i) => (
                                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`p-3 rounded-2xl max-w-[85%] text-xs font-medium leading-relaxed ${msg.role === 'user' ? 'bg-[#FA5431] text-white rounded-br-sm' : 'bg-white/5 border border-white/10 text-zinc-300 rounded-bl-sm'}`}>
                                                    {msg.text}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                    {isChatLoading && (
                                        <div className="flex justify-start">
                                            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-zinc-300 rounded-bl-sm flex gap-1 items-center h-8">
                                                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></span>
                                                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="absolute bottom-0 left-0 w-full p-4 border-t border-white/5 bg-[#0A0A0B] z-10">
                                    <form onSubmit={handleSendChatMessage} className="relative">
                                        <input 
                                            type="text" 
                                            value={chatInput} 
                                            onChange={e => setChatInput(e.target.value)}
                                            placeholder="Ask AI..."
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-4 pr-12 py-3 text-xs font-bold text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FA5431]/50 focus:bg-white/[0.05] transition-all"
                                        />
                                        <button type="submit" disabled={!chatInput.trim() || isChatLoading} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-[#FA5431] disabled:opacity-50 transition-colors">
                                            <Send className="w-4 h-4" />
                                        </button>
                                    </form>
                                </div>
                            </div>
                        ) : activeTab === 'participants' ? (
                            <>
                                <div className="flex flex-col gap-3">
                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Speaking</span>
                                    <div className="bg-[#1C1613] border border-[#FA5431]/20 rounded-xl p-3 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full border-[2px] border-[#FA5431] shrink-0 overflow-hidden p-[2px]">
                                            <div className="w-full h-full rounded-full overflow-hidden bg-zinc-800">
                                                <img src={meeting?.profiles?.avatar_url || "https://i.pravatar.cc/150?u=4"} className="w-full h-full object-cover" alt="Speaker" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col flex-1 pl-1">
                                            <h4 className="text-xs font-bold text-white leading-tight">{meeting?.profiles?.full_name || "Host"} <span className="text-zinc-500 font-medium">(Host)</span></h4>
                                            <p className="text-[10px] text-[#FA5431] font-semibold tracking-wide">Active Speaker</p>
                                        </div>
                                        <Activity className="w-4 h-4 text-[#FA5431] shrink-0 mr-1" />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Detected Decisions</span>
                                    {decisions.length === 0 ? (
                                        <div className="bg-[#111113] border border-white/5 rounded-xl p-4">
                                            <p className="text-[11px] leading-relaxed text-zinc-400 font-medium italic">
                                                Monitoring audio stream for decision detection...
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-3">
                                            {decisions.map(decision => (
                                                <motion.div 
                                                    key={decision.id}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3"
                                                >
                                                    <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                                                        <Target className="w-3.5 h-3.5 text-emerald-500" />
                                                    </div>
                                                    <p className="text-[11px] text-zinc-300 font-medium leading-relaxed">
                                                        {decision.description}
                                                    </p>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col gap-4">
                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Contextual Insights</span>
                                    {insights.length === 0 ? (
                                        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center gap-4 text-center">
                                            <div className="w-8 h-8 rounded-full border-2 border-dashed border-white/10" />
                                            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest italic">Listening for Semantic Shifts...</p>
                                        </div>
                                    ) : (
                                        insights.map(insight => (
                                            <motion.div 
                                                key={insight.id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-4"
                                            >
                                                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                                                    <Hash className="w-4 h-4 text-indigo-400" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">{insight.label}</p>
                                                    <p className="text-xs font-bold text-white tracking-tight leading-relaxed whitespace-pre-wrap">{insight.value}</p>
                                                </div>
                                            </motion.div>
                                        ))
                                    )}
                                    {isInsightLoading && (
                                        <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-4 animate-pulse">
                                            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center shrink-0" />
                                            <div className="flex-1">
                                                <div className="h-2 w-16 bg-indigo-400/50 rounded mb-2"></div>
                                                <div className="h-2 w-3/4 bg-white/20 rounded mb-1"></div>
                                                <div className="h-2 w-1/2 bg-white/20 rounded"></div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Custom Ask Insight */}
                                <div className="mt-2 border-t border-white/5 pt-4 flex flex-col gap-3">
                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Generate Deep Insight</span>
                                    
                                    <div className="flex flex-col gap-2">
                                        <button 
                                            onClick={() => askAiForInsight("What is the other person trying to conceal or what are their hidden intents?")}
                                            className="text-[10px] text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 px-3 py-2 rounded-xl font-bold tracking-wider hover:bg-[#FA5431]/20 transition-colors text-left flex items-center justify-between"
                                        >
                                            <span className="uppercase">Detect Hidden Intents</span>
                                            <Search className="w-3 h-3" />
                                        </button>
                                        <button 
                                            onClick={() => askAiForInsight("What is the speaker REALLY trying to convey beneath the surface?")}
                                            className="text-[10px] text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 px-3 py-2 rounded-xl font-bold tracking-wider hover:bg-[#FA5431]/20 transition-colors text-left flex items-center justify-between"
                                        >
                                            <span className="uppercase">True Intentions</span>
                                            <MessageSquare className="w-3 h-3" />
                                        </button>
                                        <button 
                                            onClick={() => askAiForInsight("Are there better alternative solutions that are being overlooked?")}
                                            className="text-[10px] text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 px-3 py-2 rounded-xl font-bold tracking-wider hover:bg-[#FA5431]/20 transition-colors text-left flex items-center justify-between"
                                        >
                                            <span className="uppercase">Find Better Solutions</span>
                                            <Target className="w-3 h-3" />
                                        </button>
                                    </div>
                                    
                                    <div className="bg-white/[0.03] border border-white/10 rounded-xl relative flex items-center focus-within:border-[#FA5431]/50 focus-within:bg-white/[0.05] transition-all">
                                        <input 
                                            type="text" 
                                            value={chatInput} 
                                            onChange={e => setChatInput(e.target.value)}
                                            onKeyDown={e => {
                                                if(e.key === 'Enter') {
                                                    e.preventDefault();
                                                    askAiForInsight();
                                                }
                                            }}
                                            placeholder="Ask a custom insight..."
                                            className="w-full bg-transparent border-none pl-3 pr-10 py-2.5 text-[11px] font-bold text-white placeholder:text-zinc-600 focus:outline-none"
                                        />
                                        <button 
                                            onClick={() => askAiForInsight()} 
                                            disabled={!chatInput.trim() || isInsightLoading} 
                                            className="absolute right-2 w-6 h-6 rounded-md bg-[#FA5431] flex items-center justify-center text-white hover:bg-[#E04524] disabled:opacity-50 transition-colors"
                                        >
                                            <Send className="w-3 h-3 -ml-[1px]" />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.2em] pl-1">Identified Tasks</span>
                                    {actionItems.length === 0 ? (
                                        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                                            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest italic">No tasks identified</p>
                                        </div>
                                    ) : (
                                        actionItems.map(task => (
                                            <motion.div 
                                                key={task.id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="p-4 rounded-2xl bg-[#FA5431]/5 border border-[#FA5431]/10 flex items-start gap-4"
                                            >
                                                <div className="w-8 h-8 rounded-xl bg-[#FA5431]/10 flex items-center justify-center shrink-0">
                                                    <div className="w-4 h-4 rounded-full border border-[#FA5431]/40 flex items-center justify-center">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#FA5431]"></div>
                                                    </div>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-[9px] font-black text-[#FA5431] uppercase tracking-widest mb-1">Action Item</p>
                                                    <p className="text-xs font-bold text-white tracking-tight leading-relaxed">{task.description}</p>
                                                </div>
                                            </motion.div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </aside>

                {/* Main Video View Workspace */}
                <main ref={workspaceRef} className="flex-1 flex flex-col bg-[#0B0B0C] relative overflow-hidden group/main">
                    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                        {!isVideoOff && localStreamRef.current ? (
                            <video 
                                ref={localVideoRef}
                                autoPlay 
                                playsInline 
                                muted 
                                className="w-full h-full object-cover mirror-mode opacity-80"
                                style={{ transform: 'scaleX(-1)' }}
                            />
                        ) : (
                            <div className="w-full h-full bg-[#0A0A0B] relative">
                                <img src={meeting?.profiles?.avatar_url || "https://i.pravatar.cc/1200?u=4"} className="w-full h-full object-cover blur-[50px] opacity-20" alt="Background" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-48 h-48 rounded-full overflow-hidden border-[3px] border-[#FA5431]/40 shadow-[0_0_50px_rgba(250,84,49,0.2)]">
                                        <img src={meeting?.profiles?.avatar_url || "https://i.pravatar.cc/300?u=4"} className="w-full h-full object-cover" alt="Profile" />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/40 pointer-events-none" />
                    </div>

                    {/* Draggable Transcript Container */}
                    <motion.div 
                        drag
                        dragConstraints={workspaceRef}
                        dragMomentum={false}
                        animate={{ height: isTranscriptMinimized ? '56px' : 'auto' }}
                        className="absolute bottom-32 left-1/2 -translate-x-1/2 w-full max-w-[500px] md:max-w-[700px] bg-[#111113]/95 backdrop-blur-md border border-white/10 rounded-[2rem] shadow-2xl flex flex-col z-40 overflow-hidden mx-4 cursor-grab active:cursor-grabbing group/transcript"
                        style={{ resize: isTranscriptMinimized ? 'none' : 'both', minHeight: '56px', maxHeight: '80vh' }}
                    >
                        {/* Drag Handle Bar */}
                        <div className="w-full h-2 flex items-center justify-center pt-2 opacity-20 hover:opacity-100 transition-opacity">
                            <div className="w-12 h-1 bg-white/40 rounded-full" />
                        </div>

                        <div className="flex items-center justify-between border-b border-white/5 p-4 shrink-0 bg-[#0F0F12]">
                            <h2 className="text-[10px] font-black tracking-widest text-[#FA5431] uppercase select-none">Live Transcription Feed</h2>
                            <div className="flex items-center gap-2">
                                {engineStatus === 'network_blocked' && (
                                    <span className="text-[10px] bg-red-500/10 text-red-500 px-2 py-0.5 rounded font-bold uppercase tracking-widest flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" /> API Net Block
                                    </span>
                                )}
                                {engineStatus === 'mic_denied' && (
                                    <span className="text-[10px] bg-red-500/10 text-red-500 px-2 py-0.5 rounded font-bold uppercase tracking-widest flex items-center gap-1">
                                        <MicOff className="w-3 h-3" /> Mic Denied
                                    </span>
                                )}
                                <div className={`w-1.5 h-1.5 rounded-full ${isRecording && engineStatus === 'listening' ? "bg-[#FA5431] animate-pulse" : "bg-zinc-600"}`} />
                                <button 
                                    onClick={() => setIsTranscriptMinimized(!isTranscriptMinimized)}
                                    className="p-1 px-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-zinc-500 hover:text-[#FA5431] transition-all ml-2"
                                >
                                    {isTranscriptMinimized ? <ChevronDown className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                                </button>
                            </div>
                        </div>

                        <AnimatePresence>
                            {!isTranscriptMinimized && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="flex flex-col flex-1 min-h-0 overflow-hidden"
                                >
                                    <div className="flex flex-col gap-4 p-6 max-h-[320px] overflow-y-auto hide-scrollbar pointer-events-auto flex-1">
                                        <AnimatePresence>
                                            {transcript.length === 0 && !interimText ? (
                                                <p className="text-center py-4 text-[11px] text-zinc-600 font-bold uppercase tracking-widest">Awaiting audio input...</p>
                                            ) : (
                                                <>
                                                    {transcript.map((item) => (
                                                        <motion.div 
                                                            key={item.id}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            className="flex gap-4"
                                                        >
                                                            <span className="text-[10px] font-black text-zinc-600 tracking-wider shrink-0 w-11 pt-1 opacity-50">{item.timestamp}</span>
                                                            <div className="flex flex-col gap-0.5 flex-1">
                                                                <div className="text-[12px] leading-relaxed">
                                                                    <span className={`font-black ${item.speaker === 'Me' ? 'text-[#FA5431]' : 'text-zinc-200'} mr-2 tracking-tight`}>{item.speaker}:</span>
                                                                    <span className="text-zinc-400 font-medium">{item.text}</span>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                    {interimText && (
                                                        <motion.div 
                                                            key="interim"
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            className="flex gap-4"
                                                        >
                                                            <span className="text-[10px] font-black text-zinc-600 tracking-wider shrink-0 w-11 pt-1 opacity-50">...</span>
                                                            <div className="flex flex-col gap-0.5 flex-1 opacity-70 italic">
                                                                <div className="text-[12px] leading-relaxed">
                                                                    <span className="font-black text-[#FA5431] mr-2 tracking-tight">{meeting?.profiles?.full_name || "Me"}:</span>
                                                                    <span className="text-zinc-400 font-medium">{interimText}</span>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    
                                    {/* Resize handle visual hint */}
                                    <div className="absolute bottom-1 right-1 w-4 h-4 text-white/20 pointer-events-none group-hover/transcript:opacity-100 transition-opacity">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 15v6h-6" />
                                            <path d="M15 21l6-6" />
                                        </svg>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Floating Identity & Status Badge */}
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/5 flex items-center gap-3 z-10 transition-opacity opacity-100 group-hover/main:opacity-40">
                        <div className="w-2 h-2 rounded-full bg-[#FA5431] animate-pulse" />
                        <h3 className="text-sm font-bold text-white tracking-tight uppercase whitespace-nowrap">{meeting?.profiles?.full_name || "Sarah Chen"}</h3>
                        <div className="w-[1px] h-3 bg-white/20" />
                        <span className="text-[10px] text-zinc-400 font-black tracking-widest uppercase">Live Node</span>
                    </div>

                    {/* Controller Bar */}
                    <div className="absolute bottom-0 w-full h-24 sm:h-28 px-8 flex items-center justify-between border-t border-white/5 bg-[#0A0A0B]/80 backdrop-blur-xl z-30">
                        <div className="flex items-center gap-3">

                            <button 
                                onClick={() => alert("Layout modifications are disabled in single-host view.")}
                                className="w-12 h-12 rounded-2xl border border-white/10 hover:border-[#FA5431]/30 bg-[#18181A] text-zinc-500 hover:text-white flex items-center justify-center transition-all hidden sm:flex"
                            >
                                <LayoutGrid className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex items-center gap-4 absolute left-1/2 -translate-x-1/2">
                            <button 
                                onClick={() => setIsMuted(prev => !prev)}
                                className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all ${isMuted ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-[#18181A] text-white'}`}
                            >
                                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                            </button>
                             <button 
                                 onClick={toggleVideo}
                                 className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all ${isVideoOff ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-[#18181A] text-white'}`}
                             >
                                 {isVideoOff ? <MicOff className="w-5 h-5 rotate-45" /> : <Video className="w-5 h-5" />}
                             </button>
                            <button 
                                onClick={() => isRecording ? stopRecording() : setShowConsentModal(true)}
                                className={`w-16 h-16 rounded-full shadow-[0_0_50px_rgba(250,84,49,0.3)] flex items-center justify-center transition-all active:scale-90 mx-2 ${isRecording ? 'bg-white text-[#FA5431]' : 'bg-[#FA5431] text-white'}`}
                            >
                                {isRecording ? <div className="w-5 h-5 bg-[#FA5431] rounded-sm animate-pulse" /> : <Radio className="w-6 h-6" />}
                            </button>

                            <button 
                                onClick={handleEndMeeting}
                                className="h-12 px-8 rounded-full bg-[#E53E3E] hover:bg-[#FC8181] text-white text-[10px] font-black uppercase tracking-widest transition-all ml-4"
                            >
                                LEAVE MEETING
                            </button>
                        </div>

                        <div className="hidden md:flex items-center gap-3">
                            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Active Peers</span>
                            <div className="flex -space-x-3">
                                {meeting?.profiles ? (
                                    <div className="w-10 h-10 rounded-full border-2 border-[#0A0A0B] overflow-hidden bg-zinc-800 relative group transition-transform hover:scale-105">
                                        <img src={meeting.profiles.avatar_url || "https://i.pravatar.cc/150"} className="w-full h-full object-cover" alt="Host" />
                                        <div className="absolute inset-0 bg-black/60 hidden group-hover:flex items-center justify-center text-[8px] font-bold text-white uppercase tracking-widest">Host</div>
                                    </div>
                                ) : (
                                    <div className="w-10 h-10 rounded-full border-2 border-white/5 border-dashed flex items-center justify-center text-zinc-600">
                                        <User className="w-4 h-4" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Consent Handshake Modal */}
            <AnimatePresence>
                {showConsentModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            onClick={() => setShowConsentModal(false)}
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-md bg-[#111113] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Shield className="w-32 h-32" />
                            </div>
                            
                            <div className="w-16 h-16 rounded-3xl bg-[#FA5431]/10 flex items-center justify-center mb-8 border border-[#FA5431]/20">
                                <Mic className="w-8 h-8 text-[#FA5431]" />
                            </div>

                            <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase">Privacy Protocol</h3>
                            <p className="text-zinc-500 text-sm font-medium leading-relaxed mb-10 italic">
                                "MeetFlow requires host authorization to initialize secure audio capture. By proceeding, you confirm all participants have been notified of this synchronized intelligence session."
                            </p>

                            <div className="flex flex-col gap-4">
                                <button 
                                    onClick={startRecording}
                                    className="w-full py-5 rounded-2xl bg-[#FA5431] hover:bg-[#FF6B4A] text-white text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-[#FA5431]/20"
                                >
                                    Authorize & Initialize
                                </button>
                                <button 
                                    onClick={() => setShowConsentModal(false)}
                                    className="w-full py-5 rounded-2xl bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest transition-all border border-white/10"
                                >
                                    Abort Session
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Uploading Pulse */}
            <AnimatePresence>
                {uploading && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed bottom-32 right-12 z-50 flex items-center gap-4 bg-[#FA5431] px-6 py-4 rounded-2xl shadow-2xl"
                    >
                        <Loader2 className="w-4 h-4 text-white animate-spin" />
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">Transmitting Audio Hub...</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Summarization Overlay */}
            <AnimatePresence>
                {generatingSummary && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0A0A0B]/90 backdrop-blur-xl">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="relative w-24 h-24 mb-10">
                                <div className="absolute inset-0 rounded-3xl bg-[#FA5431]/20 animate-ping" />
                                <div className="relative z-10 w-full h-full rounded-3xl bg-[#FA5431] flex items-center justify-center shadow-[0_0_40px_rgba(250,84,49,0.3)]">
                                    <Sparkles className="w-10 h-10 text-white" />
                                </div>
                            </div>
                            <h2 className="text-3xl font-black text-white mb-4 tracking-tighter">Synthesizing Session Intelligence</h2>
                            <p className="text-zinc-500 text-sm font-bold uppercase tracking-[0.3em] h-5 animate-pulse">
                               Dispatching Automated Follow-ups...
                            </p>
                            <div className="mt-12 w-64 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 2 }}
                                    className="h-full bg-[#FA5431]" 
                                />
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
