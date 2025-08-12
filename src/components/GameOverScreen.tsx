import { useEffect, useRef } from 'react';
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

  // Auto-save score when component mounts - but only once per game
  useEffect(() => {
    if (!hasSavedScore.current) {
      console.log('GameOverScreen: Saving score...');
      onSaveScore();
      hasSavedScore.current = true;
    }
  }, []); // Empty dependency array - only run once on mount

  // Reset the flag when the score changes (new game)
  useEffect(() => {
    hasSavedScore.current = false;
  }, [score]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center justify-start min-h-full p-3 md:p-4">
          <div className="w-full max-w-2xl space-y-4 md:space-y-6">
            
            {/* Trophy/Result Icon */}
            <div className="text-center">
              <div className="text-6xl md:text-8xl mb-4 md:mb-6 floating-animation">
                {percentage >= 80 ? '🏆' : percentage >= 60 ? '🥈' : percentage >= 40 ? '🥉' : '⭐'}
              </div>

              {/* Game Over Title */}
              <h1 className="text-3xl md:text-5xl font-bold gradient-text mb-2 md:mb-4">
                Game Complete!
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-4 md:mb-8">
                Great job, {username}!
              </p>
            </div>

            {/* Score Card */}
            <div className="celebrity-card">
              {/* Mobile Layout - Stacked */}
              <div className="block sm:hidden">
                <div className="text-center space-y-4">
                  <div>
                    <div className="text-4xl font-bold gradient-text mb-1">
                      {score}
                    </div>
                    <div className="text-muted-foreground">Total Score</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary mb-1">
                        {percentage}%
                      </div>
                      <div className="text-sm text-muted-foreground">Accuracy</div>
                    </div>
                    
                    <div className="text-center">
                      <div className={`text-2xl font-bold mb-1 ${getGradeColor(grade)}`}>
                        {grade}
                      </div>
                      <div className="text-sm text-muted-foreground">Grade</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Layout - Horizontal */}
              <div className="hidden sm:block">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold gradient-text mb-2">
                      {score}
                    </div>
                    <div className="text-muted-foreground">Total Score</div>
                  </div>
                  
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      {percentage}%
                    </div>
                    <div className="text-muted-foreground">Accuracy</div>
                  </div>
                  
                  <div>
                    <div className={`text-3xl font-bold mb-2 ${getGradeColor(grade)}`}>
                      {grade}
                    </div>
                    <div className="text-muted-foreground">Grade</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-card-border text-center">
                <div className={`text-lg md:text-xl font-medium ${getGradeColor(grade)}`}>
                  {getGradeMessage(grade)}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 md:space-y-4">
              <Button 
                onClick={onPlayAgain}
                className="w-full btn-primary text-base md:text-lg py-3"
              >
                Play Again ⭐
              </Button>
              
              <Button 
                onClick={onShowLeaderboard}
                className="w-full btn-secondary text-base md:text-lg py-3"
              >
                View Leaderboard 🏆
              </Button>
            </div>

            {/* Buy Me Coffee */}
            <div className="text-center">
              <BuyMeCoffee />
            </div>

            {/* Score Saved Indicator */}
            <div className="text-center text-sm text-muted-foreground pb-4">
              Your score has been saved to the leaderboard!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};