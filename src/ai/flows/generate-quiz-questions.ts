'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating quiz questions based on a specified topic and difficulty level.
 *
 * - generateQuizQuestions - A function that generates a quiz based on the topic and difficulty specified.
 * - GenerateQuizQuestionsInput - The input type for the generateQuizQuestions function.
 * - GenerateQuizQuestionsOutput - The return type for the generateQuizQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizQuestionsInputSchema = z.object({
  topic: z.string().describe('The topic of the quiz questions.'),
  difficulty: z.string().describe('The difficulty level of the quiz questions (e.g., easy, medium, hard).'),
  numberOfQuestions: z.number().describe('The number of questions to generate for the quiz.'),
  context: z.string().optional().describe('The context from user documents to generate questions from.'),
});
export type GenerateQuizQuestionsInput = z.infer<typeof GenerateQuizQuestionsInputSchema>;

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      questionText: z.string().describe('The text of the quiz question.'),
      answer: z.string().describe('The correct answer to the quiz question.'),
      options: z.array(z.string()).describe('The possible answer options for the quiz question.'),
    })
  ).describe('An array of quiz questions.'),
});
export type GenerateQuizQuestionsOutput = z.infer<typeof GenerateQuizQuestionsOutputSchema>;

export async function generateQuizQuestions(input: GenerateQuizQuestionsInput): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: {schema: GenerateQuizQuestionsInputSchema},
  output: {schema: GenerateQuizQuestionsOutputSchema},
  prompt: `You are a GRE quant tutor, and will generate quiz questions.

The user will specify a topic, difficulty, and the number of questions they want.

Topic: {{{topic}}}
Difficulty: {{{difficulty}}}
Number of Questions: {{{numberOfQuestions}}}

{{#if context}}
Generate the quiz questions *only* from the following context:
---
{{{context}}}
---
{{else}}
Generate the quiz questions from your general knowledge.
{{/if}}

Each question should have a questionText, answer, and options field.
`,
});

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
