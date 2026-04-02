import React from 'react';
import { Link } from 'react-router-dom';
import { Game } from '../../types/game';
import { Button } from '../ui/Button';
import { Play, Star } from 'lucide-react';
interface GameCardProps {
  game: Game;
}
export function GameCard({
  game
}: GameCardProps) {
  return <div className={`group relative overflow-hidden rounded-3xl border-4 border-black/5 shadow-xl transition-all hover:-translate-y-2 hover:shadow-2xl bg-white`}>
      <div className={`h-32 ${game.color} flex items-center justify-center text-6xl`}>
        {game.image}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500 uppercase tracking-wide">
            {game.category}
          </span>
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="ml-1 text-sm font-bold">{game.pointsReward}</span>
          </div>
        </div>
        <h3 className="text-xl font-black text-gray-800 mb-2 leading-tight">
          {game.title}
        </h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2">
          {game.description}
        </p>

        <Link to={`/game/${game.id}`}>
          <Button className="w-full" variant="primary" leftIcon={<Play className="w-5 h-5 fill-current" />}>
            O'ynash
          </Button>
        </Link>
      </div>
    </div>;
}