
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
            
            if (!res.ok) throw new Error("Failed to fetch summary from AI");
            const data = await res.json();
            
            overview = data.overview || `Executive overview of ${meeting.title}.`;
            ai_insights = data.ai_insights || "No specific insights generated.";
            minutes = data.minutes || transcriptText.substring(0, 500) + "...";
        } catch (error) {
            console.warn("AI Synthesis warning:", error);
            // Fallbacks in case Gemini fails
            overview = `Executive summary of ${meeting.title} fallback.`;
            ai_insights = "Insights generation skipped due to an error.";
            minutes = transcriptText.substring(0, 500) + "...";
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
