
export interface AppUser {
    uid: string;
    email: string;
    displayName: string;
    photoURL: string;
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
