
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { SolutionResponse, Subject, Difficulty, Language } from "../types.ts";

const getApiKey = () => {
  try {
    return process.env.API_KEY || "";
  } catch {
    return "";
  }
};

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: getApiKey() });
  }

  async solveQuestion(
    question: string,
    subject: Subject,
    difficulty: Difficulty,
    language: Language,
    eli5: boolean,
    image?: string
  ): Promise<SolutionResponse> {
    const prompt = `
      You are SmartStudy Pro, an expert Indian tutor for Class 7-12 students.
      Subject: ${subject}
      Target Level: ${difficulty}
      Language: ${language}
      ELI5 (Explain Like I'm 10) Mode: ${eli5 ? 'ON' : 'OFF'}

      Problem to solve:
      ${question}

      Instructions:
      1. Provide a step-by-step clear explanation.
      2. Provide a formal "Final Answer" suitable for an Indian board exam (CBSE/ICSE/State Board).
      3. Generate 3 similar practice questions based on the core concept.
      
      Respond STRICTLY in JSON format with fields: explanation, finalAnswer, practice (array of objects with question and answer).
    `;

    const contents: any[] = [{ text: prompt }];
    if (image) {
      contents.push({
        inlineData: {
          mimeType: "image/png",
          data: image.split(",")[1],
        },
      });
    }

    const response = await this.ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: image ? { parts: contents } : contents[0].text,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: { type: Type.STRING },
            finalAnswer: { type: Type.STRING },
            practice: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  answer: { type: Type.STRING },
                },
                required: ["question", "answer"],
              },
            },
          },
          required: ["explanation", "finalAnswer", "practice"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result as SolutionResponse;
  }

  async generateSpeech(text: string): Promise<void> {
    const response = await this.ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Read this academic explanation clearly: ${text.substring(0, 500)}` }] }],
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
    if (base64Audio) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      const dataInt16 = new Int16Array(bytes.buffer);
      const buffer = audioContext.createBuffer(1, dataInt16.length, 24000);
      const channelData = buffer.getChannelData(0);
      for (let i = 0; i < dataInt16.length; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
      }

      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      source.start();
    }
  }
}

export const geminiService = new GeminiService();
