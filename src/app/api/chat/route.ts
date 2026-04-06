import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        if (!process.env.GEMINI_API) {
            return NextResponse.json({ error: "Gemini API key is not configured" }, { status: 500 });
        }

        const { message, transcript } = await req.json();

        const prompt = `You are an intelligent AI meeting assistant called MeetFlow AI.
The users are currently in a live meeting. You have access to the full live transcript of the meeting below.
Use this transcript to answer the user's questions, summarize if asked, provide context, or offer insights. Be concise, highly professional, and directly address the user's prompt based primarily on the transcript context. If the transcript is empty, note that the meeting just started.

=== MEETING TRANSCRIPT ===
${transcript || "No transcript available yet."}
=== END OF TRANSCRIPT ===

User Question: ${message}`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            throw new Error(`Google API returned ${response.status}: ${await response.text()}`);
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";

        return NextResponse.json({ reply: text });

    } catch (error: any) {
        console.error("Chat API error:", error);
        return NextResponse.json({ error: "Failed to process chat", details: error.message }, { status: 500 });
    }
}
