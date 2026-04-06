"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    Settings,
    LayoutGrid,
    MessageSquare,
    Smile,
    Send,
    Mic,
    MicOff,
    Video,
    MonitorUp,
    Paperclip,
    Check,
    X,
    ChevronRight,
    ChevronDown,
    Circle,
    User,
} from "lucide-react";

export default function MeetingInterfacePage() {
    const [activeTab, setActiveTab] = useState<'PARTICIPANTS' | 'AI_INSIGHTS'>('AI_INSIGHTS');
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isMeetingEnded, setIsMeetingEnded] = useState(false);

    // AI Insights State
    const [aiInsightInput, setAiInsightInput] = useState("");
    const [isInsightLoading, setIsInsightLoading] = useState(false);
    const [insights, setInsights] = useState<{ id: string, type: string, time: string, text: string }[]>([
        { id: "1", type: "DECISION", time: "Just now", text: "Approved budget for Q4 marketing campaign." },
        { id: "2", type: "ACTION ITEM", time: "2m ago", text: "Sarah to update documentation with new timeline." },
        { id: "3", type: "ACTION ITEM", time: "5m ago", text: "Jordan to schedule sync with the engineering team." },
    ]);
    const [transcript, setTranscript] = useState(`Jordan Smith (14:32): I think we need to focus on the conversion rates in the checkout tunnel before we scale the ads.
Sarah Chen (14:33): Agreed. Let's schedule a deep dive session for tomorrow at 10 AM to review the analytics.`);

    const askAiForInsight = async () => {
        if (!aiInsightInput.trim() || isInsightLoading) return;

        const prompt = aiInsightInput;
        setAiInsightInput("");
        setIsInsightLoading(true);

        try {
            const res = await fetch("/api/ai/insights", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ transcript, prompt })
            });
            const data = await res.json();
            
            if (data.text) {
                setInsights(prev => [{
                    id: Date.now().toString(),
                    type: "AI INSIGHT",
                    time: "Just now",
                    text: data.text
                }, ...prev]);
            }
        } catch (error) {
            console.error("Failed to get AI insight", error);
        } finally {
            setIsInsightLoading(false);
        }
    };

    // Settings States
    const [settingsTab, setSettingsTab] = useState<'Audio' | 'Video' | 'AI & Recording' | 'Accessibility'>('Accessibility');
    const [aiNoiseCancellation, setAiNoiseCancellation] = useState(true);
    const [backgroundBlur, setBackgroundBlur] = useState<'none' | 'slight' | 'heavy'>('none');

    // AI & Recording Settings States
    const [recordingLocation, setRecordingLocation] = useState<'cloud' | 'local'>('cloud');
    const [aiAnalysisLevel, setAiAnalysisLevel] = useState(50);
    const [liveTranscription, setLiveTranscription] = useState(true);
    const [autoAssignActionItems, setAutoAssignActionItems] = useState(false);
    const [focusKeywords, setFocusKeywords] = useState(["#Strategy", "#Budget", "#Q3_Goals", "#Marketing"]);
    const [isAddingKeyword, setIsAddingKeyword] = useState(false);
    const [newKeyword, setNewKeyword] = useState("");

    // Accessibility States
    const [captionFontSize, setCaptionFontSize] = useState<'Small' | 'Medium' | 'Large' | 'Extra Large'>('Medium');
    const [isColorSchemeOpen, setIsColorSchemeOpen] = useState(false);
    const [colorScheme, setColorScheme] = useState("White on Black (Default)");
    const [visualAlerts, setVisualAlerts] = useState(false);
    const [screenReader, setScreenReader] = useState(false);

    // Dropdown States
    const [isMicOpen, setIsMicOpen] = useState(false);
    const [selectedMic, setSelectedMic] = useState("Default - MacBook Pro Microphone (Built-in)");
    const [isSpeakerOpen, setIsSpeakerOpen] = useState(false);
    const [selectedSpeaker, setSelectedSpeaker] = useState("Default - MacBook Pro Speakers (Built-in)");
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [selectedCamera, setSelectedCamera] = useState("FaceTime HD Camera (Built-in)");

    return (
        <div className="flex flex-col min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500/30 overflow-hidden">
            {/* Top Header */}
            <header className="flex items-center justify-between px-6 h-16 sm:h-20 border-b border-white/5 bg-[#0A0A0B] shrink-0">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 bg-[#FA5431] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.3)]">
                            <svg
                                className="w-5 h-5 text-white"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.2L19.5 8L12 11.8L4.5 8L12 4.2ZM2.9 16.3V9.2L11.5 13.5V20.6L2.9 16.3ZM12.5 20.6V13.5L21.1 9.2V16.3L12.5 20.6Z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight">MeetFlow</h1>
                    </div>
                    <div className="w-[1px] h-4 bg-white/10 mx-2" />
                    <span className="text-sm font-medium text-zinc-400">
                        Q3 Strategy Alignment Sync
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
                            <span className="text-[11px] font-bold text-[#EF4444] tracking-widest uppercase">
                                RECORDING
                            </span>
                        </div>
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-sm font-bold text-white tracking-wider">
                            00:45:32
                        </span>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex overflow-hidden">
                {/* Left Sidebar - Participants */}
                <aside className="w-[300px] bg-[#0A0A0B] border-r border-white/5 flex flex-col shrink-0">
                    {/* Tabs */}
                    <div className="flex w-full h-14 border-b border-white/5">
                        <button
                            onClick={() => setActiveTab('PARTICIPANTS')}
                            className={`flex-1 border-b-2 text-[11px] font-bold uppercase tracking-widest flex items-center justify-center transition-colors ${activeTab === 'PARTICIPANTS'
                                ? 'border-[#FA5431] text-white'
                                : 'border-transparent text-zinc-600 hover:text-zinc-400'
                                }`}
                        >
                            PARTICIPANTS
                        </button>
                        <button
                            onClick={() => setActiveTab('AI_INSIGHTS')}
                            className={`flex-1 border-b-2 text-[11px] font-bold uppercase tracking-widest flex items-center justify-center transition-colors ${activeTab === 'AI_INSIGHTS'
                                ? 'border-[#FA5431] text-white'
                                : 'border-transparent text-zinc-600 hover:text-zinc-400'
                                }`}
                        >
                            AI INSIGHTS
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 flex flex-col hide-scrollbar">
                        {activeTab === 'PARTICIPANTS' ? (
                            <>
                                {/* SPEAKING Section */}
                                <div className="mb-8">
                                    <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4">
                                        SPEAKING
                                    </h3>
                                    <div className="flex items-center justify-between group cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <div className="relative">
                                                <img
                                                    src="https://i.pravatar.cc/150?img=5"
                                                    alt="Sarah Chen"
                                                    className="w-10 h-10 rounded-full border-2 border-[#FA5431] object-cover"
                                                />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm text-white font-semibold">
                                                    Sarah Chen (You)
                                                </span>
                                                <span className="text-[11px] text-[#FA5431] font-medium">
                                                    Active Speaker
                                                </span>
                                            </div>
                                        </div>
                                        <div className="w-8 h-8 rounded-full flex items-center justify-center">
                                            <Mic className="w-4 h-4 text-[#FA5431]" />
                                        </div>
                                    </div>
                                </div>

                                {/* WAITING Section */}
                                <div className="mb-8">
                                    <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4">
                                        WAITING (4)
                                    </h3>
                                    <div className="flex flex-col gap-4">
                                        {/* User 1 */}
                                        <div className="flex items-center justify-between group cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src="https://i.pravatar.cc/150?img=11"
                                                    alt="Alex Rivera"
                                                    className="w-8 h-8 rounded-full opacity-80 object-cover"
                                                />
                                                <span className="text-sm text-zinc-300 font-medium group-hover:text-white transition-colors">
                                                    Alex Rivera
                                                </span>
                                            </div>
                                            <MicOff className="w-4 h-4 text-zinc-600" />
                                        </div>
                                        {/* User 2 */}
                                        <div className="flex items-center justify-between group cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src="https://i.pravatar.cc/150?img=12"
                                                    alt="Jordan Smith"
                                                    className="w-8 h-8 rounded-full opacity-80 object-cover"
                                                />
                                                <span className="text-sm text-zinc-300 font-medium group-hover:text-white transition-colors">
                                                    Jordan Smith
                                                </span>
                                            </div>
                                            <MicOff className="w-4 h-4 text-zinc-600" />
                                        </div>
                                    </div>
                                </div>

                                {/* DETECTED DECISIONS Section */}
                                <div>
                                    <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4">
                                        DETECTED DECISIONS
                                    </h3>
                                    <div className="bg-[#1C1513] border border-[#FA5431]/20 rounded-xl p-4 flex flex-col gap-3">
                                        <p className="text-[13px] text-zinc-300 font-medium leading-relaxed">
                                            "Finalize the Q1 marketing budget by EOD Friday."
                                        </p>
                                        <div className="self-start">
                                            <span className="text-[9px] font-bold text-[#FA5431] uppercase tracking-[0.2em] bg-[#FA5431]/10 px-2 py-1 rounded">
                                                DECISION
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* New AI Insights content */}
                                <div className="flex gap-4 mb-8">
                                    <div className="flex-1 border border-[#FA5431]/50 bg-black rounded-xl p-4 flex flex-col justify-center shadow-[0_0_10px_rgba(250,84,49,0.1)]">
                                        <span className="text-2xl font-bold text-white mb-2 leading-none">12</span>
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">DECISIONS</span>
                                    </div>
                                    <div className="flex-1 border border-white/10 bg-black rounded-xl p-4 flex flex-col justify-center">
                                        <span className="text-2xl font-bold text-white mb-2 leading-none">08</span>
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">ACTION ITEMS</span>
                                    </div>
                                </div>

                                {/* Latest Extractions */}
                                <div className="mb-4 flex-1 overflow-y-auto hide-scrollbar">
                                    <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4">
                                        LATEST EXTRACTIONS & INSIGHTS
                                    </h3>
                                    <div className="flex flex-col gap-6">
                                        {insights.map((insight) => (
                                            <div key={insight.id} className="flex flex-col gap-2">
                                                <div className="flex items-center justify-between">
                                                    <span className={`text-[8px] font-bold text-white uppercase tracking-[0.2em] px-2 py-1 rounded ${insight.type === 'AI INSIGHT' ? 'bg-[#3B82F6]' : 'bg-[#FA5431]/90'}`}>
                                                        {insight.type}
                                                    </span>
                                                    <span className="text-[11px] text-zinc-500 font-medium">{insight.time}</span>
                                                </div>
                                                <p className="text-[13px] text-zinc-300 font-medium">
                                                    {insight.text}
                                                </p>
                                            </div>
                                        ))}
                                        {isInsightLoading && (
                                            <div className="flex flex-col gap-2 animate-pulse">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[8px] font-bold text-white uppercase tracking-[0.2em] bg-[#3B82F6]/50 px-2 py-1 rounded">
                                                        ANALYZING
                                                    </span>
                                                </div>
                                                <div className="h-3 bg-white/10 rounded w-full"></div>
                                                <div className="h-3 bg-white/10 rounded w-4/5"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* AI Prompt Input & Presets */}
                                <div className="mt-auto border-t border-white/5 pt-4">
                                    <div className="flex flex-col gap-3">
                                        <div className="flex flex-wrap gap-2">
                                            <button 
                                                onClick={() => { setAiInsightInput("What is the other person trying to conceal or what are their hidden intents?"); askAiForInsight(); }}
                                                className="text-[10px] text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider hover:bg-[#FA5431]/20 transition-colors text-left"
                                            >
                                                Detect Hidden Intent
                                            </button>
                                            <button 
                                                onClick={() => { setAiInsightInput("What is the speaker REALLY trying to convey beneath the surface?"); askAiForInsight(); }}
                                                className="text-[10px] text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider hover:bg-[#FA5431]/20 transition-colors text-left"
                                            >
                                                True Intentions
                                            </button>
                                            <button 
                                                onClick={() => { setAiInsightInput("Are there better alternative solutions that are being overlooked?"); askAiForInsight(); }}
                                                className="text-[10px] text-[#FA5431] bg-[#FA5431]/10 border border-[#FA5431]/20 px-3 py-1.5 rounded-full font-bold uppercase tracking-wider hover:bg-[#FA5431]/20 transition-colors text-left"
                                            >
                                                Better Solutions
                                            </button>
                                        </div>
                                        <div className="bg-[#141414] border border-white/5 rounded-xl flex items-center p-2 focus-within:border-[#FA5431]/50 transition-colors mt-1">
                                            <input
                                                type="text"
                                                value={aiInsightInput}
                                                onChange={(e) => setAiInsightInput(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') askAiForInsight();
                                                }}
                                                placeholder="Or ask anything..."
                                                className="flex-1 bg-transparent border-none outline-none text-[12px] text-zinc-300 px-2 py-1 placeholder:text-zinc-600"
                                            />
                                            <button 
                                                onClick={askAiForInsight}
                                                disabled={isInsightLoading}
                                                className="w-8 h-8 rounded-lg bg-[#FA5431] flex items-center justify-center text-white hover:bg-[#E04524] transition-colors shadow-[0_0_10px_rgba(250,84,49,0.3)] disabled:opacity-50"
                                            >
                                                <Send className="w-3 h-3 -ml-0.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </aside>

                {/* Center Area (Video + Transcript + Chat) */}
                <section className="flex-1 bg-[#111113] flex flex-col relative overflow-hidden">
                    <div className="flex-1 flex overflow-hidden">
                        {/* Main Video & Transcript Container */}
                        <div className="flex-1 flex flex-col relative overflow-hidden transition-all duration-300">
                            {/* Main Video View */}
                            <div className="flex-1 flex flex-col items-center justify-center relative">
                                {/* Subtle glow behind avatar */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FA5431]/10 rounded-full blur-[100px] pointer-events-none" />

                                {/* Speaking Avatar Container */}
                                <div className="relative flex flex-col items-center z-10 -mt-16">
                                    <div className="relative flex items-center justify-center mb-6">
                                        {/* Rings */}
                                        <div className="absolute w-[280px] h-[280px] rounded-full border border-[#FA5431]/20" />
                                        <div className="absolute w-[220px] h-[220px] rounded-full border border-[#FA5431]/40 shadow-[0_0_30px_rgba(250,84,49,0.1)]" />

                                        {/* Avatar */}
                                        <img
                                            src="https://i.pravatar.cc/150?img=5"
                                            alt="Sarah Chen Speaking"
                                            className="w-[180px] h-[180px] rounded-full object-cover border-[3px] border-[#FA5431] shadow-[0_0_40px_rgba(250,84,49,0.3)] relative z-10"
                                        />
                                    </div>
                                    <div className="text-[20px] font-medium text-white tracking-wide mb-1">
                                        Sarah Chen
                                    </div>
                                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                                        PRODUCT STRATEGY LEAD
                                    </div>
                                </div>
                            </div>

                            {/* Transcript overlay at bottom */}
                            <div className="w-full max-w-3xl mx-auto px-6 mb-6 z-20">
                                <div className="bg-[#18181A]/95 backdrop-blur-md border border-white/5 rounded-2xl p-6 shadow-2xl">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
                                            LIVE TRANSCRIPT
                                        </h4>
                                        <ChevronDown className="w-4 h-4 text-zinc-500" />
                                    </div>
                                    <div className="flex flex-col gap-5">
                                        {/* Message 1 */}
                                        <div className="flex items-start gap-4">
                                            <span className="text-[11px] font-medium text-zinc-500 mt-0.5 shrink-0">
                                                14:32
                                            </span>
                                            <p className="text-[13px] text-zinc-300 leading-relaxed font-medium">
                                                <span className="font-bold text-white mr-2">
                                                    Jordan Smith:
                                                </span>
                                                I think we need to focus on the conversion rates in the checkout tunnel before we scale the ads.
                                            </p>
                                        </div>
                                        {/* Message 2 */}
                                        <div className="flex items-start gap-4 relative">
                                            <span className="text-[11px] font-semibold text-[#FA5431] mt-0.5 shrink-0">
                                                14:33
                                            </span>
                                            <div className="flex-1">
                                                <p className="text-[13px] text-zinc-300 leading-relaxed font-medium">
                                                    <span className="font-bold text-white mr-2">
                                                        Sarah Chen:
                                                    </span>
                                                    Agreed. Let's{" "}
                                                    <span className="text-[#FA5431]">
                                                        schedule a deep dive session for tomorrow at 10 AM
                                                    </span>{" "}
                                                    to review the analytics.
                                                </p>
                                            </div>
                                            {/* Floating Action Item Tag inside Transcript */}
                                            <div className="shrink-0 pt-0.5 pl-2">
                                                <div className="bg-[#FA5431] text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                                                    ACTION<br />ITEM
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Chat Overlay */}
                        {isChatOpen && (
                            <div className="w-[340px] shrink-0 my-4 mr-4 bg-[#0A0A0B] border border-white/5 rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden transition-all duration-300">
                                {/* Chat Header */}
                                <div className="flex items-center justify-between p-5 border-b border-white/5 shrink-0">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-[14px] font-bold text-white">Chat</h3>
                                        <span className="bg-[#FA5431] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">12</span>
                                    </div>
                                    <button
                                        onClick={() => setIsChatOpen(false)}
                                        className="text-zinc-500 hover:text-white transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Chat Messages */}
                                <div className="flex-1 p-5 overflow-y-auto hide-scrollbar flex flex-col gap-6">
                                    {/* Message 1 */}
                                    <div className="flex gap-3">
                                        <img src="https://i.pravatar.cc/150?img=5" alt="Sarah Chen" className="w-7 h-7 rounded-full object-cover shrink-0" />
                                        <div className="flex flex-col gap-1.5">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[12px] font-medium text-white">Sarah Chen</span>
                                                <span className="text-[10px] text-zinc-500">4:05</span>
                                            </div>
                                            <p className="text-[13px] text-zinc-300 leading-relaxed pr-2">
                                                Has everyone seen the latest Q1 projections I uploaded to the shared folder?
                                            </p>
                                        </div>
                                    </div>

                                    {/* Message 2 */}
                                    <div className="flex gap-3">
                                        <img src="https://i.pravatar.cc/150?img=11" alt="Marcus Thompson" className="w-7 h-7 rounded-full object-cover shrink-0" />
                                        <div className="flex flex-col gap-1.5">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[12px] font-medium text-white">Marcus Thompson</span>
                                                <span className="text-[10px] text-zinc-500">4:06</span>
                                            </div>
                                            <p className="text-[13px] text-zinc-300 leading-relaxed pr-2">
                                                Just checking them now Sarah. The conversion uptick in November looks promising.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Message 3 */}
                                    <div className="flex gap-3">
                                        <img src="https://i.pravatar.cc/150?img=12" alt="Alex Rivera" className="w-7 h-7 rounded-full object-cover shrink-0" />
                                        <div className="flex flex-col gap-1.5">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[12px] font-medium text-white">Alex Rivera</span>
                                                <span className="text-[10px] text-zinc-500">4:07</span>
                                            </div>
                                            <p className="text-[13px] text-zinc-300 leading-relaxed pr-8">
                                                I'll have the marketing breakdown ready for tomorrow's deep dive.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Chat Input */}
                                <div className="p-4 border-t border-white/5 shrink-0 bg-[#0A0A0B]">
                                    <div className="bg-[#141414] border border-white/5 rounded-xl flex flex-col overflow-hidden">
                                        <input
                                            type="text"
                                            placeholder="Type a message..."
                                            className="w-full bg-transparent border-none outline-none text-[13px] text-zinc-300 placeholder:text-zinc-600 px-4 py-3"
                                        />
                                        <div className="flex items-center justify-between px-3 pb-3">
                                            <div className="flex items-center gap-1">
                                                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/5 transition-colors">
                                                    <Smile className="w-4 h-4" />
                                                </button>
                                                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:text-white hover:bg-white/5 transition-colors">
                                                    <Paperclip className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <button className="w-8 h-8 rounded-lg bg-[#FA5431] flex items-center justify-center text-white hover:bg-[#E04524] transition-colors shadow-[0_0_10px_rgba(250,84,49,0.3)]">
                                                <Send className="w-3.5 h-3.5 -ml-0.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="h-20 bg-[#0A0A0B] border-t border-white/5 flex items-center justify-between px-8 shrink-0 z-30">
                        {/* Left Tools */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setIsSettingsOpen(true)}
                                className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                            >
                                <Settings className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setIsChatOpen(!isChatOpen)}
                                className={`w-10 h-10 rounded-full flex items-center justify-center relative transition-colors ${isChatOpen ? 'text-white bg-white/10' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                            >
                                <MessageSquare className="w-5 h-5" />
                                <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#FA5431] rounded-full border border-[#0A0A0B]" />
                            </button>
                        </div>

                        {/* Center Main Controls */}
                        <div className="flex items-center gap-4 absolute left-1/2 -translate-x-1/2">
                            <button className="w-12 h-12 rounded-full bg-[#18181A] text-white flex items-center justify-center hover:bg-white/10 transition-colors border border-white/5">
                                <MicOff className="w-5 h-5" />
                            </button>
                            <button className="w-12 h-12 rounded-full bg-[#18181A] text-white flex items-center justify-center hover:bg-white/10 transition-colors border border-white/5">
                                <Video className="w-5 h-5" />
                            </button>
                            <button className="w-12 h-12 rounded-full bg-[#FA5431] text-white flex items-center justify-center shadow-[0_0_15px_rgba(250,84,49,0.4)] hover:-translate-y-0.5 transition-transform">
                                <MonitorUp className="w-5 h-5" />
                            </button>
                            <button className="w-12 h-12 rounded-full bg-[#18181A] text-white flex items-center justify-center hover:bg-white/10 transition-colors border border-white/5">
                                <Paperclip className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => {
                                    sessionStorage.setItem("meetflow_transcript", transcript);
                                    setIsMeetingEnded(true);
                                }}
                                className="h-10 px-6 rounded-full bg-[#EF4444] text-white font-bold text-[11px] tracking-wider uppercase flex items-center justify-center ml-2 hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                            >
                                LEAVE MEETING
                            </button>
                        </div>

                        {/* Right Tools (Avatars) */}
                        <div className="flex items-center">
                            <div className="flex -space-x-2">
                                <img
                                    src="https://i.pravatar.cc/150?img=11"
                                    className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] object-cover"
                                />
                                <img
                                    src="https://i.pravatar.cc/150?img=12"
                                    className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] object-cover"
                                />
                                <img
                                    src="https://i.pravatar.cc/150?img=5"
                                    className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] object-cover"
                                />
                                <div className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] bg-[#18181A] text-white text-[10px] font-bold flex items-center justify-center z-10">
                                    +2
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Settings Modal Overlay */}
            {isSettingsOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
                    {/* Close Button at top right */}
                    <button
                        onClick={() => setIsSettingsOpen(false)}
                        className="absolute top-8 right-8 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/20 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Modal Container */}
                    <div className="w-[820px] h-[540px] bg-[#141414] rounded-2xl flex shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
                        {/* Sidebar */}
                        <div className="w-[240px] bg-[#141414] border-r border-white/5 flex flex-col pt-8 pb-6 px-4 shrink-0">
                            <h2 className="text-zinc-400 text-sm mb-6 px-2 font-medium">Settings</h2>
                            <nav className="flex-1 flex flex-col gap-1.5">
                                {['Audio', 'Video', 'AI & Recording', 'Accessibility'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setSettingsTab(tab as 'Audio' | 'Video' | 'AI & Recording' | 'Accessibility')}
                                        className={`flex items-center px-4 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${settingsTab === tab
                                            ? 'bg-[#FA5431]/5 text-white outline outline-1 outline-white/5 shadow-inner shadow-[#FA5431]/10'
                                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </nav>
                            <div className="px-4 text-[11px] text-zinc-600 font-medium">
                                MeetFlow v2.4.0
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 p-8 flex flex-col bg-[#141414]">
                            <div className="flex-1 overflow-y-auto pr-2 hide-scrollbar pb-8">
                                {settingsTab === 'Audio' && (
                                    <>
                                        <h1 className="text-[18px] text-white font-medium mb-1.5 mt-2">Audio Settings</h1>
                                        <p className="text-[13px] text-zinc-500 mb-8">Configure your microphone and speaker devices.</p>

                                        {/* Microphone Section */}
                                        <div className="mb-8 pl-1">
                                            <label className="block text-[12px] text-zinc-500 mb-2.5">Microphone</label>
                                            <div className="relative">
                                                <div onClick={() => setIsMicOpen(!isMicOpen)} className="w-full bg-[#1A1A1A] border border-white/5 rounded-[10px] px-4 py-3 flex items-center justify-between text-[13px] text-zinc-300 cursor-pointer hover:bg-white/5 transition-colors">
                                                    <span>{selectedMic}</span>
                                                    <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isMicOpen ? 'rotate-180' : ''}`} />
                                                </div>
                                                {isMicOpen && (
                                                    <div className="absolute top-full left-0 w-full mt-2 bg-[#1A1A1A] border border-white/5 rounded-[10px] overflow-hidden z-20 shadow-xl">
                                                        {["Default - MacBook Pro Microphone (Built-in)", "External USB Microphone"].map(mic => (
                                                            <div
                                                                key={mic}
                                                                onClick={() => { setSelectedMic(mic); setIsMicOpen(false); }}
                                                                className="px-4 py-3 text-[13px] text-zinc-300 hover:bg-white/5 hover:text-white cursor-pointer transition-colors"
                                                            >
                                                                {mic}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            {/* Volume Meter */}
                                            <div className="mt-4 w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full bg-[#FA5431] w-[65%] rounded-full shadow-[0_0_10px_rgba(250,84,49,0.5)]"></div>
                                            </div>
                                        </div>

                                        {/* Speaker Section */}
                                        <div className="mb-8 pl-1">
                                            <label className="block text-[12px] text-zinc-500 mb-2.5">Speaker / Output</label>
                                            <div className="flex gap-3 relative">
                                                <div className="flex-1">
                                                    <div onClick={() => setIsSpeakerOpen(!isSpeakerOpen)} className="w-full bg-[#1A1A1A] border border-white/5 rounded-[10px] px-4 py-3 flex items-center justify-between text-[13px] text-zinc-300 cursor-pointer hover:bg-white/5 transition-colors">
                                                        <span>{selectedSpeaker}</span>
                                                        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isSpeakerOpen ? 'rotate-180' : ''}`} />
                                                    </div>
                                                    {isSpeakerOpen && (
                                                        <div className="absolute top-full left-0 w-[calc(100%-110px)] mt-2 bg-[#1A1A1A] border border-white/5 rounded-[10px] overflow-hidden z-20 shadow-xl">
                                                            {["Default - MacBook Pro Speakers (Built-in)", "External Headphones"].map(speaker => (
                                                                <div
                                                                    key={speaker}
                                                                    onClick={() => { setSelectedSpeaker(speaker); setIsSpeakerOpen(false); }}
                                                                    className="px-4 py-3 text-[13px] text-zinc-300 hover:bg-white/5 hover:text-white cursor-pointer transition-colors"
                                                                >
                                                                    {speaker}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                                <button className="px-5 py-3 bg-[#1A1A1A] border border-white/5 rounded-[10px] text-[13px] text-white font-medium hover:bg-white/10 transition-colors whitespace-nowrap">
                                                    Test Sound
                                                </button>
                                            </div>
                                        </div>

                                        {/* AI Noise Cancellation */}
                                        <div className="mb-4 pl-1">
                                            <div className="bg-[#1A1A1A] border border-white/5 rounded-[14px] p-5 flex items-center justify-between">
                                                <div className="flex flex-col gap-1">
                                                    <h4 className="text-[14px] text-white font-medium">AI Noise Cancellation</h4>
                                                    <p className="text-[12px] text-zinc-500">Reduce background hum and sudden noises.</p>
                                                </div>
                                                {/* Toggle Switch */}
                                                <div
                                                    onClick={() => setAiNoiseCancellation(!aiNoiseCancellation)}
                                                    className={`w-[40px] h-[22px] rounded-full p-[3px] flex items-center cursor-pointer shadow-inner transition-all duration-300 ${aiNoiseCancellation ? 'bg-[#FA5431] justify-end' : 'bg-zinc-600 justify-start'
                                                        }`}
                                                >
                                                    <div className="w-[16px] h-[16px] bg-white rounded-full shadow-sm" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Quick Video Check */}
                                        <div className="pl-1 mb-4">
                                            <h4 className="text-[14px] text-white font-medium mb-4">Quick Video Check</h4>
                                            <div className="flex gap-6 items-start">
                                                {/* Video thumbnail placeholder */}
                                                <div className="w-[160px] h-[90px] bg-gradient-to-tr from-[#1E293B] to-[#0F172A] rounded-xl overflow-hidden relative border border-white/5 shadow-inner">
                                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent"></div>
                                                </div>
                                                {/* Background blur options */}
                                                <div className="flex flex-col gap-3">
                                                    <span className="text-[12px] text-zinc-500">Background blur</span>
                                                    <div className="flex gap-3">
                                                        {/* None */}
                                                        <button
                                                            onClick={() => setBackgroundBlur('none')}
                                                            className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${backgroundBlur === 'none'
                                                                ? 'border-2 border-[#FA5431] bg-[#FA5431]/5'
                                                                : 'border border-white/10 bg-[#1A1A1A] hover:bg-white/5'
                                                                }`}
                                                        >
                                                            <div className="relative">
                                                                <User className={`w-[18px] h-[18px] ${backgroundBlur === 'none' ? 'text-white' : 'text-zinc-500'} opacity-80`} />
                                                                <div className={`absolute top-1/2 left-1/2 w-[22px] h-[1.5px] -translate-x-1/2 -translate-y-1/2 -rotate-45 block ${backgroundBlur === 'none' ? 'bg-[#FA5431]' : 'bg-zinc-500'}`} />
                                                            </div>
                                                        </button>
                                                        {/* Slight */}
                                                        <button
                                                            onClick={() => setBackgroundBlur('slight')}
                                                            className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${backgroundBlur === 'slight'
                                                                ? 'border-2 border-[#FA5431] bg-[#FA5431]/5'
                                                                : 'border border-white/10 bg-[#1A1A1A] hover:bg-white/5'
                                                                }`}
                                                        >
                                                            <User className={`w-[18px] h-[18px] ${backgroundBlur === 'slight' ? 'text-white' : 'text-zinc-500'} blur-[0.5px]`} />
                                                        </button>
                                                        {/* Heavy */}
                                                        <button
                                                            onClick={() => setBackgroundBlur('heavy')}
                                                            className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${backgroundBlur === 'heavy'
                                                                ? 'border-2 border-[#FA5431] bg-[#FA5431]/5'
                                                                : 'border border-white/10 bg-[#1A1A1A] hover:bg-white/5'
                                                                }`}
                                                        >
                                                            <User className={`w-[18px] h-[18px] ${backgroundBlur === 'heavy' ? 'text-white' : 'text-zinc-500'} blur-[1.5px]`} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {settingsTab === 'Video' && (
                                    <>
                                        <h1 className="text-[18px] text-white font-medium mb-1.5 mt-2">Video Settings</h1>
                                        <p className="text-[13px] text-zinc-500 mb-8">Configure your camera and video appearance.</p>

                                        {/* Camera Section */}
                                        <div className="pl-1 mb-6">
                                            <label className="block text-[12px] text-zinc-500 mb-2.5">Camera</label>
                                            <div className="relative">
                                                <div onClick={() => setIsCameraOpen(!isCameraOpen)} className="w-full bg-[#1A1A1A] border border-white/5 rounded-[10px] px-4 py-3 flex items-center justify-between text-[13px] text-zinc-300 cursor-pointer hover:bg-white/5 transition-colors">
                                                    <span>{selectedCamera}</span>
                                                    <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isCameraOpen ? 'rotate-180' : ''}`} />
                                                </div>
                                                {isCameraOpen && (
                                                    <div className="absolute top-full left-0 w-full mt-2 bg-[#1A1A1A] border border-white/5 rounded-[10px] overflow-hidden z-20 shadow-xl">
                                                        {["FaceTime HD Camera (Built-in)", "External 1080p Webcam"].map(cam => (
                                                            <div
                                                                key={cam}
                                                                onClick={() => { setSelectedCamera(cam); setIsCameraOpen(false); }}
                                                                className="px-4 py-3 text-[13px] text-zinc-300 hover:bg-white/5 hover:text-white cursor-pointer transition-colors"
                                                            >
                                                                {cam}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Video Preview & Blur */}
                                        <div className="pl-1">
                                            <div className="w-full h-[220px] bg-[#1E1E1E] rounded-xl overflow-hidden relative border border-white/5 shadow-inner mb-6 flex items-center justify-center">
                                                <img
                                                    src="https://images.unsplash.com/photo-1470071131384-001b85755536?q=80&w=800"
                                                    alt="Video Preview"
                                                    className={`w-full h-full object-cover transition-all duration-500 ${backgroundBlur === 'slight' ? 'blur-[4px] scale-105' :
                                                        backgroundBlur === 'heavy' ? 'blur-[8px] scale-110' : ''
                                                        }`}
                                                />
                                                <div className="absolute bottom-3 left-3 bg-[#111111]/80 backdrop-blur-md px-2 py-1 rounded flex items-center justify-center border border-white/10 z-10 shadow-lg">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#FA5431] mr-1.5 shadow-[0_0_8px_rgba(250,84,49,0.8)]" />
                                                    <span className="text-[10px] text-white font-semibold tracking-wider">LIVE PREVIEW</span>
                                                </div>
                                            </div>

                                            <div className="flex flex-col gap-3">
                                                <span className="text-[12px] text-zinc-500">Background blur</span>
                                                <div className="flex gap-3">
                                                    {/* None */}
                                                    <button
                                                        onClick={() => setBackgroundBlur('none')}
                                                        className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${backgroundBlur === 'none'
                                                            ? 'border-2 border-[#FA5431] bg-[#FA5431]/5'
                                                            : 'border border-white/10 bg-[#1A1A1A] hover:bg-white/5'
                                                            }`}
                                                    >
                                                        <div className="relative">
                                                            <User className={`w-[18px] h-[18px] ${backgroundBlur === 'none' ? 'text-white' : 'text-zinc-500'} opacity-80`} />
                                                            <div className={`absolute top-1/2 left-1/2 w-[22px] h-[1.5px] -translate-x-1/2 -translate-y-1/2 -rotate-45 block ${backgroundBlur === 'none' ? 'bg-[#FA5431]' : 'bg-zinc-500'}`} />
                                                        </div>
                                                    </button>
                                                    {/* Slight */}
                                                    <button
                                                        onClick={() => setBackgroundBlur('slight')}
                                                        className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${backgroundBlur === 'slight'
                                                            ? 'border-2 border-[#FA5431] bg-[#FA5431]/5'
                                                            : 'border border-white/10 bg-[#1A1A1A] hover:bg-white/5'
                                                            }`}
                                                    >
                                                        <User className={`w-[18px] h-[18px] ${backgroundBlur === 'slight' ? 'text-white' : 'text-zinc-500'} blur-[0.5px]`} />
                                                    </button>
                                                    {/* Heavy */}
                                                    <button
                                                        onClick={() => setBackgroundBlur('heavy')}
                                                        className={`w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${backgroundBlur === 'heavy'
                                                            ? 'border-2 border-[#FA5431] bg-[#FA5431]/5'
                                                            : 'border border-white/10 bg-[#1A1A1A] hover:bg-white/5'
                                                            }`}
                                                    >
                                                        <User className={`w-[18px] h-[18px] ${backgroundBlur === 'heavy' ? 'text-white' : 'text-zinc-500'} blur-[1.5px]`} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {settingsTab === 'AI & Recording' && (
                                    <>
                                        <h1 className="text-[18px] text-white font-medium mb-1.5 mt-2">AI & Recording Settings</h1>
                                        <p className="text-[13px] text-zinc-500 mb-8">Manage how your meetings are captured and analyzed by AI.</p>

                                        {/* Recording Location */}
                                        <div className="mb-8">
                                            <label className="block text-[12px] text-zinc-500 mb-3">Recording Location</label>
                                            <div className="flex gap-4">
                                                {/* Cloud Storage */}
                                                <div
                                                    onClick={() => setRecordingLocation('cloud')}
                                                    className={`flex-1 p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${recordingLocation === 'cloud' ? 'border-[#FA5431] bg-[#FA5431]/5' : 'border-white/5 bg-[#1A1A1A] hover:bg-white/5'}`}
                                                >
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-[14px] text-white font-medium">Cloud Storage</span>
                                                        <span className="text-[11px] text-zinc-500">Recommended (Secure Access)</span>
                                                    </div>
                                                    <div className={`w-4 h-4 rounded-full border-[1.5px] flex items-center justify-center ${recordingLocation === 'cloud' ? 'border-[#FA5431]' : 'border-zinc-500'}`}>
                                                        {recordingLocation === 'cloud' && <div className="w-2 h-2 rounded-full bg-[#FA5431]" />}
                                                    </div>
                                                </div>

                                                {/* Local Computer */}
                                                <div
                                                    onClick={() => setRecordingLocation('local')}
                                                    className={`flex-1 p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${recordingLocation === 'local' ? 'border-[#FA5431] bg-[#FA5431]/5' : 'border-white/5 bg-[#1A1A1A] hover:bg-white/5'}`}
                                                >
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-[14px] text-white font-medium">Local Computer</span>
                                                        <span className="text-[11px] text-zinc-500">Save to hard drive</span>
                                                    </div>
                                                    <div className={`w-4 h-4 rounded-full border-[1.5px] flex items-center justify-center ${recordingLocation === 'local' ? 'border-[#FA5431]' : 'border-zinc-500'}`}>
                                                        {recordingLocation === 'local' && <div className="w-2 h-2 rounded-full bg-[#FA5431]" />}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* AI Analysis Level */}
                                        <div className="mb-10">
                                            <div className="flex items-center justify-between mb-4">
                                                <label className="block text-[12px] text-zinc-500">AI Analysis Level</label>
                                                <span className="text-[10px] text-[#FA5431] font-bold">Balanced</span>
                                            </div>
                                            <div className="relative w-full h-1 bg-white/10 rounded-full mb-3">
                                                <div className="absolute top-0 left-0 h-full bg-[#FA5431] rounded-full" style={{ width: '50%' }}></div>
                                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#FA5431] rounded-full cursor-pointer shadow-[0_0_10px_rgba(250,84,49,0.5)]"></div>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">ESSENTIAL HIGHLIGHTS</span>
                                                <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">COMPREHENSIVE SUMMARY</span>
                                            </div>
                                        </div>

                                        {/* Toggles */}
                                        <div className="flex flex-col gap-3 mb-2">
                                            {/* Live Transcription */}
                                            <div className="bg-[#1A1A1A] border border-white/5 rounded-[14px] p-5 flex items-center justify-between">
                                                <div className="flex flex-col gap-1">
                                                    <h4 className="text-[14px] text-white font-medium">Live Transcription</h4>
                                                    <p className="text-[12px] text-zinc-500">Generate text from speech in real-time.</p>
                                                </div>
                                                <div
                                                    onClick={() => setLiveTranscription(!liveTranscription)}
                                                    className={`w-[40px] h-[22px] rounded-full p-[2px] flex items-center cursor-pointer shadow-inner transition-all duration-300 ${liveTranscription ? 'bg-[#FA5431] justify-end' : 'bg-zinc-700 justify-start'
                                                        }`}
                                                >
                                                    <div className="w-[18px] h-[18px] bg-white rounded-full shadow-sm" />
                                                </div>
                                            </div>

                                            {/* Auto-assign Action Items */}
                                            <div className="bg-[#1A1A1A] border border-white/5 rounded-[14px] p-5 flex items-center justify-between">
                                                <div className="flex flex-col gap-1">
                                                    <h4 className="text-[14px] text-white font-medium">Auto-assign Action Items</h4>
                                                    <p className="text-[12px] text-zinc-500">AI detects tasks and assigns them to participants.</p>
                                                </div>
                                                <div
                                                    onClick={() => setAutoAssignActionItems(!autoAssignActionItems)}
                                                    className={`w-[40px] h-[22px] rounded-full p-[2px] flex items-center cursor-pointer shadow-inner transition-all duration-300 ${autoAssignActionItems ? 'bg-[#FA5431] justify-end' : 'bg-zinc-700 justify-start'
                                                        }`}
                                                >
                                                    <div className="w-[18px] h-[18px] bg-white rounded-full shadow-sm" />
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {settingsTab === 'Accessibility' && (
                                    <>
                                        <h1 className="text-[18px] text-white font-medium mb-1.5 mt-2">Accessibility Settings</h1>
                                        <p className="text-[13px] text-zinc-500 mb-8">Customize your experience to fit your needs.</p>

                                        <h3 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-4">
                                            CLOSED CAPTIONS
                                        </h3>

                                        <div className="border border-white/5 bg-transparent rounded-xl p-5 mb-8">
                                            {/* Caption Font Size */}
                                            <div className="mb-10 w-full pl-2 pr-2">
                                                <div className="flex items-center justify-between mb-4">
                                                    <label className="block text-[12px] text-zinc-300 -ml-2">Caption Font Size</label>
                                                    <span className="text-[10px] text-[#FA5431] font-bold -mr-2">{captionFontSize}</span>
                                                </div>

                                                {/* Slider Track Container */}
                                                <div className="relative w-full h-1 bg-[#1A1A1A] rounded-full mx-auto">
                                                    {/* Active Track */}
                                                    <div
                                                        className="absolute top-0 left-0 h-full bg-[#FA5431] rounded-full transition-all duration-300"
                                                        style={{ width: captionFontSize === 'Small' ? '0%' : captionFontSize === 'Medium' ? '33.33%' : captionFontSize === 'Large' ? '66.66%' : '100%' }}
                                                    />

                                                    {/* Thumb */}
                                                    <div
                                                        className="absolute top-1/2 w-3.5 h-3.5 bg-[#FA5431] rounded-full cursor-pointer shadow-[0_0_10px_rgba(250,84,49,0.5)] transition-all duration-300 z-20"
                                                        style={{
                                                            left: captionFontSize === 'Small' ? '0%' : captionFontSize === 'Medium' ? '33.33%' : captionFontSize === 'Large' ? '66.66%' : '100%',
                                                            transform: `translate(-50%, -50%)`
                                                        }}
                                                    />

                                                    {/* Clickable Area Overlay */}
                                                    <div className="absolute top-1/2 left-0 w-full h-8 -translate-y-1/2 flex items-center z-10">
                                                        <div className="flex-1 h-full cursor-pointer" onClick={() => setCaptionFontSize('Small')} />
                                                        <div className="flex-1 h-full cursor-pointer" onClick={() => setCaptionFontSize('Medium')} />
                                                        <div className="flex-1 h-full cursor-pointer" onClick={() => setCaptionFontSize('Large')} />
                                                        <div className="flex-1 h-full cursor-pointer" onClick={() => setCaptionFontSize('Extra Large')} />
                                                    </div>

                                                    {/* Labels */}
                                                    <div className="absolute top-6 left-0 w-full font-bold uppercase tracking-[0.08em] text-[8px]">
                                                        <span
                                                            onClick={() => setCaptionFontSize('Small')}
                                                            className={`absolute left-0 -translate-x-1/2 cursor-pointer transition-colors ${captionFontSize === 'Small' ? 'text-[#FA5431]' : 'text-zinc-500 hover:text-white'}`}
                                                            style={{ left: '0%', transform: 'translateX(-5%)' }}
                                                        >
                                                            Small
                                                        </span>
                                                        <span
                                                            onClick={() => setCaptionFontSize('Medium')}
                                                            className={`absolute left-[33.33%] -translate-x-1/2 cursor-pointer transition-colors ${captionFontSize === 'Medium' ? 'text-[#FA5431]' : 'text-zinc-500 hover:text-white'}`}
                                                        >
                                                            Medium
                                                        </span>
                                                        <span
                                                            onClick={() => setCaptionFontSize('Large')}
                                                            className={`absolute left-[66.66%] -translate-x-1/2 cursor-pointer transition-colors ${captionFontSize === 'Large' ? 'text-[#FA5431]' : 'text-zinc-500 hover:text-white'}`}
                                                        >
                                                            Large
                                                        </span>
                                                        <span
                                                            onClick={() => setCaptionFontSize('Extra Large')}
                                                            className={`absolute right-0 cursor-pointer transition-colors ${captionFontSize === 'Extra Large' ? 'text-[#FA5431]' : 'text-zinc-500 hover:text-white'}`}
                                                            style={{ right: '0%', transform: 'translateX(5%)' }}
                                                        >
                                                            Extra Large
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Color Scheme */}
                                            <div>
                                                <label className="block text-[12px] text-zinc-500 mb-2.5">Color Scheme</label>
                                                <div className="relative">
                                                    <div onClick={() => setIsColorSchemeOpen(!isColorSchemeOpen)} className="w-full bg-[#1A1A1A] border border-white/5 rounded-[10px] px-4 py-3 flex items-center justify-between text-[13px] text-zinc-300 cursor-pointer hover:bg-white/5 transition-colors">
                                                        <span>{colorScheme}</span>
                                                        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isColorSchemeOpen ? 'rotate-180' : ''}`} />
                                                    </div>
                                                    {isColorSchemeOpen && (
                                                        <div className="absolute top-full left-0 w-full mt-2 bg-[#1A1A1A] border border-white/5 rounded-[10px] overflow-hidden z-20 shadow-xl">
                                                            {["White on Black (Default)", "Black on White", "Yellow on Black"].map(scheme => (
                                                                <div
                                                                    key={scheme}
                                                                    onClick={() => { setColorScheme(scheme); setIsColorSchemeOpen(false); }}
                                                                    className="px-4 py-3 text-[13px] text-zinc-300 hover:bg-white/5 hover:text-white cursor-pointer transition-colors"
                                                                >
                                                                    {scheme}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Toggles */}
                                        <div className="flex flex-col gap-3 mb-2">
                                            {/* Visual Alerts */}
                                            <div className="bg-[#1A1A1A] border border-white/5 rounded-[14px] p-5 flex items-center justify-between">
                                                <div className="flex flex-col gap-1">
                                                    <h4 className="text-[14px] text-white font-medium">Visual Alerts</h4>
                                                    <p className="text-[12px] text-zinc-500">Flash the screen for important audio notifications.</p>
                                                </div>
                                                <div
                                                    onClick={() => setVisualAlerts(!visualAlerts)}
                                                    className={`w-[40px] h-[22px] rounded-full p-[2px] flex items-center cursor-pointer shadow-inner transition-all duration-300 ${visualAlerts ? 'bg-[#FA5431] justify-end' : 'bg-zinc-700 justify-start'
                                                        }`}
                                                >
                                                    <div className="w-[18px] h-[18px] bg-white rounded-full shadow-sm" />
                                                </div>
                                            </div>

                                            {/* Screen Reader */}
                                            <div className="bg-[#1A1A1A] border border-white/5 rounded-[14px] p-5 flex items-center justify-between">
                                                <div className="flex flex-col gap-1">
                                                    <h4 className="text-[14px] text-white font-medium">Screen Reader</h4>
                                                    <p className="text-[12px] text-zinc-500">Optimize the interface for screen readers.</p>
                                                </div>
                                                <div
                                                    onClick={() => setScreenReader(!screenReader)}
                                                    className={`w-[40px] h-[22px] rounded-full p-[2px] flex items-center cursor-pointer shadow-inner transition-all duration-300 ${screenReader ? 'bg-[#FA5431] justify-end' : 'bg-zinc-700 justify-start'
                                                        }`}
                                                >
                                                    <div className="w-[18px] h-[18px] bg-white rounded-full shadow-sm" />
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Footer Buttons */}
                            <div className={`pt-4 mt-auto flex items-end shrink-0 ${settingsTab === 'AI & Recording' ? 'justify-between' : 'justify-end'}`}>
                                {settingsTab === 'AI & Recording' && (
                                    <div className="flex flex-col gap-2 flex-1 pr-6">
                                        <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest pl-1">Focus Keywords</span>
                                        <div className="flex flex-wrap items-center gap-2">
                                            {focusKeywords.map((kw, idx) => (
                                                <div key={idx} className={`px-3 py-1.5 rounded-lg border flex items-center justify-center text-[11px] font-medium transition-colors ${idx === 0 ? 'bg-[#FA5431]/10 border-[#FA5431]/20 text-[#FA5431]' : 'bg-[#1A1A1A] border-white/5 text-zinc-400'}`}>
                                                    {kw}
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setFocusKeywords(focusKeywords.filter((_, i) => i !== idx));
                                                        }}
                                                        className="ml-2 -mr-1 opacity-50 hover:opacity-100 transition-opacity"
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            ))}

                                            {isAddingKeyword ? (
                                                <div className="flex items-center bg-[#1A1A1A] border border-white/10 rounded-lg px-2 py-1 h-[28px] shrink-0">
                                                    <span className="text-[11px] text-zinc-400 mr-1">#</span>
                                                    <input
                                                        type="text"
                                                        autoFocus
                                                        value={newKeyword}
                                                        onChange={(e) => setNewKeyword(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                if (newKeyword.trim()) {
                                                                    const toAdd = newKeyword.startsWith('#') ? newKeyword.trim() : `#${newKeyword.trim().replace(/\s+/g, '_')}`;
                                                                    if (!focusKeywords.includes(toAdd)) {
                                                                        setFocusKeywords([...focusKeywords, toAdd]);
                                                                    }
                                                                }
                                                                setNewKeyword("");
                                                                setIsAddingKeyword(false);
                                                            } else if (e.key === 'Escape') {
                                                                setNewKeyword("");
                                                                setIsAddingKeyword(false);
                                                            }
                                                        }}
                                                        onBlur={() => {
                                                            if (newKeyword.trim()) {
                                                                const toAdd = newKeyword.startsWith('#') ? newKeyword.trim() : `#${newKeyword.trim().replace(/\s+/g, '_')}`;
                                                                if (!focusKeywords.includes(toAdd)) {
                                                                    setFocusKeywords([...focusKeywords, toAdd]);
                                                                }
                                                            }
                                                            setNewKeyword("");
                                                            setIsAddingKeyword(false);
                                                        }}
                                                        className="bg-transparent border-none outline-none text-[11px] text-zinc-300 w-[60px]"
                                                        placeholder="Keyword"
                                                    />
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => setIsAddingKeyword(true)}
                                                    className="text-[11px] text-zinc-500 font-medium hover:text-white transition-colors px-2 py-1.5 shrink-0"
                                                >
                                                    + Add New
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 shrink-0">
                                    <button
                                        onClick={() => setIsSettingsOpen(false)}
                                        className="px-6 py-2.5 text-[13px] text-zinc-400 font-medium hover:text-white transition-colors"
                                    >
                                        Discard
                                    </button>
                                    <button
                                        onClick={() => setIsSettingsOpen(false)}
                                        className="px-6 py-2.5 bg-[#FA5431] hover:bg-[#E04524] transition-colors text-white text-[13px] font-medium rounded-xl shadow-[0_4px_14px_rgba(250,84,49,0.3)]"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Meeting Ended Modal Overlay */}
            {isMeetingEnded && (
                <div className="fixed inset-0 z-50 bg-[#0A0A0B]/80 backdrop-blur-md flex items-center justify-center p-4">
                    <div className="w-[580px] bg-[#141414] rounded-[32px] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5 p-12 flex flex-col relative overflow-hidden">
                        {/* Red glow behind modal inner content */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#FA5431]/5 rounded-full blur-[80px] pointer-events-none" />

                        {/* Top Icon */}
                        <div className="w-14 h-14 rounded-full bg-[#FA5431]/10 flex items-center justify-center mx-auto mb-6 relative z-10 border border-[#FA5431]/20">
                            <Check className="w-6 h-6 text-[#FA5431]" />
                        </div>

                        {/* Headers */}
                        <h2 className="text-[28px] font-bold text-white text-center mb-2 tracking-tight relative z-10">Meeting Ended</h2>
                        <p className="text-[14px] text-zinc-400 text-center mb-10 relative z-10">
                            You have successfully left 'Q3 Product Strategy Sync'
                        </p>

                        {/* Stats Grid */}
                        <div className="flex gap-4 mb-8 relative z-10">
                            {/* Decisions */}
                            <div className="flex-1 bg-[#0A1F13] border border-[#103320] rounded-xl p-5 flex flex-col items-center justify-center gap-1.5 shadow-inner">
                                <span className="text-[22px] font-bold text-[#10B981]">5</span>
                                <span className="text-[9px] font-bold text-[#10B981]/80 uppercase tracking-widest text-center">DECISIONS</span>
                            </div>

                            {/* Action Items */}
                            <div className="flex-1 bg-[#2A1510] border border-[#402015] rounded-xl p-5 flex flex-col items-center justify-center gap-1.5 shadow-inner">
                                <span className="text-[22px] font-bold text-[#FA5431]">12</span>
                                <span className="text-[9px] font-bold text-[#FA5431]/80 uppercase tracking-widest text-center">ACTION ITEMS</span>
                            </div>

                            {/* AI Time Saved */}
                            <div className="flex-1 bg-[#0E1E36] border border-[#1A3052] rounded-xl p-5 flex flex-col items-center justify-center gap-1.5 shadow-inner">
                                <span className="text-[22px] font-bold text-[#3B82F6]">15m</span>
                                <span className="text-[9px] font-bold text-[#3B82F6]/80 uppercase tracking-widest text-center">AI TIME SAVED</span>
                            </div>
                        </div>

                        {/* AI Processing Banner */}
                        <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-5 flex items-center gap-4 mb-10 relative z-10">
                            <div className="w-5 h-5 rounded-full border-[2.5px] border-[#FA5431]/20 border-t-[#FA5431] animate-[spin_1.5s_linear_infinite] shrink-0" />
                            <p className="text-[12.5px] text-zinc-400 font-medium leading-relaxed">
                                AI is still processing the full transcript. We'll notify you when the deep-dive summary is ready.
                            </p>
                        </div>

                        {/* Bottom Actions */}
                        <div className="flex items-center gap-4 justify-center relative z-10">
                            <Link href="/meetflow/meeting-summary" className="flex items-center justify-center h-[48px] px-8 bg-[#FA5431] hover:bg-[#E04524] transition-colors rounded-full text-white text-[13px] font-semibold shadow-[0_4px_25px_rgba(250,84,49,0.35)] hover:-translate-y-0.5 active:translate-y-0 duration-200">
                                View Full Summary (Live Draft)
                            </Link>
                            <Link href="/meetflow/dashboard" className="flex items-center justify-center h-[48px] px-8 bg-transparent border border-white/10 hover:bg-white/5 transition-colors rounded-full text-zinc-300 text-[13px] font-semibold">
                                Back to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
