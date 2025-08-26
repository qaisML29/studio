'use server';
/**
 * @fileOverview Summarizes call transcripts, extracting key points, action items, and sentiment.
 *
 * - summarizeCallTranscript - A function that handles the call transcript summarization process.
 * - SummarizeCallTranscriptInput - The input type for the summarizeCallTranscript function.
 * - SummarizeCallTranscriptOutput - The return type for the summarizeCallTranscript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCallTranscriptInputSchema = z.object({
  transcript: z.string().describe('The call transcript to summarize.'),
});
export type SummarizeCallTranscriptInput = z.infer<typeof SummarizeCallTranscriptInputSchema>;

const SummarizeCallTranscriptOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the call transcript.'),
  actionItems: z.string().describe('A list of action items identified in the call.'),
  sentiment: z.string().describe('The overall sentiment of the call (e.g., positive, negative, neutral).'),
});
export type SummarizeCallTranscriptOutput = z.infer<typeof SummarizeCallTranscriptOutputSchema>;

export async function summarizeCallTranscript(input: SummarizeCallTranscriptInput): Promise<SummarizeCallTranscriptOutput> {
  return summarizeCallTranscriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCallTranscriptPrompt',
  input: {schema: SummarizeCallTranscriptInputSchema},
  output: {schema: SummarizeCallTranscriptOutputSchema},
  prompt: `You are an AI assistant specializing in summarizing call transcripts. Analyze the following transcript and extract key points, action items, and the overall sentiment of the conversation.\n\nTranscript: {{{transcript}}}\n\nProvide a concise summary, a list of action items, and the sentiment of the call.`,
});

const summarizeCallTranscriptFlow = ai.defineFlow(
  {
    name: 'summarizeCallTranscriptFlow',
    inputSchema: SummarizeCallTranscriptInputSchema,
    outputSchema: SummarizeCallTranscriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
