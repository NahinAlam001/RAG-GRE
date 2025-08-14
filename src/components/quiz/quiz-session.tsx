
'use client';

import React, { useState, useEffect } from 'react';
import type { QuizQuestion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MathJax, useMathJax } from '../mathjax-provider';

interface QuizSessionProps {
  quiz: QuizQuestion[];
  onRetake: () => void;
  topic: string;
}

export default function QuizSession({ quiz, onRetake, topic }: QuizSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const { typeset } = useMathJax();

  useEffect(() => {
    typeset();
  }, [currentQuestionIndex, typeset]);

  const currentQuestion = quiz[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / quiz.length) * 100;

  const handleSelectAnswer = (answer: string) => {
    if (feedback) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    if (selectedAnswer === currentQuestion.answer) {
      setScore(score + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      if (currentQuestionIndex < quiz.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setFeedback(null);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };
  
  if (isFinished) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <Card className="w-full max-w-xl text-center">
          <CardHeader>
            <CardTitle>Quiz Complete!</CardTitle>
            <CardDescription>Topic: {topic}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-4xl font-bold">
              You scored {score} out of {quiz.length}
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle2 /> {score} Correct
              </div>
              <div className="flex items-center gap-2 text-red-600">
                <XCircle /> {quiz.length - score} Incorrect
              </div>
            </div>
            <Button onClick={onRetake}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Take Another Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6">
        <div className="mx-auto max-w-3xl space-y-6">
            <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {quiz.length}</p>
                <Progress value={progress} />
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl font-normal leading-relaxed">
                        <MathJax content={currentQuestion.questionText} />
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <RadioGroup value={selectedAnswer ?? ''} onValueChange={handleSelectAnswer} className="space-y-4">
                    {currentQuestion.options.map((option, index) => {
                        const isSelected = selectedAnswer === option;
                        const isCorrect = currentQuestion.answer === option;
                        return (
                        <Label
                            key={index}
                            className={cn(
                            "flex items-center rounded-md border p-4 cursor-pointer transition-colors hover:bg-secondary",
                            isSelected && "ring-2 ring-primary",
                            feedback && isCorrect && 'bg-green-100 dark:bg-green-900/50 border-green-500',
                            feedback && isSelected && !isCorrect && 'bg-red-100 dark:bg-red-900/50 border-red-500'
                            )}
                        >
                            <RadioGroupItem value={option} id={`option-${index}`} className="mr-4" />
                            <MathJax content={option} />
                        </Label>
                        );
                    })}
                    </RadioGroup>
                </CardContent>
            </Card>
            <div className="flex justify-end">
            <Button onClick={handleSubmit} disabled={!selectedAnswer || !!feedback}>
              {feedback ? (feedback === 'correct' ? 'Correct!' : 'Incorrect') : 'Submit Answer'}
            </Button>
            </div>
        </div>
    </div>
  );
}
