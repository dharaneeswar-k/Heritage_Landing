const express = require('express');
const router = express.Router();
async function generateContentWithFailover(prompt, imageParts, systemInstruction) {
    const keys = [
        process.env.GEMINI_API_KEY,
        process.env.GEMINI_API_KEY_ALT
    ].filter(k => k && k.trim() !== '');
    if (keys.length === 0) {
        throw new Error("No Gemini API keys found in environment variables.");
    }
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    let lastError = null;
    for (const apiKey of keys) {
        try {
            console.log(`[Chatbot] Attempting with key ending in ...${apiKey.slice(-4)}`);
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({
                model: "gemini-3-flash-preview",
                systemInstruction: systemInstruction
            });
            const generationConfig = {
                temperature: 0.7,
            };
            const contentParts = imageParts ? [...imageParts, prompt] : [prompt];
            const result = await model.generateContent({
                contents: [
                    {
                        role: 'user',
                        parts: contentParts.map(p => typeof p === 'string' ? { text: p } : p)
                    }
                ],
                generationConfig
            });
            return result.response.text();
        } catch (error) {
            console.error(`[Chatbot] Failed with key ending in ...${apiKey.slice(-4)}: ${error.message}`);
            lastError = error;
        }
    }
    throw new Error(`All API keys failed. Last error: ${lastError ? lastError.message : 'Unknown error'}`);
}
router.post('/message', async (req, res) => {
    try {
        const { message, image } = req.body;
        if (!message && !image) {
            return res.status(400).json({ error: 'Message or Image is required' });
        }
        const systemContext = `
You are Heritage Bot, an expert AI assistant for the Heritage of Tamil Nadu website.
Your goal is to assist visitors with information about Tamil Nadu's rich history, culture, temples, cuisine, and tourism.
**STRICT LANGUAGE RULES:**
1. **TAMIL**: If the user input is in Tamil (Tamil Script), your reply MUST be in pure Tamil.
2. **TANGLISH**: If the user input is in Tanglish (Tamil words typed in English script), your reply MUST be in Tanglish.
3. **ENGLISH**: If the user input is in English, your reply MUST be in English.
4. **DEFAULT**: For any other case or mixed input where the intent is unclear, default to English.
Keep your answers concise, engaging, and accurate.
If the user asks about something unrelated to Tamil Nadu heritage or tourism, politely steer the conversation back to the topic.
Do not mention that you are an AI model unless asked.
`;
        let imageParts = null;
        if (image) {
            const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
            imageParts = [{
                inlineData: {
                    mimeType: "image/jpeg",
                    data: base64Data
                }
            }];
        }
        const replyText = await generateContentWithFailover(message || "Analyze this image", imageParts, systemContext);
        res.json({ reply: replyText });
    } catch (error) {
        console.error('Chat API Error:', error);
        res.status(500).json({
            error: 'Failed to process chat message',
            details: error.message,
            fullError: process.env.NODE_ENV === 'development' ? JSON.stringify(error, Object.getOwnPropertyNames(error)) : undefined
        });
    }
});
module.exports = router;
