'use server';

/**
 * @fileOverview A flow to answer GRE quantitative reasoning questions using RAG.
 *
 * - answerGreQuantQuestion - A function that answers a GRE quantitative question.
 * - AnswerGreQuantQuestionInput - The input type for the answerGreQuantQuestion function.
 * - AnswerGreQuantQuestionOutput - The return type for the answerGreQuantQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerGreQuantQuestionInputSchema = z.object({
  question: z.string().describe('The GRE quantitative reasoning question to answer.'),
  context: z.string().optional().describe('Relevant context retrieved from a vector database.'),
});
export type AnswerGreQuantQuestionInput = z.infer<typeof AnswerGreQuantQuestionInputSchema>;

const AnswerGreQuantQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the GRE quantitative reasoning question.'),
});
export type AnswerGreQuantQuestionOutput = z.infer<typeof AnswerGreQuantQuestionOutputSchema>;

export async function answerGreQuantQuestion(input: AnswerGreQuantQuestionInput): Promise<AnswerGreQuantQuestionOutput> {
  return answerGreQuantQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerGreQuantQuestionPrompt',
  input: {schema: AnswerGreQuantQuestionInputSchema},
  output: {schema: AnswerGreQuantQuestionOutputSchema},
  prompt: `You are a GRE quantitative reasoning tutor. Your goal is to provide clear and concise explanations to students so that they may understand the underlying concepts and improve their problem-solving skills.

  Answer the following question: {{{question}}}

  Use the following context if relevant:
  {{#if context}}
  {{{context}}}
  {{else}}
  No context provided.
  {{/if}}
  `,
});

const answerGreQuantQuestionFlow = ai.defineFlow(
  {
    name: 'answerGreQuantQuestionFlow',
    inputSchema: AnswerGreQuantQuestionInputSchema,
    outputSchema: AnswerGreQuantQuestionOutputSchema,
  },
  async input => {
    // TODO: Implement RAG to retrieve context from uploaded documents.
    const {output} = await prompt(input);
    return output!;
  }
);
