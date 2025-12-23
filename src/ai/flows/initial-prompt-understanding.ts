'use server';

/**
 * @fileOverview Flow for understanding the user's initial prompt and configuring the AI.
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

const InitialPromptOutputSchema = z.object({
  understanding: z
    .string()
    .describe('A summary of the AI understanding of the user prompt.'),
  configurationSuggestions:
    z.string().describe('Suggestions for configuring the AI based on the prompt.'),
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
  prompt: `You are an AI assistant that understands user needs and provides configuration suggestions.

  Based on the following user prompt, provide a summary of your understanding and suggest configurations.

  Prompt: {{{prompt}}}

  Respond in the following format:
  Understanding: [A summary of the AI understanding of the user prompt]
  Configuration Suggestions: [Suggestions for configuring the AI based on the prompt]`,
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
