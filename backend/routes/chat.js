const express = require('express');
const router = express.Router();
router.post('/message', async (req, res) => {
    try {
        const { message, image } = req.body; 
        if (!message && !image) {
            return res.status(400).json({ error: 'Message or Image is required' });
        }
        const { GoogleGenAI } = await import('@google/genai');
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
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
        const fullPrompt = `${systemContext}\n\nUser: ${message || "Analyze this image"}\nBot:`;
        let contentParts = [{ text: fullPrompt }];
        if (image) {
            const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
            contentParts.push({
                inlineData: {
                    mimeType: "image/jpeg",
                    data: base64Data
                }
            });
        }
        const response = await ai.models.generateContent({
            model: "gemini-flash-latest", 
            contents: [{ role: 'user', parts: contentParts }],
            config: {
                temperature: 0.7,
            }
        });
        let replyText = "";
        if (typeof response.text === 'function') {
            replyText = response.text();
        } else if (response.text) {
            replyText = response.text;
        } else if (response.candidates && response.candidates[0].content.parts[0].text) {
            replyText = response.candidates[0].content.parts[0].text;
        }
        if (!replyText) {
            console.error("Gemini Response structure unexpected:", JSON.stringify(response, null, 2));
            throw new Error("Empty response from AI");
        }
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
