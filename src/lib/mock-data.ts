
import type { PerformanceData } from './types';

export const mockPerformanceData: PerformanceData[] = [
  { topic: 'Algebra', score: 8, total: 10 },
  { topic: 'Geometry', score: 6, total: 10 },
  { topic: 'Arithmetic', score: 9, total: 10 },
  { topic: 'Data Analysis', score: 5, total: 10 },
  { topic: 'Statistics', score: 7, total: 10 },
];

export const getMockScores = (): Record<string, number> => {
    const scores: Record<string, number> = {};
    mockPerformanceData.forEach(item => {
        scores[item.topic] = (item.score / item.total) * 100;
    });
    return scores;
};
