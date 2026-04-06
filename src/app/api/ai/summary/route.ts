import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const apiKey = process.env.GEMINI_API;
        if (!apiKey) {
            return NextResponse.json({ error: "Gemini API key is not configured." }, { status: 500 });
        }

        const { transcript } = await req.json();

        if (!transcript) {
            return NextResponse.json({ error: "Transcript is required." }, { status: 400 });
        }

        const fullPrompt = `Analyze the provided meeting transcript and return a structured summary.
Ensure you pull out the most important strategic decisions, summarize the background context, and list actionable next steps precisely.

You must respond ONLY with a raw, valid JSON object following exactly this schema:
{
  "executiveSummary": ["Paragraph 1", "Paragraph 2"],
  "decisions": ["Decision 1", "Decision 2"],
  "actionItems": [
    { "task": "Task name", "assignee": "Name or Unassigned", "dueDate": "Date or Unknown" }
  ]
}

No other text, no markdown blocks. Just the JSON object.

Context (Meeting Transcript):
${transcript}`;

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
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
        
        let cleanedText = responseText.trim();
        if (cleanedText.startsWith("\`\`\`json")) {
            cleanedText = cleanedText.replace(/^\`\`\`json/, "").replace(/\`\`\`$/, "").trim();
        } else if (cleanedText.startsWith("\`\`\`")) {
            cleanedText = cleanedText.replace(/^\`\`\`/, "").replace(/\`\`\`$/, "").trim();
        }
        
        const summaryData = JSON.parse(cleanedText);

        return NextResponse.json(summaryData);
    } catch (error) {
        console.error("Error in AI Summary:", error);
        return NextResponse.json({ error: "Failed to generate AI summary." }, { status: 500 });
    }
}
