import React from 'react';
export function ScoreDisplay({
  score
}: {
  score: number;
}) {
  return <div className="bg-white border-4 border-yellow-400 rounded-2xl px-6 py-3 flex flex-col items-center shadow-lg">
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
        Ball
      </span>
      <span className="text-4xl font-black text-yellow-500">{score}</span>
    </div>;
}