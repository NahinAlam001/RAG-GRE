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
import {pdfRetriever} from './rag';
import {Document} from 'genkit/experimental';

const AnswerGreQuantQuestionInputSchema = z.object({
  question: z.string().describe('The GRE quantitative reasoning question to answer.'),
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
  input: {schema: z.object({
    question: z.string(),
    context: z.string(),
  })},
  output: {schema: AnswerGreQuantQuestionOutputSchema},
  prompt: `You are a GRE quantitative reasoning tutor. Your goal is to provide clear and concise explanations to students so that they may understand the underlying concepts and improve their problem-solving skills.

  Answer the following question: {{{question}}}

  Use the following context from the GRE formula book to help answer the question:
  {{{context}}}
  `,
});

const answerGreQuantQuestionFlow = ai.defineFlow(
  {
    name: 'answerGreQuantQuestionFlow',
    inputSchema: AnswerGreQuantQuestionInputSchema,
    outputSchema: AnswerGreQuantQuestionOutputSchema,
  },
  async (input) => {
    const docs = await pdfRetriever.run(input.question);
    
    const context = docs.map(doc => doc.content[0].text).join('\n');

    const {output} = await prompt({
        question: input.question,
        context: context,
    });
    return output!;
  }
);
