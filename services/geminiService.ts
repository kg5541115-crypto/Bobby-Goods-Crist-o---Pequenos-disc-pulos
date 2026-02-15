
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDailyBibleStory() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Crie uma micro-história bíblica infantil de 3 frases para o app Bobby Goods Cristão. O tema deve ser 'Amor ao Próximo'. Seja muito doce e simples.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            story: { type: Type.STRING },
            moral: { type: Type.STRING }
          },
          required: ["title", "story", "moral"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching daily story:", error);
    return {
      title: "O Bom Samaritano",
      story: "Havia um homem que ajudou um viajante quando ninguém mais parou. Ele cuidou das feridas dele com muito carinho. Jesus nos ensinou que devemos amar a todos!",
      moral: "Amar é cuidar de quem precisa."
    };
  }
}
