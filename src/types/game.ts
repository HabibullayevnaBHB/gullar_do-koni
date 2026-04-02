export type GameCategory = 'logic' | 'math' | 'colors' | 'memory';
export type GameDifficulty = 'easy' | 'medium' | 'hard';
export interface Game {
  id: string;
  title: string;
  description: string;
  category: GameCategory;
  image: string;
  difficulty: GameDifficulty;
  pointsReward: number;
  color: string; // Tailwind color class for card background/border
}
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  requiredPoints: number;
  unlocked: boolean;
}
export interface GameSession {
  id: string;
  gameId: string;
  score: number;
  date: string;
  durationSeconds: number;
}