
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, BookCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import type { ChatMessage } from '@/lib/types';
import { answerGreQuantQuestion } from '@/ai/flows/answer-gre-quant-question';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';

interface ChatPanelProps {
  setExplanation: (explanation: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export default function ChatPanel({ setExplanation, setIsLoading }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: "Hello! I'm QuantSage. How can I help you with your GRE Quant prep today?" }
  ]);
  const [input, setInput] = useState('');
  const [useDocuments, setUseDocuments] = useState(false);
  const { appUser } = useAuth();
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setExplanation(null);

    try {
      const questionInput = {
        question: input,
        context: '',
      }
      if (useDocuments) {
        // TODO: Implement RAG to retrieve context from uploaded documents.
        questionInput.context = "The primary colors are red, blue, and yellow. Mixing red and yellow makes orange. There are 360 degrees in a circle.";
      }
      const result = await answerGreQuantQuestion(questionInput);
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.answer,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setExplanation(result.answer);
    } catch (error) {
      console.error('Error getting answer:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get an answer from the AI tutor.',
      });
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'system',
        content: "Sorry, I encountered an error. Please try again.",
      }
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        // @ts-ignore
        scrollAreaRef.current.scrollTo(0, scrollAreaRef.current.scrollHeight);
    }
  }, [messages])

  return (
    <div className="flex h-full w-full max-w-md flex-col border-r bg-card">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Tutor Chat
        </h2>
        <p className="text-sm text-muted-foreground">Ask any GRE Quant question.</p>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message) => (
            <div key={message.id} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : 'justify-start')}>
              {message.role !== 'user' && (
                 <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                        <Sparkles className="h-5 w-5" />
                    </AvatarFallback>
                </Avatar>
              )}
              <div className={cn("max-w-xs rounded-lg px-4 py-2 text-sm", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                <p>{message.role === 'assistant' ? 'See explanation in workspace.' : message.content}</p>
                 {message.role === 'system' && <p className="text-destructive-foreground">{message.content}</p>}
              </div>
              {message.role === 'user' && appUser && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={appUser.photoURL ?? ''} />
                  <AvatarFallback>{getInitials(appUser.displayName)}</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="border-t p-4 space-y-4">
        <div className="flex items-center space-x-2">
            <Switch id="use-documents" checked={useDocuments} onCheckedChange={setUseDocuments} />
            <Label htmlFor="use-documents" className="flex items-center gap-2">
                <BookCheck className="h-4 w-4" />
                Use My Documents
            </Label>
        </div>
        <form onSubmit={handleSendMessage} className="relative">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question here..."
            className="pr-16 resize-none"
            rows={2}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                }
            }}
          />
          <Button type="submit" size="icon" className="absolute bottom-2.5 right-2.5">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
