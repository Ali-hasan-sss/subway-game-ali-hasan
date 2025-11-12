'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Coins, Trophy } from 'lucide-react';

interface GameUIProps {
  score: number;
  coins: number;
  isGameOver: boolean;
  isStarted: boolean;
  isPaused: boolean;
  onRestart: () => void;
  onStart: () => void;
  onPause: () => void;
}

export default function GameUI({
  score,
  coins,
  isGameOver,
  isStarted,
  isPaused,
  onRestart,
  onStart,
  onPause,
}: GameUIProps) {
  return (
    <>
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10 flex gap-8">
        <Card className="px-6 py-3 bg-black/70 backdrop-blur-sm border-2 border-yellow-400/50">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <div>
              <p className="text-xs text-gray-300 font-medium">Score</p>
              <p className="text-2xl font-bold text-white">{score}</p>
            </div>
          </div>
        </Card>

        <Card className="px-6 py-3 bg-black/70 backdrop-blur-sm border-2 border-yellow-400/50">
          <div className="flex items-center gap-3">
            <Coins className="w-6 h-6 text-yellow-400" />
            <div>
              <p className="text-xs text-gray-300 font-medium">Coins</p>
              <p className="text-2xl font-bold text-white">{coins}</p>
            </div>
          </div>
        </Card>
      </div>

      {!isStarted && !isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/50 backdrop-blur-sm">
          <Card className="p-12 bg-gradient-to-br from-slate-900 to-slate-800 border-4 border-yellow-400 shadow-2xl max-w-2xl">
            <div className="text-center space-y-8">
              <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 drop-shadow-lg">
                SUBWAY RUNNER
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                استخدم الأسهم للتحكم في اللاعب
              </p>
              <div className="bg-black/40 rounded-xl p-6 space-y-3 border border-yellow-400/30">
                <div className="flex items-center justify-between text-gray-300 text-lg">
                  <span className="flex items-center gap-3">
                    <kbd className="px-4 py-2 bg-slate-700 rounded-lg border-2 border-slate-500 font-mono text-yellow-400">
                      ←
                    </kbd>
                    <kbd className="px-4 py-2 bg-slate-700 rounded-lg border-2 border-slate-500 font-mono text-yellow-400">
                      →
                    </kbd>
                  </span>
                  <span>التحرك يمين ويسار</span>
                </div>
                <div className="flex items-center justify-between text-gray-300 text-lg">
                  <kbd className="px-4 py-2 bg-slate-700 rounded-lg border-2 border-slate-500 font-mono text-yellow-400">
                    ↑
                  </kbd>
                  <span>القفز</span>
                </div>
                <div className="flex items-center justify-between text-gray-300 text-lg">
                  <kbd className="px-4 py-2 bg-slate-700 rounded-lg border-2 border-slate-500 font-mono text-yellow-400">
                    ↓
                  </kbd>
                  <span>الانحناء</span>
                </div>
                <div className="flex items-center justify-between text-gray-300 text-lg">
                  <kbd className="px-4 py-2 bg-slate-700 rounded-lg border-2 border-slate-500 font-mono text-yellow-400">
                    ESC
                  </kbd>
                  <span>إيقاف مؤقت</span>
                </div>
              </div>
              <Button
                onClick={onStart}
                size="lg"
                className="text-2xl px-12 py-8 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Play className="w-8 h-8 mr-3" />
                ابدأ اللعبة
              </Button>
            </div>
          </Card>
        </div>
      )}

      {isPaused && !isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/60 backdrop-blur-md">
          <Card className="p-16 bg-gradient-to-br from-slate-900 to-slate-800 border-4 border-blue-400 shadow-2xl">
            <div className="text-center space-y-8">
              <h2 className="text-6xl font-black text-blue-400 drop-shadow-lg">
                متوقف مؤقتاً
              </h2>
              <Button
                onClick={onPause}
                size="lg"
                className="text-2xl px-12 py-8 bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Play className="w-8 h-8 mr-3" />
                متابعة
              </Button>
            </div>
          </Card>
        </div>
      )}

      {isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/70 backdrop-blur-md">
          <Card className="p-16 bg-gradient-to-br from-red-900 to-slate-900 border-4 border-red-500 shadow-2xl">
            <div className="text-center space-y-8">
              <h2 className="text-7xl font-black text-red-500 drop-shadow-lg animate-pulse">
                انتهت اللعبة!
              </h2>
              <div className="space-y-4 bg-black/40 rounded-xl p-8 border border-red-400/30">
                <div className="flex items-center justify-between gap-12">
                  <span className="text-3xl text-gray-300 font-semibold">النتيجة النهائية:</span>
                  <span className="text-5xl font-black text-yellow-400">{score}</span>
                </div>
                <div className="flex items-center justify-between gap-12">
                  <span className="text-3xl text-gray-300 font-semibold">العملات المجموعة:</span>
                  <span className="text-5xl font-black text-yellow-400">{coins}</span>
                </div>
              </div>
              <Button
                onClick={onRestart}
                size="lg"
                className="text-2xl px-12 py-8 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <RotateCcw className="w-8 h-8 mr-3" />
                العب مرة أخرى
              </Button>
            </div>
          </Card>
        </div>
      )}

      {isStarted && !isGameOver && !isPaused && (
        <div className="absolute top-6 right-6 z-10">
          <Button
            onClick={onPause}
            size="lg"
            variant="secondary"
            className="bg-black/70 backdrop-blur-sm border-2 border-white/30 hover:bg-black/80"
          >
            <Pause className="w-6 h-6" />
          </Button>
        </div>
      )}
    </>
  );
}
