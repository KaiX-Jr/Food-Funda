import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, history, activeView } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const systemInstruction = `You are FoodFunda AI Assistant, an expert, helpful, and friendly AI guide for FoodFunda — an institutional food waste management, kitchen analytics, and community surplus redistribution ecosystem. Current view: "${activeView || 'solution'}". Keep answers concise, clear, and encouraging.`;

        const contents: any[] = [];
        if (Array.isArray(history)) {
          history.forEach((item: any) => {
            if (item.sender === 'user') contents.push({ role: 'user', parts: [{ text: item.text }] });
            else if (item.sender === 'bot') contents.push({ role: 'model', parts: [{ text: item.text }] });
          });
        }
        contents.push({ role: 'user', parts: [{ text: message }] });

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents,
          config: { systemInstruction, temperature: 0.7, maxOutputTokens: 600 },
        });

        const reply = response.text || "I'm here to help you navigate FoodFunda!";
        return res.status(200).json({ success: true, reply });
      } catch (genErr) {
        console.warn('Vercel Gemini API error:', genErr);
      }
    }

    // Contextual Fallback
    const lowerMsg = message.toLowerCase();
    let reply = "I'm your FoodFunda AI Guide! How can I help you optimize kitchen operations or rescue surplus food today?";

    if (lowerMsg.includes("scan") || lowerMsg.includes("prep") || lowerMsg.includes("kitchen")) {
      reply = "To scan food or kitchen prep:\n\n1. Go to **Kitchen Operations** from the top header.\n2. Click **'Scan Prep / Waste'**.\n3. Upload a photo or capture a live camera shot of the food tray.\n4. FoodFunda's AI will estimate excess volume in kg and recommend immediate scaling actions.";
    } else if (lowerMsg.includes("ngo") || lowerMsg.includes("partner") || lowerMsg.includes("bank")) {
      reply = "To connect with NGO Partners:\n\n1. Visit the **Partners Directory** to view verified local hunger relief agencies.\n2. Filter agencies by distance or rescue capacity.\n3. Check out the **Community Rescue Feed** to view live surplus listings.";
    } else if (lowerMsg.includes("analytic") || lowerMsg.includes("co2") || lowerMsg.includes("carbon")) {
      reply = "In the **Analytics Hub**, you can track:\n\n• Total Rescued Food Volume (Tons)\n• Environmental CO2e Avoided (MT)\n• Budget Recovered from Overprep Prevention\n• **Cloud SQL ML Image DB**: Inspect raw vision scans and training predictions!";
    }

    return res.status(200).json({ success: true, reply });
  } catch (err: any) {
    return res.status(500).json({ error: 'Serverless execution error', details: err?.message });
  }
}
