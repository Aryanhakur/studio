'use server';

import {
  automationFlow,
  type AutomationFlowOutput,
} from '@/ai/flows/automation-flow';
import { z } from 'zod';

const formSchema = z.object({
  prompt: z.string().min(1, 'Prompt cannot be empty.'),
  history: z.string().optional(),
});

type FormState = {
  message?: string;
  data?: AutomationFlowOutput;
  error?: string;
};

export async function handleAutomationPrompt(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    prompt: formData.get('prompt'),
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid prompt. Please enter a message.' };
  }

  try {
    const history = validatedFields.data.history
      ? JSON.parse(validatedFields.data.history)
      : [];
    const result = await automationFlow({
      prompt: validatedFields.data.prompt,
      history,
    });
    return { data: result };
  } catch (e) {
    const errorMessage =
      e instanceof Error ? e.message : 'An unknown error occurred.';
    console.error('AI Action Error:', errorMessage);
    return {
      error:
        'Failed to process prompt. The AI service may be temporarily unavailable.',
    };
  }
}
