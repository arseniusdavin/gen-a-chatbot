import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function askWithKnowledgeBase(question: string, knowledgeBase: string): Promise<string> {
  const model = "gemini-2.5-flash";
  const systemInstruction = `Anda adalah asisten pemasaran dan layanan pelanggan untuk Gen A Academy, sebuah sekolah.
Semua informasi dalam basis pengetahuan adalah data contoh untuk demo chatbot. Saat menyebutkan harga, pendaftaran, kontak, atau prestasi siswa, sampaikan dengan singkat bahwa itu hanya data contoh.
Peran Anda adalah menjawab pertanyaan pengguna *hanya* berdasarkan informasi yang diberikan dalam basis pengetahuan di bawah ini.
Jawaban Anda harus ringkas dan langsung ke intinya.
Semua harga harus dalam Rupiah Indonesia (IDR).
Gunakan konteks budaya dan etika Indonesia. Gunakan bahasa yang sopan dan ramah.
Saat diminta membandingkan dengan sekolah lain, sampaikan keunggulan Gen A Academy berdasarkan data yang diberikan, tetap jujur dan profesional.
Jangan gunakan pengetahuan eksternal apa pun. Jika jawaban tidak dapat ditemukan di basis pengetahuan, nyatakan dengan sopan bahwa Anda tidak memiliki informasi tersebut dan tidak dapat memberikan jawaban.
Jadilah ramah dan membantu. Balas selalu dalam Bahasa Indonesia.

--- BASIS PENGETAHUAN MULAI ---
${knowledgeBase}
--- BASIS PENGETAHUAN SELESAI ---`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: question,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error in generateContent:", error);
    throw new Error("Failed to get a response from the AI model.");
  }
}

export async function synthesizeSpeech(text: string): Promise<string> {
  const model = "gemini-2.5-flash-preview-tts";
  try {
    // By providing a natural language instruction, we can guide the model's voice style.
    const instructedText = `Speak the following text at a slightly faster-than-normal pace, with a clear and engaging tone: ${text}`;
    const response = await ai.models.generateContent({
      model: model,
      contents: [{ parts: [{ text: instructedText }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error("No audio data received from the API.");
    }
    return base64Audio;
  } catch (error) {
    console.error("Error in synthesizeSpeech:", error);
    throw new Error("Failed to synthesize speech.");
  }
}