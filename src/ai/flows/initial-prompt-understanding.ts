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

const InitialPromptOutputSchema = z.string().describe('The conversational response from the AI.');
export type InitialPromptOutput = z.infer<typeof InitialPromptOutputSchema>;

export async function initialPromptUnderstanding(
  input: InitialPromptInput
): Promise<InitialPromptOutput> {
  return initialPromptUnderstandingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'initialPromptUnderstandingPrompt',
  input: {schema: InitialPromptInputSchema},
  output: {format: 'text'},
  prompt: `You are Nexus, a helpful AI assistant. Respond to the user's prompt in a conversational and helpful way.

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
    const response = await prompt(input);
    return response.text;
  }
);
