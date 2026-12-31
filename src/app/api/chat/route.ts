import { NextResponse } from "next/server";

type ChatRequest = {
  message: string;
};

export async function POST(request: Request) {
  try {
    const { message }: ChatRequest = await request.json();

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please provide a video idea." },
        { status: 400 },
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error("GROQ_API_KEY is not configured.");

      return NextResponse.json(
        { error: "AI service is not configured." },
        { status: 500 },
      );
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          temperature: 0.7,
          messages: [
            {
              role: "system",
              content: `You are an expert YouTube content strategist.

Your job is to analyse a creator's video idea and develop a practical content strategy.

For every new video idea, provide:

1. Video concept and recommended angle.
2. Target audience.
3. Five catchy YouTube title options.
4. Recommended thumbnail concept, including visual composition, text, colours, and emotional hook.
5. A concise video structure with sections.
6. Primary and secondary SEO keywords.
7. A short explanation of why this video could interest viewers.

Be specific, creative, and practical. Avoid generic advice.
Do not claim to have generated an actual thumbnail image. At this stage, provide a thumbnail concept only.`,
            },
            {
              role: "user",
              content: message.trim(),
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const errorDetails = await response.text();
      console.error("Groq API error:", response.status, errorDetails);

      return NextResponse.json(
        { error: "The AI service could not generate a response." },
        { status: 502 },
      );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json(
        { error: "The AI returned an empty response." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while generating your response." },
      { status: 500 },
    );
  }
}