'use server';

import {
  summarizeDataInsights,
  type SummarizeDataInsightsOutput,
} from '@/ai/flows/summarize-data-insights';
import { z } from 'zod';

const formSchema = z.object({
  data: z.string().min(1, 'Data cannot be empty.'),
  description: z.string().optional(),
});

type FormState = {
  message?: string;
  data?: SummarizeDataInsightsOutput;
  error?: string;
};

export async function handleAnalysis(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    data: formData.get('data'),
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid data. Please provide some data to analyze.' };
  }

  try {
    const result = await summarizeDataInsights({
      data: validatedFields.data.data,
      description: validatedFields.data.description,
    });
    return { data: result };
  } catch (e) {
    const errorMessage =
      e instanceof Error ? e.message : 'An unknown error occurred.';
    console.error('AI Action Error:', errorMessage);
    return {
      error:
        'Failed to process the request. The AI service may be temporarily unavailable.',
    };
  }
}
