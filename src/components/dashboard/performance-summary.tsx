
'use client';

import { useEffect, useState } from 'react';
import { summarizePerformance } from '@/ai/flows/summarize-performance';
import { getMockScores } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { PerformanceSummary } from '@/lib/types';

export default function PerformanceSummary() {
  const [summary, setSummary] = useState<PerformanceSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const scores = getMockScores();
        const result = await summarizePerformance({ scores });
        setSummary(result);
      } catch (error) {
        console.error('Failed to get performance summary:', error);
        toast({
            variant: 'destructive',
            title: 'Failed to load summary',
            description: 'Could not fetch AI-powered performance insights.'
        })
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-primary" />
            AI-Powered Insights
        </CardTitle>
        <CardDescription>A summary of your strengths and weaknesses.</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
            {summary?.summary || "No summary available."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
