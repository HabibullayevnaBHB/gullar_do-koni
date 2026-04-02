import React, { useState, createContext, memo } from 'react';
import { Game, Achievement } from '../types/game';
// Mock Data
const GAMES: Game[] = [{
  id: '1',
  title: 'Ranglarni Top',
  description: "To'g'ri rangni tanlang va ball yig'ing!",
  category: 'colors',
  image: '🎨',
  difficulty: 'easy',
  pointsReward: 10,
  color: 'bg-red-500'
}, {
  id: '2',
  title: 'Matematik Jumboq',
  description: 'Oddiy misollarni yeching.',
  category: 'math',
  image: '🔢',
  difficulty: 'medium',
  pointsReward: 20,
  color: 'bg-blue-500'
}, {
  id: '3',
  title: 'Xotira Mashqi',
  description: 'Kartalarni eslab qoling va juftini toping.',
  category: 'memory',
  image: '🧩',
  difficulty: 'hard',
  pointsReward: 30,
  color: 'bg-green-500'
}, {
  id: '4',
  title: 'Mantiqiy Shakllar',
  description: 'Shakllarni moslashtiring.',
  category: 'logic',
  image: '🔺',
  difficulty: 'easy',
  pointsReward: 15,
  color: 'bg-yellow-400'
}];
const ACHIEVEMENTS: Achievement[] = [{
  id: '1',
  title: 'Boshlovchi',
  description: "Birinchi o'yinni o'ynadingiz",
  icon: 'Star',
  requiredPoints: 10,
  unlocked: false
}, {
  id: '2',
  title: 'Bilimdon',
  description: "100 ball to'pladingiz",
  icon: 'Trophy',
  requiredPoints: 100,
  unlocked: false
}, {
  id: '3',
  title: 'Tezkor',
  description: "5 ta o'yinni tugatdingiz",
  icon: 'Zap',
  requiredPoints: 50,
  unlocked: false
}];
interface GameContextType {
  games: Game[];
  achievements: Achievement[];
  getGame: (id: string) => Game | undefined;
}
export const GameContext = createContext<GameContextType | undefined>(undefined);
export function GameProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [games] = useState<Game[]>(GAMES);
  const [achievements] = useState<Achievement[]>(ACHIEVEMENTS);
  const getGame = (id: string) => games.find(g => g.id === id);
  return <GameContext.Provider value={{
    games,
    achievements,
    getGame
  }}>
      {children}
    </GameContext.Provider>;
}