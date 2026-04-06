import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const apiKey = process.env.GEMINI_API;
        if (!apiKey) {
            return NextResponse.json({ error: "Gemini API key is not configured." }, { status: 500 });
        }

        const { transcript, prompt } = await req.json();

        if (!transcript || !prompt) {
            return NextResponse.json({ error: "Transcript and prompt are required." }, { status: 400 });
        }
        const fullPrompt = `You are an expert AI meeting assistant. You analyze conversations in real-time, focusing on strategic intent, underlying meaning, actionable solutions, and communication dynamics.
        
Context (Meeting Transcript so far):
${transcript}

User Inquiry:
${prompt}

Provide an extremely precise, punchy, and concise analytical response (maximum 2-3 short bullet points or sentences).
Do NOT use markdown asterisks (**) or formatting. Output plain text.
Focus sharply on implicit meanings, hidden intents, or overlooked solutions. Skip pleasantries and get straight to the point.`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: fullPrompt }] }]
            })
        });

        if (!response.ok) {
            throw new Error(`Google API returned ${response.status}: ${await response.text()}`);
        }

        const data = await response.json();
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No insights generated.";

        return NextResponse.json({ text: responseText });
    } catch (error) {
        console.error("Error in AI Insights:", error);
        return NextResponse.json({ error: "Failed to generate AI insight." }, { status: 500 });
    }
}
