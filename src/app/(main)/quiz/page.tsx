
'use client';

import React, { useState } from 'react';
import { generateQuizQuestions } from '@/ai/flows/generate-quiz-questions';
import type { GeneratedQuiz, QuizQuestion } from '@/lib/types';
import QuizSession from '@/components/quiz/quiz-session';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Loader2, BookCheck } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const quizFormSchema = z.object({
  topic: z.string({ required_error: 'Please select a topic.' }),
  difficulty: z.string({ required_error: 'Please select a difficulty.' }),
  numberOfQuestions: z.coerce.number().min(1).max(10),
  useDocuments: z.boolean(),
});

const topics = ['Algebra', 'Arithmetic', 'Geometry', 'Data Analysis'];
const difficulties = ['Easy', 'Medium', 'Hard'];

export default function QuizPage() {
  const [quiz, setQuiz] = useState<GeneratedQuiz | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof quizFormSchema>>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: {
      topic: 'Algebra',
      difficulty: 'Easy',
      numberOfQuestions: 5,
      useDocuments: false,
    },
  });

  const onSubmit = async (values: z.infer<typeof quizFormSchema>) => {
    setIsGenerating(true);
    setQuiz(null);
    try {
      const input = { ...values, context: '' };
      if (values.useDocuments) {
        // TODO: Replace with actual retrieved context from Vector DB
        input.context = "The primary colors are red, blue, and yellow. Mixing red and yellow makes orange. There are 360 degrees in a circle.";
      }
      const generatedQuiz = await generateQuizQuestions(input);
      setQuiz(generatedQuiz);
    } catch (error) {
      console.error('Failed to generate quiz:', error);
      toast({
        variant: 'destructive',
        title: 'Quiz Generation Failed',
        description: 'There was an error generating the quiz. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRetake = () => {
    setQuiz(null);
    form.reset();
  };

  if (quiz) {
    return <QuizSession quiz={quiz.questions} onRetake={handleRetake} topic={form.getValues('topic')} />;
  }

  return (
    <div className="p-6">
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Create a New Quiz</CardTitle>
            <CardDescription>Customize your practice session to focus on specific areas.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topic</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a topic" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {topics.map((topic) => (
                            <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="difficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Difficulty</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a difficulty" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {difficulties.map((difficulty) => (
                            <SelectItem key={difficulty} value={difficulty}>{difficulty}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="numberOfQuestions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Questions</FormLabel>
                      <RadioGroup
                        onValueChange={(val) => field.onChange(parseInt(val))}
                        defaultValue={String(field.value)}
                        className="flex gap-4"
                      >
                        {[3, 5, 10].map(num => (
                             <FormItem key={num} className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                    <RadioGroupItem value={String(num)} id={`num-${num}`} />
                                </FormControl>
                                <FormLabel htmlFor={`num-${num}`} className="font-normal">{num}</FormLabel>
                             </FormItem>
                        ))}
                      </RadioGroup>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="useDocuments"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base flex items-center gap-2">
                           <BookCheck />
                           Use My Documents
                        </FormLabel>
                        <p className="text-sm text-muted-foreground">
                            Generate questions based on your uploaded PDFs.
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isGenerating} className="w-full">
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Quiz...
                    </>
                  ) : (
                    'Start Quiz'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
