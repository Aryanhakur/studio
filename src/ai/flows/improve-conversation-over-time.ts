'use server';
/**
 * @fileOverview An AI agent to improve conversational abilities over time.
 *
 * - improveConversationOverTime - A function to enhance AI responses based on user interactions.
 * - ImproveConversationOverTimeInput - The input type for the improveConversationOverTime function.
 * - ImproveConversationOverTimeOutput - The return type for the improveConversationOverTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveConversationOverTimeInputSchema = z.object({
  interactionText: z.string().describe('The text of the user interaction.'),
  aiResponse: z.string().describe('The AI response to the user interaction.'),
});
export type ImproveConversationOverTimeInput = z.infer<
  typeof ImproveConversationOverTimeInputSchema
>;

const ImproveConversationOverTimeOutputSchema = z.object({
  feedbackAnalysis: z
    .string()
    .describe('Analysis of the user interaction and AI response.'),
  suggestedImprovements: z
    .string()
    .describe('Suggested improvements to the AI response.'),
});
export type ImproveConversationOverTimeOutput = z.infer<
  typeof ImproveConversationOverTimeOutputSchema
>;

export async function improveConversationOverTime(
  input: ImproveConversationOverTimeInput
): Promise<ImproveConversationOverTimeOutput> {
  return improveConversationOverTimeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveConversationOverTimePrompt',
  input: {schema: ImproveConversationOverTimeInputSchema},
  output: {schema: ImproveConversationOverTimeOutputSchema},
  prompt: `You are an AI conversation improver. Analyze the following user interaction and the AI response to identify areas for improvement. Provide suggestions on how the AI can provide a better response in the future.\n\nUser Interaction: {{{interactionText}}}\nAI Response: {{{aiResponse}}}\n\nAnalysis and Suggestions:`,
});

const improveConversationOverTimeFlow = ai.defineFlow(
  {
    name: 'improveConversationOverTimeFlow',
    inputSchema: ImproveConversationOverTimeInputSchema,
    outputSchema: ImproveConversationOverTimeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
