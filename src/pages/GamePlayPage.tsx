import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGames } from '../hooks/useGames';
import { useChildAuth } from '../hooks/useChildAuth';
import { GameCanvas } from '../components/game/GameCanvas';
import { ScoreDisplay } from '../components/game/ScoreDisplay';
import { Button } from '../components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
export function GamePlayPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const {
    getGame
  } = useGames();
  const {
    updatePoints
  } = useChildAuth();
  const game = getGame(id || '');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  if (!game) return <div>O'yin topilmadi</div>;
  const handleComplete = (finalScore: number) => {
    updatePoints(finalScore);
    setShowResult(true);
  };
  return <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/games">
          <Button variant="ghost" leftIcon={<ArrowLeft className="w-5 h-5" />}>
            Chiqish
          </Button>
        </Link>
        <ScoreDisplay score={score} />
      </div>

      <div className="bg-white rounded-3xl border-4 border-gray-100 p-2 shadow-xl">
        <GameCanvas gameType={game.category} onScoreUpdate={setScore} onComplete={handleComplete} />
      </div>

      <div className="bg-white rounded-3xl p-6 border-4 border-blue-50">
        <h2 className="text-xl font-bold mb-2">Qoidalar:</h2>
        <p className="text-gray-600">{game.description}</p>
      </div>

      <Modal isOpen={showResult} onClose={() => setShowResult(false)} title="Natija">
        <div className="text-center space-y-6 py-4">
          <div className="text-6xl">🎉</div>
          <h2 className="text-3xl font-black text-yellow-500">Ajoyib!</h2>
          <p className="text-xl font-bold text-gray-600">
            Siz {score} ball to'pladingiz!
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/games">
              <Button variant="primary">Boshqa o'yinlar</Button>
            </Link>
            <Button variant="success" onClick={() => window.location.reload()}>
              Qayta o'ynash
            </Button>
          </div>
        </div>
      </Modal>
    </div>;
}