
'use client';

import React, { useState } from 'react';
import ChatPanel from '@/components/tutor/chat-panel';
import WorkspacePlaceholder from '@/components/tutor/workspace-placeholder';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MathJax } from '@/components/mathjax-provider';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

export default function TutorPage() {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="flex h-screen">
      <ChatPanel setExplanation={setExplanation} setIsLoading={setIsLoading} />
      <div className="flex-1 p-6 bg-secondary/50">
        <ScrollArea className="h-full">
          {isLoading ? (
             <Card>
                <CardContent className="p-6">
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </CardContent>
             </Card>
          ) : explanation ? (
            <Card>
                <CardContent className="p-6 prose dark:prose-invert max-w-none">
                     <MathJax content={explanation} />
                </CardContent>
            </Card>
          ) : (
            <WorkspacePlaceholder />
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
