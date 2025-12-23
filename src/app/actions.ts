'use server';

import { initialPromptUnderstanding, type InitialPromptOutput } from '@/ai/flows/initial-prompt-understanding';
import { z } from 'zod';

const formSchema = z.object({
  prompt: z.string().min(1, "Prompt cannot be empty."),
});

type FormState = {
  message?: string;
  data?: InitialPromptOutput;
  error?: string;
};

export async function handlePrompt(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid prompt. Please enter a message.' };
  }

  try {
    const result = await initialPromptUnderstanding({ prompt: validatedFields.data.prompt });
    return { data: result };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    console.error('AI Action Error:', errorMessage);
    return { error: 'Failed to process prompt. The AI service may be temporarily unavailable.' };
  }
}
