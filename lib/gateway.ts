import { createGroq } from "@ai-sdk/groq";

// Use Groq provider directly
const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY || process.env.AI_GATEWAY_API_KEY,
});

export const gateway = (modelId: string) => {
  // Remove the 'groq/' prefix if present
  const cleanModelId = modelId.replace('groq/', '');
  return groq(cleanModelId);
};
