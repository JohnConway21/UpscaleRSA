import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Strip out the data:image/jpeg;base64, prefix if present
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    // Initialize the new Google Gen AI SDK
    const ai = new GoogleGenAI({ 
      apiKey: process.env.GEMINI_API_KEY 
    });

    const prompt = `
      You are an expert recycling and waste management AI for the 'Upscale' app.
      Analyze the provided image and determine exactly what the object is, and how to dispose of it.
      
      You must respond with ONLY a valid JSON object matching this schema:
      {
        "item": "A short, specific name for the object (e.g. 'PET Plastic Water Bottle', 'Cardboard Box', 'Apple Core')",
        "category": "Must be exactly one of exactly these strings: 'Recycling', 'Compost', 'E-Waste', or 'Garbage'",
        "confidence": "A percentage string representing your confidence, e.g. '95%'",
        "instructions": "1-2 sentences with concise, clear instructions on how the user should prepare and dispose of this item. e.g. 'Empty liquids and replace cap. Place in blue bin.'",
        "color": "A hex color code to represent the category. Recycling = #3b82f6 (blue), Compost = #22c55e (green), E-Waste = #f59e0b (orange), Garbage = #ef4444 (red)"
      }
      
      Do not include any markdown formatting like \`\`\`json. Return just the raw JSON string.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            prompt,
            {
                inlineData: {
                    data: base64Data,
                    mimeType: "image/jpeg"
                }
            }
        ]
    });

    const responseText = (typeof response.text === 'function' ? response.text() : response.text).trim();
    
    // Attempt to parse the resulting JSON string
    try {
      const parsedJson = JSON.parse(responseText);
      return NextResponse.json(parsedJson);
    } catch (parseError) {
      console.error("Failed to parse Gemini output as JSON:", responseText);
      return NextResponse.json({ 
        error: "AI failed to return valid JSON",
        rawOutput: responseText 
      }, { status: 500 });
    }

  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ 
      error: "Internal server error analyzing image",
      message: error.message 
    }, { status: 500 });
  }
}
