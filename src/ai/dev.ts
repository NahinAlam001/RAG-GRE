import { config } from 'dotenv';
config();

import '@/ai/flows/answer-gre-quant-question.ts';
import '@/ai/flows/generate-quiz-questions.ts';
import '@/ai/flows/summarize-performance.ts';
import '@/ai/flows/rag.ts';
