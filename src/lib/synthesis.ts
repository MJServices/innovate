
import { createClient } from "./supabase/client";

const supabase = createClient();

export type Perspective = 'Executive' | 'Technical' | 'Action-Oriented';
export type MeetingType = 'General' | 'Strategy' | 'Sync' | 'Research';

export const SynthesisEngine = {
    /**
     * Generate an adaptive summary based on meeting context and desired perspective.
     * In a real system, this would call an LLM with specific prompt templates.
     */
    async generateSummary(meetingId: string, perspective: Perspective = 'Executive') {
        // 1. Fetch meeting context
        const { data: meeting, error: meetingError } = await supabase
            .from('meetings')
            .select('*, transcripts(content, raw_text), action_items(*)')
            .eq('id', meetingId)
            .single();

        if (meetingError) {
            console.error("Synthesis Engine Error (Fetch Meeting):", meetingError);
            throw new Error(`Failed to fetch meeting context: ${meetingError.message}`);
        }
        if (!meeting) throw new Error("Meeting not found");

        const meetingType = meeting.meeting_type as MeetingType || 'General';
        const transcriptText = meeting.transcripts?.[0]?.raw_text || "";
        const actionItems = meeting.action_items || [];
        
        let overview = "";
        let ai_insights = "";
        let minutes = "";

        // Make API request to our Gemini Endpoint
        try {
            const res = await fetch('/api/summary', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: meeting.title,
                    perspective: perspective,
                    meetingType: meetingType,
                    transcriptText: transcriptText
                })
            });
            
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to fetch summary from AI");
            
            overview = data.overview;
            ai_insights = data.ai_insights;
            minutes = data.minutes;
        } catch (error: any) {
            console.warn("AI Synthesis warning:", error);
            // Fallbacks in case Gemini fails
            overview = error.message.includes("parsing error") 
                ? "The AI generated a summary but it couldn't be parsed correctly."
                : `Executive summary of ${meeting.title} (Fallback).`;
            ai_insights = "Insights generation was interrupted. Please try again or check the transcript.";
            minutes = transcriptText 
                ? transcriptText.substring(0, 1000) + (transcriptText.length > 1000 ? "..." : "")
                : "No transcript available for this meeting.";
        }

        // 3. Persist the adaptive summary
        const { data, error: upsertError } = await supabase
            .from('summaries')
            .upsert({
                meeting_id: meetingId,
                org_id: meeting.org_id,
                overview,
                minutes,
                ai_insights,
                next_steps: actionItems,
                perspective,
                status: 'Draft',
                updated_at: new Date().toISOString()
            }, { onConflict: 'meeting_id' })
            .select()
            .single();

        if (upsertError) {
            console.error("Synthesis Engine Error (Upsert Summary):", upsertError);
            throw upsertError;
        }
        return data;
    }
};
