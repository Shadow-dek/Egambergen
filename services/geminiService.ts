
import { GoogleGenAI, Type } from "@google/genai";
import { StudyPlan, Task } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateStudyPlan = async (tasks: Task[], goal: string): Promise<StudyPlan> => {
  const taskDescription = tasks.map(t => `${t.title} (${t.subject}), deadline: ${t.deadline}, priority: ${t.priority}`).join('\n');
  
  const prompt = `Men o'quvchi/talabaman. Mening maqsadim: ${goal}. 
  Mening vazifalarim ro'yxati:
  ${taskDescription}
  
  Iltimos, men uchun bugungi kunlik optimallashtirilgan o'quv rejasini JSON formatida tuzib ber. 
  Reja quyidagi formatda bo'lishi kerak:
  {
    "dailyGoals": ["maqsad 1", "maqsad 2"],
    "schedule": [{"time": "09:00", "activity": "Vazifa nomi", "type": "study/break/review"}],
    "tips": "O'rganish bo'yicha qisqa maslahat"
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dailyGoals: { type: Type.ARRAY, items: { type: Type.STRING } },
          schedule: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                activity: { type: Type.STRING },
                type: { type: Type.STRING }
              },
              required: ["time", "activity", "type"]
            }
          },
          tips: { type: Type.STRING }
        },
        required: ["dailyGoals", "schedule", "tips"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const getAIAssistance = async (query: string, context: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Kontekst: ${context}\nSavol: ${query}`,
    config: {
      systemInstruction: "Sen tajribali akademik maslahatchisan. Talabalarga o'qishda, vaqtni boshqarishda va murakkab mavzularni tushunishda yordam berasan. Javoblaring aniq, rag'batlantiruvchi va o'zbek tilida bo'lsin."
    }
  });
  return response.text;
};
