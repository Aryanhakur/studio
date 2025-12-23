'use server';

/**
 * @fileOverview A flow that summarizes data insights and suggests possible predictive models.
 *
 * - summarizeDataInsights - A function that handles the data summarization and model suggestion process.
 * - SummarizeDataInsightsInput - The input type for the summarizeDataInsights function.
 * - SummarizeDataInsightsOutput - The return type for the summarizeDataInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDataInsightsInputSchema = z.object({
  data: z
    .string()
    .describe('The data to analyze, as a string, for example a CSV file.'),
  description: z
    .string()
    .optional()
    .describe('An optional description of the data.'),
});
export type SummarizeDataInsightsInput = z.infer<
  typeof SummarizeDataInsightsInputSchema
>;

const SummarizeDataInsightsOutputSchema = z.object({
  summary: z.string().describe('A summary of the insights from the data.'),
  predictiveModels:
    z.string().describe('Suggested predictive models for the data.'),
});
export type SummarizeDataInsightsOutput = z.infer<
  typeof SummarizeDataInsightsOutputSchema
>;

export async function summarizeDataInsights(
  input: SummarizeDataInsightsInput
): Promise<SummarizeDataInsightsOutput> {
  return summarizeDataInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDataInsightsPrompt',
  input: {schema: SummarizeDataInsightsInputSchema},
  output: {schema: SummarizeDataInsightsOutputSchema},
  prompt: `You are an expert data scientist. You will analyze the provided data and generate a summary of insights and suggest possible predictive models that can be used with the data.

Data: {{{data}}}

Description: {{{description}}}

Summary of insights:

Suggested predictive models:
`,
});

const summarizeDataInsightsFlow = ai.defineFlow(
  {
    name: 'summarizeDataInsightsFlow',
    inputSchema: SummarizeDataInsightsInputSchema,
    outputSchema: SummarizeDataInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
