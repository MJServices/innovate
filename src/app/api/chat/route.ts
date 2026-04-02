import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Ensure process.env.GEMINI_API exists
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API || "");

export async function POST(req: Request) {
    try {
        if (!process.env.GEMINI_API) {
            return NextResponse.json({ error: "Gemini API key is not configured" }, { status: 500 });
        }

        const { message, transcript } = await req.json();

        // Use the Gemini model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `You are an intelligent AI meeting assistant called MeetFlow AI.
The users are currently in a live meeting. You have access to the full live transcript of the meeting below.
Use this transcript to answer the user's questions, summarize if asked, provide context, or offer insights. Be concise, highly professional, and directly address the user's prompt based primarily on the transcript context. If the transcript is empty, note that the meeting just started.

=== MEETING TRANSCRIPT ===
${transcript || "No transcript available yet."}
=== END OF TRANSCRIPT ===

User Question: ${message}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ reply: text });

    } catch (error: any) {
        console.error("Chat API error:", error);
        return NextResponse.json({ error: "Failed to process chat", details: error.message }, { status: 500 });
    }
}
