import { GoogleGenAI, Type } from "@google/genai";
import { QuizConfig, QuizQuestion } from "../types";
import { translations } from "../translations";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-2.5-flash";

export const generateQuiz = async (config: QuizConfig): Promise<QuizQuestion[]> => {
  // Get localized topic/difficulty for better context
  const t = translations[config.language];
  const localizedTopic = t.topics[config.topic];
  const localizedDifficulty = t.difficulties[config.difficulty];

  let specialInstructions = "";
  if (config.numberOfQuestions > 30) {
     specialInstructions = `
     IMPORTANT: This is a "MEGA QUIZ" mode. You MUST generate ${config.numberOfQuestions} unique questions.
     - Cover the entire Bible: Law, History, Poetry, Prophets, Gospels, Acts, Epistles, Revelation.
     - Mix of difficulties (Easy, Medium, Hard).
     - Keep JSON compact (short explanations) to fit output limits.
     - Ensure NO duplicates.
     `;
  }

  const prompt = `
    Generate a Bible quiz with ${config.numberOfQuestions} questions.
    Topic: ${localizedTopic} (Topic ID: ${config.topic}).
    Difficulty Level: ${localizedDifficulty} (Difficulty ID: ${config.difficulty}).
    Target Language: ${config.language}.

    CRITICAL INSTRUCTION:
    All content (questions, options, explanations) MUST be written in ${config.language}. 
    Do not use English unless the selected language is 'en'.

    ${specialInstructions}
    
    Structure requirements:
    - 4 options per question.
    - 1 correct answer.
    - Brief explanation in ${config.language}.
    - Scripture reference (Book Chapter:Verse) using the book names in ${config.language}.
    - "correctAnswerIndex" must be 0, 1, 2, or 3.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        // Increase output tokens for mega quiz
        maxOutputTokens: config.numberOfQuestions > 30 ? 65000 : undefined, 
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: `The question text in ${config.language}` },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: `Array of 4 options in ${config.language}`
              },
              correctAnswerIndex: { type: Type.INTEGER, description: "Index (0-3) of correct answer" },
              explanation: { type: Type.STRING, description: `Brief explanation in ${config.language}` },
              reference: { type: Type.STRING, description: "Bible reference (e.g., John 3:16)" }
            },
            required: ["question", "options", "correctAnswerIndex", "explanation", "reference"]
          }
        }
      }
    });

    let text = response.text;
    if (!text) {
      throw new Error("No data received from Gemini.");
    }

    // Clean up markdown code blocks if present
    text = text.replace(/^```json\s*/, "").replace(/^```\s*/, "").replace(/\s*```$/, "");

    const questions = JSON.parse(text) as QuizQuestion[];
    return questions;
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw error;
  }
};

export const generateHint = async (question: string, options: string[], language: string): Promise<string> => {
  const prompt = `
    I am taking a Bible quiz.
    Question: "${question}"
    Options: ${options.join(", ")}
    
    Give me a short, subtle hint to help me find the correct answer without telling me the answer explicitly.
    Max 20 words.
    Language: ${language}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });
    return response.text || "Prega e rifletti bene sulla domanda.";
  } catch (error) {
    return "Non sono riuscito a trovare un indizio al momento.";
  }
};