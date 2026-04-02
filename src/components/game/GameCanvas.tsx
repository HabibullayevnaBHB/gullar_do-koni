import React, { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { RefreshCw } from 'lucide-react';
interface GameCanvasProps {
  onScoreUpdate: (score: number) => void;
  onComplete: (finalScore: number) => void;
  gameType: string;
}
export function GameCanvas({
  onScoreUpdate,
  onComplete,
  gameType
}: GameCanvasProps) {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  // Simulation of a game
  const handleClick = () => {
    const newScore = score + 10;
    setScore(newScore);
    onScoreUpdate(newScore);
  };
  const handleFinish = () => {
    setIsPlaying(false);
    onComplete(score);
  };
  return <div className="bg-gray-900 rounded-3xl h-96 flex flex-col items-center justify-center relative overflow-hidden text-white p-8 text-center">
      {!isPlaying ? <div className="z-10 space-y-6">
          <h2 className="text-3xl font-black text-yellow-400 animate-bounce">
            O'yinni Boshlash!
          </h2>
          <p className="text-gray-300 max-w-md">
            Ekranni bosing va ball yig'ing. Bu shunchaki namuna o'yin.
          </p>
          <Button variant="success" size="lg" onClick={() => {
        setIsPlaying(true);
        setScore(0);
      }}>
            Boshlash
          </Button>
        </div> : <div className="z-10 space-y-8 w-full h-full flex flex-col items-center justify-center">
          <div className="text-6xl font-black cursor-pointer select-none active:scale-90 transition-transform" onClick={handleClick}>
            🎯
          </div>
          <p className="text-xl font-bold">Nishonni bosing!</p>
          <div className="mt-auto">
            <Button variant="danger" onClick={handleFinish}>
              Tugatish
            </Button>
          </div>
        </div>}

      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
    </div>;
}