import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Ensure process.env.GEMINI_API exists
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API || "");

export async function POST(req: Request) {
    try {
        if (!process.env.GEMINI_API) {
            return NextResponse.json({ error: "Gemini API key is not configured" }, { status: 500 });
        }

        const { title, perspective, meetingType, transcriptText } = await req.json();

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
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
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
        const json = JSON.parse(text);

        return NextResponse.json(json);
    } catch (error: any) {
        console.error("Summary API error:", error);
        return NextResponse.json({ error: "Failed to generate summary", details: error.message }, { status: 500 });
    }
}
