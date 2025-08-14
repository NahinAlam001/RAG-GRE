
export interface User {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
  }
  
  export interface QuizQuestion {
    questionText: string;
    options: string[];
    answer: string;
  }
  
  export interface GeneratedQuiz {
    questions: QuizQuestion[];
  }
  
  export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    isTyping?: boolean;
  }
  
  export interface PerformanceData {
    topic: string;
    score: number;
    total: number;
  }
  
  export interface PerformanceSummary {
    summary: string;
  }
