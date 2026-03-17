const { GoogleGenAI } = require("@google/genai");

async function run() {
  const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY 
  });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Hello, world!"
    });
    console.log(response.text());
  } catch (err) {
    console.error("Error:", err);
  }
}

run();
