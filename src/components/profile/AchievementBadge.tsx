import React from 'react';
import { Achievement } from '../../types/game';
import { Star, Trophy, Zap, Lock } from 'lucide-react';
interface AchievementBadgeProps {
  achievement: Achievement;
  isUnlocked: boolean;
}
export function AchievementBadge({
  achievement,
  isUnlocked
}: AchievementBadgeProps) {
  const Icon = () => {
    switch (achievement.icon) {
      case 'Star':
        return <Star className="w-8 h-8" />;
      case 'Trophy':
        return <Trophy className="w-8 h-8" />;
      case 'Zap':
        return <Zap className="w-8 h-8" />;
      default:
        return <Star className="w-8 h-8" />;
    }
  };
  return <div className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all ${isUnlocked ? 'bg-yellow-50 border-yellow-200 opacity-100' : 'bg-gray-50 border-gray-200 opacity-50 grayscale'}`}>
      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 ${isUnlocked ? 'bg-yellow-400 text-white shadow-lg' : 'bg-gray-200 text-gray-400'}`}>
        {isUnlocked ? <Icon /> : <Lock className="w-6 h-6" />}
      </div>
      <h4 className="font-bold text-gray-800 text-center text-sm mb-1">
        {achievement.title}
      </h4>
      <p className="text-xs text-gray-500 text-center leading-tight">
        {achievement.description}
      </p>
    </div>;
}