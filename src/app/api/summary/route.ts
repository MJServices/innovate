import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        if (!process.env.GEMINI_API) {
            return NextResponse.json({ error: "Gemini API key is not configured" }, { status: 500 });
        }

        const { title, perspective, meetingType, transcriptText } = await req.json();

        const prompt = `You are MeetFlow AI, tasked with summarizing a meeting.
Title: ${title}
Perspective: ${perspective}
Meeting Type: ${meetingType}

Transcript:
${transcriptText || "No transcript available."}

Analyze the transcript and provide a structured JSON response EXACTLY in this format. Return only valid JSON. Do not return markdown blocks:
{
  "overview": "High-level summary of the meeting",
  "ai_insights": "Key qualitative insights or observations",
  "minutes": "Detailed, chronologically ordered minutes"
}`;
        
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: "application/json"
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Google API returned ${response.status}: ${await response.text()}`);
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
        
        // Robust JSON extraction
        let json;
        try {
            json = JSON.parse(text);
        } catch (parseError) {
            console.error("AI Response Parsing Error:", parseError, "Raw Text:", text);
            // Fallback JSON in case of complete parsing failure
            json = {
                overview: "Meeting summary generation failed due to a parsing error.",
                ai_insights: "Technical error in AI response processing.",
                minutes: transcriptText ? (transcriptText.length > 500 ? transcriptText.substring(0, 500) + "..." : transcriptText) : "No transcript available."
            };
        }

        return NextResponse.json(json);
    } catch (error: any) {
        console.error("Summary API critical error:", error);
        return NextResponse.json({ 
            error: "Failed to generate summary", 
            details: error.message,
            overview: "Unable to process meeting summary at this time.",
            ai_insights: "Service temporarily unavailable.",
            minutes: "N/A"
         }, { status: 500 });
    }
}
