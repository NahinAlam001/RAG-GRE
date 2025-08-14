'use server';

/**
 * @fileOverview Summarizes a user's quiz performance across different topics.
 *
 * - summarizePerformance - A function that takes user scores and returns a summary of their performance.
 * - SummarizePerformanceInput - The input type for the summarizePerformance function.
 * - SummarizePerformanceOutput - The return type for the summarizePerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePerformanceInputSchema = z.object({
  scores: z.record(z.number()).describe('A record of topic names to scores.'),
});
export type SummarizePerformanceInput = z.infer<typeof SummarizePerformanceInputSchema>;

const SummarizePerformanceOutputSchema = z.object({
  summary: z.string().describe('A summary of the user\'s quiz performance across different topics.'),
});
export type SummarizePerformanceOutput = z.infer<typeof SummarizePerformanceOutputSchema>;

export async function summarizePerformance(input: SummarizePerformanceInput): Promise<SummarizePerformanceOutput> {
  return summarizePerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePerformancePrompt',
  input: {schema: SummarizePerformanceInputSchema},
  output: {schema: SummarizePerformanceOutputSchema},
  prompt: `You are an AI that summarizes a student\'s quiz performance across different topics, to help them identify strengths and weaknesses.

  Here are the student\'s scores, as a record of topic names to scores:
  {{#each (keys scores)}}
    - {{this}}: {{lookup ../scores this}}
  {{/each}}

  Based on these scores, provide a concise summary of the student\'s strengths and weaknesses, and suggest areas for improvement.
  `,
});

const summarizePerformanceFlow = ai.defineFlow(
  {
    name: 'summarizePerformanceFlow',
    inputSchema: SummarizePerformanceInputSchema,
    outputSchema: SummarizePerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
