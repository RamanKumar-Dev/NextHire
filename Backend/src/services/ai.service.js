const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

async function invokeGeminiAI() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: "What is the capital of France?",
        });

        console.log("Gemini AI Response:", response.text);
        return response.text;

    } catch (error) {
        console.error("Gemini API Error:", error);
        throw error;
    }
}

module.exports = invokeGeminiAI;
