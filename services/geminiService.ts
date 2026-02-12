
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSportsVideo = async (videoBase64: string, mimeType: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            text: `วิเคราะห์วิดีโอนี้ โดยประเมิน 5 ด้านตามเกณฑ์ระดับมัธยมศึกษา:
            1. ท่าทาง (Posture)
            2. เทคนิค (Technique)
            3. ความคล่องแคล่ว (Agility)
            4. ความสม่ำเสมอ (Consistency)
            5. ประสิทธิภาพ (Efficiency)
            
            ให้คะแนนเต็มด้านละ 10 คะแนน (รวม 50) 
            โปรดตอบกลับในรูปแบบ JSON ภาษาไทยที่มีโครงสร้างดังนี้:
            {
              "totalScore": number (คะแนนรวมจาก 50),
              "averageScore": number (คะแนนเฉลี่ยจาก 10),
              "strengths": string (จุดเด่นที่สังเกตได้),
              "improvements": string (จุดที่ควรปรับปรุง),
              "comments": string (คำแนะนำเพิ่มเติม),
              "scores": {
                "posture": number,
                "technique": number,
                "agility": number,
                "consistency": number,
                "efficiency": number
              }
            }`
          },
          {
            inlineData: {
              mimeType: mimeType,
              data: videoBase64
            }
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalScore: { type: Type.NUMBER },
            averageScore: { type: Type.NUMBER },
            strengths: { type: Type.STRING },
            improvements: { type: Type.STRING },
            comments: { type: Type.STRING },
            scores: {
              type: Type.OBJECT,
              properties: {
                posture: { type: Type.NUMBER },
                technique: { type: Type.NUMBER },
                agility: { type: Type.NUMBER },
                consistency: { type: Type.NUMBER },
                efficiency: { type: Type.NUMBER }
              },
              required: ["posture", "technique", "agility", "consistency", "efficiency"]
            }
          },
          required: ["totalScore", "averageScore", "strengths", "improvements", "comments", "scores"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
