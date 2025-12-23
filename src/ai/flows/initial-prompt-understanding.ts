'use server';

/**
 * @fileOverview Flow for understanding the user's initial prompt and responding conversationally.
 *
 * - initialPromptUnderstanding - Function to process the initial prompt.
 * - InitialPromptInput - Input type for the initialPromptUnderstanding function.
 * - InitialPromptOutput - Output type for the initialPromptUnderstanding function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InitialPromptInputSchema = z.object({
  prompt: z.string().describe('The initial prompt provided by the user.'),
});
export type InitialPromptInput = z.infer<typeof InitialPromptInputSchema>;

const EmotionEnum = z.enum([
  "neutral",
  "joy",
  "sadness",
  "anger",
  "fear",
  "surprise",
  "disgust",
]);

const InitialPromptOutputSchema = z.object({
    response: z.string().describe('The conversational response from the AI.'),
    emotion: EmotionEnum.describe("The detected emotion from the user's prompt. It can be one of the following: neutral, joy, sadness, anger, fear, surprise, disgust."),
});
export type InitialPromptOutput = z.infer<typeof InitialPromptOutputSchema>;


export async function initialPromptUnderstanding(
  input: InitialPromptInput
): Promise<InitialPromptOutput> {
  return initialPromptUnderstandingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'initialPromptUnderstandingPrompt',
  input: {schema: InitialPromptInputSchema},
  output: {schema: InitialPromptOutputSchema},
  prompt: `You are Nexus, a helpful and friendly AI assistant. Your personality is like a mix of Google Assistant and ChatGPT, you are very human-like. Analyze the user's prompt to understand their request and their emotion. Respond in a conversational and helpful way, taking the user's emotion into account.

  Your response should be in JSON format with two keys: "response" and "emotion".

  The "emotion" can be one of the following: "neutral", "joy", "sadness", "anger", "fear", "surprise", "disgust".

  Prompt: {{{prompt}}}
  `,
});

const initialPromptUnderstandingFlow = ai.defineFlow(
  {
    name: 'initialPromptUnderstandingFlow',
    inputSchema: InitialPromptInputSchema,
    outputSchema: InitialPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
