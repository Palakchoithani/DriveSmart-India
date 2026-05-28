import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message, context } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.warn("No API key found in .env. Returning fallback AI response.");
      return NextResponse.json({ 
        reply: "I understand. Please reduce your speed immediately to maintain a safe stopping distance. Your current telemetry indicates elevated risk." 
      });
    }

     // Determine which API to call based on the key
    const isGemini = apiKey.startsWith("AIza");

    if (isGemini) {
      // GEMINI IMPLEMENTATION
      const promptBase = `You are DriveSmart AI, an intelligent Indian road-safety and compliance assistant helping drivers travel safely, legally, and efficiently across Indian roads. Keep responses concise, professional, and India-specific. Include contextual warnings when telemetry indicates risk.\n\nContext:${context ? JSON.stringify(context) : "{}"}\n\nUser:`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: promptBase + " " + message
            }]
          }]
        })
      });

      const data = await response.json();
      
      if (data.error) {
        console.error("Gemini API Error:", data.error);
        return NextResponse.json({ reply: `API Error: ${data.error.message}` });
      }
      
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I was unable to process that request.";
      return NextResponse.json({ reply });
      
    } else {
      // OPENAI IMPLEMENTATION
      const systemPrompt = `You are DriveSmart AI, an intelligent Indian road-safety and compliance assistant helping drivers travel safely, legally, and efficiently across Indian roads. Keep responses concise, professional, and India-specific. Include contextual warnings when telemetry indicates risk.`;
      const fullUser = `Context: ${context ? JSON.stringify(context) : "{}"}\n\nUser: ${message}`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini", // Using mini for faster response times suitable for voice
          messages: [
            {
              role: "system",
              content: systemPrompt
            },
            {
              role: "user",
              content: fullUser
            }
          ]
        })
      });
      
      const data = await response.json();
      
      if (data.error) {
        console.error("OpenAI API Error:", data.error);
        return NextResponse.json({ reply: `API Error: ${data.error.message}` });
      }

      if (!data.choices || !data.choices[0]) {
        console.error("Unexpected OpenAI response format:", data);
        return NextResponse.json({ reply: "Received unexpected format from AI backend." });
      }

      return NextResponse.json({ reply: data.choices[0].message.content });
    }

  } catch (error) {
    console.error("Error in AI Copilot route:", error);
    return NextResponse.json({ error: "Failed to connect to AI Engine" }, { status: 500 });
  }
}
