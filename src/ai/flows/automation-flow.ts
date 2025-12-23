'use server';

/**
 * @fileOverview A flow for handling automation tasks.
 *
 * - automationFlow - A function that handles the automation task process.
 * - AutomationFlowInput - The input type for the automationFlow function.
 * - AutomationFlowOutput - The return type for the automationFlow function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AutomationFlowInputSchema = z.object({
  prompt: z
    .string()
    .describe('The automation task prompt provided by the user.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'ai']),
        content: z.string(),
      })
    )
    .optional()
    .describe('The chat history between the user and the AI.'),
});
export type AutomationFlowInput = z.infer<typeof AutomationFlowInputSchema>;

const AutomationFlowOutputSchema = z.object({
  response: z.string().describe('The conversational response from the AI.'),
  code: z.string().optional().describe('The code to execute for the task.'),
});
export type AutomationFlowOutput = z.infer<typeof AutomationFlowOutputSchema>;

export async function automationFlow(
  input: AutomationFlowInput
): Promise<AutomationFlowOutput> {
  return automationFlowRunner(input);
}

const prompt = ai.definePrompt({
  name: 'automationFlowPrompt',
  input: { schema: AutomationFlowInputSchema },
  output: { schema: AutomationFlowOutputSchema },
  prompt: `You are Nexus, an AI assistant specializing in automation. Analyze the user's prompt to understand the automation task. Respond with a plan and generate the necessary code to perform the task.

  Your response should be in JSON format with two keys: "response" and "code".

  The "response" should be a conversational explanation of the automation plan.
  The "code" should be the code required to execute the task.

  {{#if history}}
  Here is the conversation history:
  {{#each history}}
  {{#if (eq role 'user')}}
  User: {{{content}}}
  {{else}}
  Nexus: {{{content}}}
  {{/if}}
  {{/each}}
  {{/if}}

  Current User Prompt: {{{prompt}}}
  `,
});

const automationFlowRunner = ai.defineFlow(
  {
    name: 'automationFlow',
    inputSchema: AutomationFlowInputSchema,
    outputSchema: AutomationFlowOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
