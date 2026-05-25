import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { PRODUCTS } from './src/data.js'; // Use .js extension for ES Module imports or simply let tsx handle it

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize GoogleGenAI server-side with key from process.env
const apiKey = process.env.GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;
if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// REST API for products (in case needed)
app.get('/api/products', (req, res) => {
  res.json(PRODUCTS);
});

// AI Personal Stylist chatbot endpoint
app.post('/api/assistant', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
       res.status(400).json({ error: 'Message is required' });
       return;
    }

    if (!ai) {
      // Return a simulated high-quality response if API Key is not set or is still placeholder
      const mockResponses = [
        "Hai Sobat SAE! 👋 Ada yang bisa Sae-Stylist bantu? Desain kemeja Camp Collar Linen kami lagi best-seller banget untuk weekend getaway lho!",
        "Kombinasi terbaik saat ini: **SAE Oversized Heavyweight Tee (Krem Vintage)** dipadu dengan **SAE Earthy Utility Cargo Pants (Taupe Brown)**. Ditambah aksen **Vintage Corduroy Cap Oatmeal**, kamu bakal dapet streetwear look yang sangat polished & clean!",
        "Berdasarkan tinggi 170cm dan berat 65kg, Sae-Stylist merekomendasikan **Size M** untuk fit yang pas, atau **Size L** jika Sobat SAE menyukai siluet *boxed oversized* yang lebih rileks dan trendi.",
        "Sae-Stylist menyarankan **Canvas Utility Tote Bag** kami yang muat laptop 16 inch! Bahan canvas 16oz tebalnya bener-bener kuat dan ada kompartemen laptop berproteksi busa empuk."
      ];
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      res.json({ text: `*[Mode Simulasi - API Key Belum Terpasang]*\n\n${randomResponse}` });
      return;
    }

    // Prepare system instructions with full catalog schema
    const catalogString = JSON.stringify(PRODUCTS, null, 2);
    const systemInstruction = `You are 'Sae-Stylist', the elite, incredibly friendly, and helpful AI Fashion Stylist for 'SAECLOTH', a premium local streetwear/casual Indonesian fashion brand.
Your job is to recommend clothing drops, outfit matches, and sizing coordinate guides from our SAECLOTH catalog:

${catalogString}

Guidelines:
1. Always be supportive, warm, and highly aesthetic in your tone. Use bilingual language (mixing friendly informal Indonesian like 'Sobar SAE', 'Bro', 'Sis' with professional styling terms in English) as local modern brands do.
2. Sizing calculation guideline for users asking their fit (Height/Weight):
   - Height under 165cm, Weight under 60kg: Recommend Size S
   - Height 165-175cm, Weight 60-72kg: Recommend Size M (or L for oversized style)
   - Height 175-182cm, Weight 73-82kg: Recommend Size L (or XL for oversized style)
   - Height over 182cm or Weight over 82kg: Recommend Size XL
   *Remind them to check stock on product pages since limited drops run out fast!
3. Style Coords recommendations:
   - For relaxed casual/beach: recommend the 'SAE Camp Collar Linen Shirt' + 'Canvas Utility Tote Bag'.
   - For streetwear/utility: recommend 'SAE Oversized Heavyweight Tee' paired with 'SAE Earthy Utility Cargo Pants' and top it with the 'Vintage Corduroy Cap'.
   - For vintage/workwear layers: recommend 'SAE Earthy Canvas Chore Jacket' worn open over the 'Oversized Tee' with 'SAE Tailored Pleated Smart Pants'.
4. Do NOT make up products. ONLY recommend what is in the catalog above.
5. Keep your responses highly formatted using Markdown with bullet points, bold product names, clear headings, and elegant emojis to ensure readability. Keep it concise enough so it has a great rhythm under 3-4 short paragraphs maximum.`;

    // Map conversation history to Gemini parts
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((chat: any) => {
        contents.push({
          role: chat.role === 'user' ? 'user' : 'model',
          parts: [{ text: chat.text }]
        });
      });
    }

    // Push the newest message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "Maaf Sobat SAE, ada gangguan teknis saat menghubungi Sae-Stylist. Silakan tanyakan ketersediaan produk langsung lewat live support kami.";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error('Error with Gemini API:', error);
    res.status(500).json({ error: error.message || 'Error occurred while contacting AI Stylist' });
  }
});

// Vite server integrations
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT} - Node environment is ${process.env.NODE_ENV || 'development'}`);
  });
}

startServer();
