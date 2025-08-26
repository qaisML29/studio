// Use server directive needed so that it can be used by React.
'use server';

/**
 * @fileOverview Generates follow-up reminders based on call transcripts or summaries.
 *
 * - generateFollowUpReminders - A function that generates follow-up reminders.
 * - GenerateFollowUpRemindersInput - The input type for the generateFollowUpReminders function.
 * - GenerateFollowUpRemindersOutput - The output type for the generateFollowUpReminders function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFollowUpRemindersInputSchema = z.object({
  transcriptOrSummary: z
    .string()
    .describe('The call transcript or summary to generate reminders from.'),
});
export type GenerateFollowUpRemindersInput = z.infer<typeof GenerateFollowUpRemindersInputSchema>;

const GenerateFollowUpRemindersOutputSchema = z.object({
  reminders: z.array(
    z.object({
      content: z.string().describe('The content of the reminder.'),
      frequency: z.string().describe('The suggested frequency for the reminder (e.g., daily, weekly).'),
    })
  ).describe('The generated follow-up reminders.'),
});
export type GenerateFollowUpRemindersOutput = z.infer<typeof GenerateFollowUpRemindersOutputSchema>;

export async function generateFollowUpReminders(
  input: GenerateFollowUpRemindersInput
): Promise<GenerateFollowUpRemindersOutput> {
  return generateFollowUpRemindersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFollowUpRemindersPrompt',
  input: {schema: GenerateFollowUpRemindersInputSchema},
  output: {schema: GenerateFollowUpRemindersOutputSchema},
  prompt: `You are an AI assistant helping to generate follow-up reminders based on call transcripts or summaries.

  Based on the following transcript or summary, generate a list of follow-up reminders with suggested frequency and content.
  If there are no clear action items or if follow-up is deemed unnecessary based on the information provided, return an empty list of reminders.

  Transcript/Summary: {{{transcriptOrSummary}}}
  `,
});

const generateFollowUpRemindersFlow = ai.defineFlow(
  {
    name: 'generateFollowUpRemindersFlow',
    inputSchema: GenerateFollowUpRemindersInputSchema,
    outputSchema: GenerateFollowUpRemindersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
