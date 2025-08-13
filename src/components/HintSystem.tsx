// 🔧 CLEAN VERSION: src/components/HintSystem.tsx (remove debug logs)
import React from 'react';
import { Button } from '@/components/ui/button';
import { zodiacHints, ZodiacHint } from '@/data/hints';

const useSimpleAdSystem = () => {
  const [isAdLoading, setIsAdLoading] = React.useState(false);

  const showAd = React.useCallback(async (): Promise<boolean> => {
    setIsAdLoading(true);
    
    try {
      // Simulate ad loading and viewing (3 seconds)
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // 95% success rate
      const adSuccess = Math.random() > 0.05;
      
      return adSuccess;
    } catch (error) {
      console.error('Ad system error:', error);
      return false;
    } finally {
      setIsAdLoading(false);
    }
  }, []);

  return {
    isAdLoading,
    showAd,
    isAdAvailable: true
  };
};

interface HintSystemProps {
  correctZodiacSign: string;
  hasUsedHint: boolean;
  currentHint: ZodiacHint | null;
  hasUsedGameHint: boolean;
  onHintUsed: (hint: ZodiacHint) => void;
  onHintFailed: () => void;
}

export const HintSystem = ({ 
  correctZodiacSign, 
  hasUsedHint, 
  currentHint,
  hasUsedGameHint,
  onHintUsed, 
  onHintFailed 
}: HintSystemProps) => {
  const { isAdLoading, showAd, isAdAvailable } = useSimpleAdSystem();

  const handleWatchAd = async () => {
    try {
      const adSuccess = await showAd();
      
      if (adSuccess) {
        const hint = zodiacHints[correctZodiacSign];
        if (hint) {
          onHintUsed(hint);
        } else {
          onHintFailed();
        }
      } else {
        onHintFailed();
      }
    } catch (error) {
      console.error('Error in handleWatchAd:', error);
      onHintFailed();
    }
  };

  // Show the hint if it's been used THIS ROUND
  if (hasUsedHint && currentHint) {
    return (
      <div className="mb-4 p-4 bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
        <div className="flex items-center mb-2">
          <span className="text-2xl mr-2">💡</span>
          <h3 className="font-bold text-yellow-800 dark:text-yellow-200">
            Cosmic Hint!
          </h3>
        </div>
        <p className="text-yellow-700 dark:text-yellow-300 text-sm leading-relaxed">
          {currentHint.hint}
        </p>
        <div className="mt-2 text-xs text-yellow-600 dark:text-yellow-400">
          Element: <span className="font-semibold">{currentHint.element}</span>
        </div>
      </div>
    );
  }

  // Hide completely if hint was used in the game
  if (hasUsedGameHint) {
    return null;
  }

  // Show the hint button
  return (
    <div className="mb-4">
      <Button
        onClick={handleWatchAd}
        disabled={isAdLoading || !isAdAvailable}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isAdLoading ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Loading Ad...
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <span className="mr-2">📺</span>
            Watch Ad for Cosmic Hint
            <span className="ml-2">✨</span>
          </div>
        )}
      </Button>
      
      <div className="text-center mt-2">
        <p className="text-xs text-muted-foreground">
          One hint per game • Reveals zodiac element clue
        </p>
      </div>
    </div>
  );
};