import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { companyName, foundingStory, foundersBackground, mission, teamSize, milestones, values, awards, locations } = await req.json();
    if (!companyName) return NextResponse.json({ error: "Company name is required." }, { status: 400 });

    const prompt = `You are an expert brand narrative copywriter. Generate a rich, compelling About Us page for:

**Company Name:** ${companyName}
**Founding Story:** ${foundingStory || "Not specified"}
**Founders' Backgrounds:** ${foundersBackground || "Not specified"}
**Company Mission:** ${mission || "Not specified"}
**Team Size:** ${teamSize || "Not specified"}
**Company Milestones:** ${milestones || "Not specified"}
**Values:** ${values || "Not specified"}
**Awards/Recognition:** ${awards || "None specified"}
**Location(s):** ${locations || "Remote / global"}

Generate ALL of the following sections:

### FOUNDER STORY SECTION
The narrative of how/why the company was founded. Make it human and compelling.

### MISSION STATEMENT
Clear, inspiring, memorable. 1-2 sentences.

### TEAM & CULTURE DESCRIPTION
How the team works, what makes the culture special.

### COMPANY TIMELINE / MILESTONES
Key moments in the company's journey.

### VALUES BREAKDOWN
3-5 core values with 1-sentence descriptions each.

### LOCATION DESCRIPTION(S)
If physical offices: describe them evocatively.

### "WORK WITH US" CTA
Talent acquisition call-to-action.

### NARRATIVE STYLE VARIATIONS
Generate this page in 4 different narrative tones:
1. Inspiring — aspirational, motivational
2. Humble — understated, authentic
3. Bold — confident, ambitious
4. Quirky — playful, unconventional

Pick 2 for full writeup, summarize the other 2 briefly.`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.8 });
    const result = completion.choices[0]?.message?.content || "Failed to generate copy.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
