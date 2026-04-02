import React, { useState, memo } from 'react';
import { useGames } from '../hooks/useGames';
import { GameGrid } from '../components/game/GameGrid';
import { Button } from '../components/ui/Button';
import { GameCategory } from '../types/game';
export function GamesCatalogPage() {
  const {
    games
  } = useGames();
  const [filter, setFilter] = useState<GameCategory | 'all'>('all');
  const filteredGames = filter === 'all' ? games : games.filter(g => g.category === filter);
  const categories: {
    id: GameCategory | 'all';
    label: string;
    color: string;
  }[] = [{
    id: 'all',
    label: 'Barchasi',
    color: 'bg-gray-100 text-gray-600'
  }, {
    id: 'logic',
    label: 'Mantiqiy',
    color: 'bg-yellow-100 text-yellow-700'
  }, {
    id: 'math',
    label: 'Matematika',
    color: 'bg-blue-100 text-blue-700'
  }, {
    id: 'colors',
    label: 'Ranglar',
    color: 'bg-red-100 text-red-700'
  }, {
    id: 'memory',
    label: 'Xotira',
    color: 'bg-green-100 text-green-700'
  }];
  return <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-gray-800">O'yinlar Katalogi</h1>
        <p className="text-xl text-gray-500">
          O'zingizga yoqqan o'yinni tanlang!
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(cat => <button key={cat.id} onClick={() => setFilter(cat.id)} className={`px-6 py-2 rounded-full font-bold transition-all ${filter === cat.id ? 'bg-gray-800 text-white scale-105 shadow-lg' : `${cat.color} hover:opacity-80`}`}>
            {cat.label}
          </button>)}
      </div>

      <GameGrid games={filteredGames} />
    </div>;
}