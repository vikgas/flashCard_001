import { GoogleGenAI, Type } from "@google/genai";
import type { MultipleChoiceCardData, MatchingSetData, LessonTask } from '../types';

// Initializing the Gemini API client with the API key from environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getLanguageName = (code: string) => {
    switch(code) {
        case 'hu': return 'Hungarian';
        case 'en': return 'English';
        case 'de': return 'German';
        case 'es': return 'Spanish';
        case 'fr': return 'French';
        case 'it': return 'Italian';
        case 'la': return 'Latin';
        default: return code;
    }
}

const isRateLimitError = (error: unknown): boolean => {
    if (error instanceof Error) {
        return error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('429');
    }
    try {
        const errorString = JSON.stringify(error);
        return errorString.includes('RESOURCE_EXHAUSTED') || errorString.includes('429');
    } catch {
        return false;
    }
};

const getRateLimitErrorMessage = () => "A kérések száma elérte a korlátot. Ennek oka lehet a túl sok, gyors egymásutánban indított kérés, vagy a napi ingyenes kvóta kimerülése. Kérlek, várj egy kicsit, vagy próbáld újra később.";


export const generateMultipleChoiceCard = async (knownLanguage: string, targetLanguage: string, difficultyDescription: string, topic: string): Promise<MultipleChoiceCardData> => {
  try {
    const topicInstruction = topic.trim() ? ` The sentence must be about the following topic: "${topic.trim()}".` : '';
    const prompt = `You are a language learning assistant. Generate a simple sentence in ${getLanguageName(knownLanguage)}.${topicInstruction} Then provide one correct translation and two plausible but incorrect translations in ${getLanguageName(targetLanguage)}. The difficulty level should be ${difficultyDescription}. The options must be shuffled. Provide the output in the specified JSON format.`;

    // Fix: Using 'gemini-3-flash-preview' for basic text generation tasks
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING, description: 'The sentence in the known language.' },
                    options: { 
                        type: Type.ARRAY, 
                        items: { type: Type.STRING },
                        description: 'An array of three possible translations, one correct and two incorrect.'
                    },
                    correctAnswer: { type: Type.STRING, description: 'The correct translation.' }
                },
                required: ['question', 'options', 'correctAnswer'],
            },
        },
    });

    // Fix: Directly accessing the .text property of the response object
    const data = JSON.parse(response.text || '{}');
    return data as MultipleChoiceCardData;
  } catch (error) {
    console.error("Error generating multiple choice card:", error);
    if (isRateLimitError(error)) {
        throw new Error(getRateLimitErrorMessage());
    }
    throw new Error("Nem sikerült a feleletválasztós kártyát létrehozni.");
  }
};

export const generateMatchingSet = async (knownLanguage: string, targetLanguage: string, difficultyDescription: string, topic: string): Promise<MatchingSetData> => {
  try {
    const topicInstruction = topic.trim() ? ` The sentences must be about the following topic: "${topic.trim()}".` : '';
    const prompt = `You are a language learning assistant. Generate 5 unique, simple sentences in ${getLanguageName(knownLanguage)} and their correct translations in ${getLanguageName(targetLanguage)}.${topicInstruction} The difficulty level should be ${difficultyDescription}. Provide the output in the specified JSON format.`;

    // Fix: Using 'gemini-3-flash-preview' for basic text generation tasks
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    pairs: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                known: { type: Type.STRING },
                                target: { type: Type.STRING }
                            },
                            required: ['known', 'target']
                        }
                    }
                },
                required: ['pairs'],
            },
        },
    });

    // Fix: Directly accessing the .text property of the response object
    const data = JSON.parse(response.text || '{}');
    return data as MatchingSetData;
  } catch (error) {
    console.error("Error generating matching set:", error);
     if (isRateLimitError(error)) {
        throw new Error(getRateLimitErrorMessage());
    }
    throw new Error("Nem sikerült a párosítós feladatsort létrehozni.");
  }
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateLesson = async (
    taskCount: number,
    knownLanguage: string, 
    targetLanguage: string, 
    difficultyDescription: string, 
    topic: string
): Promise<LessonTask[]> => {
    // Process requests sequentially to avoid hitting rate limits.
    // A 1.2-second delay keeps us under 60 RPM, which is safe for the free tier.
    const DELAY_BETWEEN_REQUESTS = 1200; 

    const taskCreators: (() => Promise<LessonTask>)[] = [];

    for (let i = 0; i < taskCount; i++) {
        const taskType = Math.random() < 0.6 ? 'multipleChoice' : 'matching';
        
        if (taskType === 'multipleChoice') {
            taskCreators.push(() => 
                generateMultipleChoiceCard(knownLanguage, targetLanguage, difficultyDescription, topic)
                    .then(data => ({ type: 'multipleChoice', data }))
            );
        } else {
            taskCreators.push(() => 
                generateMatchingSet(knownLanguage, targetLanguage, difficultyDescription, topic)
                    .then(data => ({ type: 'matching', data }))
            );
        }
    }
    
    const allResults: LessonTask[] = [];
    try {
        for (let i = 0; i < taskCreators.length; i++) {
            const create = taskCreators[i];
            const result = await create();
            allResults.push(result);

            // Wait before making the next request, but not after the last one.
            if (i < taskCreators.length - 1) {
                await delay(DELAY_BETWEEN_REQUESTS);
            }
        }
        return allResults;
    } catch (error) {
        console.error("Error generating lesson:", error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error("Hiba történt a lecke összeállítása közben. Kérlek, próbáld újra.");
    }
};