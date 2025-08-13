import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { BuyMeCoffee } from './BuyMeCoffee';

interface GameOverScreenProps {
  score: number;
  totalPossible: number;
  grade: string;
  username: string;
  onPlayAgain: () => void;
  onShowLeaderboard: () => void;
  onSaveScore: () => void;
  isSaving?: boolean;
}

export const GameOverScreen = ({ 
  score, 
  totalPossible, 
  grade, 
  username, 
  onPlayAgain, 
  onShowLeaderboard,
  onSaveScore 
}: GameOverScreenProps) => {
  const percentage = Math.round((score / totalPossible) * 100);
  const hasSavedScore = useRef(false);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const getGradeMessage = (grade: string): string => {
    const messages: Record<string, string> = {
      'A+': 'Cosmic Genius! ⭐',
      'A': 'Stellar Performance! 🌟',
      'B+': 'Great Job! 🎯',
      'B': 'Well Done! 👏',
      'C+': 'Good Effort! 💪',
      'C': 'Keep Practicing! 📚',
      'D': 'Room for Improvement! 🎯',
      'F': 'Try Again! 🔥'
    };
    return messages[grade] || 'Keep Going!';
  };

  const getGradeColor = (grade: string): string => {
    if (grade.startsWith('A')) return 'text-success';
    if (grade.startsWith('B')) return 'text-primary';
    if (grade.startsWith('C')) return 'text-secondary';
    return 'text-destructive';
  };

  const getGradientBackground = (grade: string): string => {
    if (grade.startsWith('A')) return 'from-success/10 to-success/20';
    if (grade.startsWith('B')) return 'from-primary/10 to-primary/20';
    if (grade.startsWith('C')) return 'from-secondary/10 to-secondary/20';
    return 'from-destructive/10 to-destructive/20';
  };

  const getTrophyIcon = (percentage: number): string => {
    if (percentage >= 90) return '🏆';
    if (percentage >= 80) return '🥇';
    if (percentage >= 70) return '🥈';
    if (percentage >= 60) return '🥉';
    if (percentage >= 50) return '🌟';
    return '⭐';
  };

  const getMotivationalQuote = (percentage: number): string => {
    if (percentage >= 90) return "\"The stars have aligned perfectly with your wisdom!\"";
    if (percentage >= 80) return "\"Your cosmic knowledge shines brightly!\"";
    if (percentage >= 70) return "\"A stellar performance among the stars!\"";
    if (percentage >= 60) return "\"Good intuition about the celestial signs!\"";
    if (percentage >= 50) return "\"The universe has more secrets to share with you!\"";
    return "\"Every star was once a beginner. Keep shining!\"";
  };

  // Auto-save score when component mounts - but only once per game
  useEffect(() => {
    if (!hasSavedScore.current) {
      console.log('GameOverScreen: Saving score...');
      onSaveScore();
      hasSavedScore.current = true;
    }
  }, []);

  // Reset the flag when the score changes (new game)
  useEffect(() => {
    hasSavedScore.current = false;
  }, [score]);

  // Show confetti effect for high scores
  useEffect(() => {
    if (percentage >= 80) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [percentage]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-4 left-4 text-2xl md:text-4xl opacity-10 floating-animation">⭐</div>
        <div className="absolute top-6 right-4 text-xl md:text-3xl opacity-8 floating-animation" style={{animationDelay: '1s'}}>🌟</div>
        <div className="absolute bottom-20 left-4 text-xl md:text-3xl opacity-8 floating-animation" style={{animationDelay: '2s'}}>✨</div>
        <div className="absolute bottom-4 right-4 text-2xl md:text-4xl opacity-10 floating-animation" style={{animationDelay: '0.5s'}}>🎯</div>
      </div>

      {/* Subtle confetti for high scores */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse text-lg md:text-xl opacity-20"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `2s`
              }}
            >
              {['🌟', '⭐', '✨'][Math.floor(Math.random() * 3)]}
            </div>
          ))}
        </div>
      )}

      {/* ✅ Perfectly Centered Content Container */}
      <div className="relative z-10 text-center w-full max-w-lg mx-auto">
        
        {/* Trophy Icon */}
        <div className="relative mb-6">
          <div className="text-6xl md:text-8xl floating-animation transform hover:scale-110 transition-transform duration-500">
            {getTrophyIcon(percentage)}
          </div>
          {percentage >= 90 && (
            <div className="absolute -top-2 -right-2 text-2xl md:text-4xl animate-pulse">
              👑
            </div>
          )}
        </div>

        {/* Title Section */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-5xl font-bold gradient-text mb-3">
            Game Complete!
          </h1>
          <p className="text-base md:text-lg text-muted-foreground mb-2">
            Great work, <span className="font-semibold text-foreground">{username}</span>! 🌟
          </p>
          <p className="text-sm text-muted-foreground italic px-2">
            {getMotivationalQuote(percentage)}
          </p>
        </div>

        {/* Score Card */}
        <div className={`celebrity-card mb-6 bg-gradient-to-br ${getGradientBackground(grade)} border-2 border-opacity-50`}>
          
          {/* Main Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold gradient-text">
                {score}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">Score</div>
              <div className="text-xs text-muted-foreground opacity-75">/{totalPossible}</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold text-primary">
                {percentage}%
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">Accuracy</div>
              <div className="text-xs text-muted-foreground opacity-75">
                {score/20}/5
              </div>
            </div>
            
            <div className="text-center">
              <div className={`text-2xl md:text-4xl font-bold ${getGradeColor(grade)}`}>
                {grade}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">Grade</div>
              <div className="text-xs text-muted-foreground opacity-75">
                {percentage >= 70 ? 'Great!' : 'Good!'}
              </div>
            </div>
          </div>

          {/* Grade Message */}
          <div className="pt-4 border-t border-border/50">
            <div className={`text-lg md:text-xl font-semibold ${getGradeColor(grade)} mb-3`}>
              {getGradeMessage(grade)}
            </div>
            
            {/* Performance Breakdown */}
            <div className="p-3 bg-background/50 rounded-lg">
              <div className="text-sm text-muted-foreground mb-2">Performance:</div>
              <div className="flex justify-center items-center space-x-4 text-xs">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  Correct: {score / 20}
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  Wrong: {5 - (score / 20)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 mb-6">
          {/* Primary Button - Play Again */}
          <Button 
            onClick={onPlayAgain}
            className="w-full btn-primary text-base py-3 font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Play Again ⭐
          </Button>
          
          {/* Secondary Button - View Leaderboard */}
          <Button 
            onClick={onShowLeaderboard}
            className="w-full btn-secondary text-base py-3 font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            View Leaderboard 🏆
          </Button>
        </div>

        {/* Buy Me Coffee */}
        <div className="mb-4">
          <BuyMeCoffee />
        </div>

        {/* Score Saved Indicator */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-2 bg-success/20 text-success rounded-full text-sm">
            <span>💾</span>
            <span className="text-xs">Saved successfully!</span>
            <span>✨</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-3 bg-background/30 rounded-lg border border-border/30">
          <div className="text-sm text-muted-foreground mb-2 text-center">🎯 Game Stats</div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <span className="text-center">⏱️ 15s each</span>
            <span className="text-center">🎮 5 rounds</span>
            <span className="text-center">🌟 20 pts max</span>
            <span className="text-center">🎯 {percentage >= 80 ? 'Mastery!' : 'Good!'}</span>
          </div>
        </div>

      </div>
    </div>
  );
};