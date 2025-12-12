import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Flashcard, QuizQuestion, CourseModule } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize client only if key exists (handled in UI if missing)
const ai = new GoogleGenAI({ apiKey });

const TUTOR_MODEL = 'gemini-2.5-flash';
const GENERATOR_MODEL = 'gemini-2.5-flash';

export const generateTutorStream = async (
  history: { role: string; parts: { text: string }[] }[],
  newMessage: string
) => {
  const chat = ai.chats.create({
    model: TUTOR_MODEL,
    history: history,
    config: {
      systemInstruction: "You are Acadify, an expert AI study tutor. Your goal is to help students learn effectively. Be encouraging, clear, and concise. Use Markdown for formatting (bold, lists, code blocks) to make explanations easy to read. If the user asks for a quiz or flashcards, gently guide them to use the specific tools in the sidebar, but still answer their immediate question.",
    }
  });

  return await chat.sendMessageStream({ message: newMessage });
};

export const generateQuizQuestions = async (topic: string, difficulty: string): Promise<QuizQuestion[]> => {
  const prompt = `Generate a generic multiple-choice quiz about "${topic}" at a "${difficulty}" level. Include 5 questions.`;
  return fetchQuizFromGemini(prompt);
};

export const generateQuizFromContext = async (contextText: string, focus?: string): Promise<QuizQuestion[]> => {
  let prompt = `Analyze the following study material text and extract 5 multiple-choice questions. 
  If specific questions are already present in the text, use them or rephrase them slightly. 
  If the text contains descriptive content, generate questions based on that content.
  
  Study Material Context:
  "${contextText.slice(0, 20000)}" 
  
  `; // Slice to ensure we don't accidentally exceed limits, though flash is large.

  if (focus && focus !== 'Full Syllabus') {
    prompt += `\nFocus specifically on the section related to: "${focus}".`;
  }

  return fetchQuizFromGemini(prompt);
}

const fetchQuizFromGemini = async (prompt: string): Promise<QuizQuestion[]> => {
  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        options: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        correctAnswer: { type: Type.STRING, description: "Must be one of the strings in the options array" },
        explanation: { type: Type.STRING, description: "Brief explanation of why the answer is correct" }
      },
      required: ["question", "options", "correctAnswer", "explanation"]
    }
  };

  const response = await ai.models.generateContent({
    model: GENERATOR_MODEL,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
    }
  });

  if (!response.text) {
    throw new Error("No data returned from Gemini");
  }

  return JSON.parse(response.text) as QuizQuestion[];
}

export const generateFlashcardSet = async (topic: string): Promise<Flashcard[]> => {
  const prompt = `Create a set of 10 study flashcards for the topic: "${topic}". keep definitions concise.`;

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        front: { type: Type.STRING, description: "The term or question" },
        back: { type: Type.STRING, description: "The definition or answer" }
      },
      required: ["front", "back"]
    }
  };

  const response = await ai.models.generateContent({
    model: GENERATOR_MODEL,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
    }
  });

  if (!response.text) {
    throw new Error("No data returned from Gemini");
  }

  return JSON.parse(response.text) as Flashcard[];
};

export const generateCourseSyllabus = async (topic: string): Promise<CourseModule[]> => {
  const prompt = `Create a 4-week structured course syllabus for the subject: "${topic}". For each week, provide a title, a brief description, and a list of 3-4 specific sub-topics to cover.`;

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        week: { type: Type.INTEGER },
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        topics: { 
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["week", "title", "description", "topics"]
    }
  };

  const response = await ai.models.generateContent({
    model: GENERATOR_MODEL,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
    }
  });

  if (!response.text) {
    throw new Error("No data returned from Gemini");
  }

  return JSON.parse(response.text) as CourseModule[];
};