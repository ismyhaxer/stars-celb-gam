// 🔧 UPDATE: src/components/HintSystem.tsx
import React from 'react';
import { Button } from '@/components/ui/button';
import { zodiacHints, ZodiacHint } from '@/data/hints';

// 🔧 Simple Ad Hook (inline for better performance)
const useSimpleAdSystem = () => {
  const [isAdLoading, setIsAdLoading] = React.useState(false);

  const showAd = React.useCallback(async (): Promise<boolean> => {
    setIsAdLoading(true);
    
    try {
      console.log('🎯 Starting ad simulation...');
      await new Promise(resolve => setTimeout(resolve, 3000));
      const adSuccess = Math.random() > 0.05;
      console.log('🎯 Ad simulation result:', adSuccess);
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

  // 🌟 Show the cosmic hint display when hint is active
  if (hasUsedHint && currentHint) {
    return (
      <>
        {/* 🔧 MOBILE VERSION - Cosmic hint display */}
        <div className="md:hidden mb-2">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-indigo-500/20 border border-purple-300/30 backdrop-blur-sm">
            
            {/* Animated background sparkles */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-2 left-4 w-1 h-1 bg-yellow-300 rounded-full animate-pulse"></div>
              <div className="absolute top-6 right-6 w-0.5 h-0.5 bg-purple-300 rounded-full animate-pulse delay-500"></div>
              <div className="absolute bottom-4 left-8 w-0.5 h-0.5 bg-blue-300 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute bottom-6 right-4 w-1 h-1 bg-pink-300 rounded-full animate-pulse delay-700"></div>
            </div>
            
            <div className="relative z-10 p-3">
              {/* Header with mystical design */}
              <div className="flex items-center justify-center mb-2">
                <div className="flex items-center space-x-2">
                  <div className="text-lg animate-spin-slow">🔮</div>
                  <h3 className="font-bold text-sm bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                    Cosmic Hint Revealed
                  </h3>
                  <div className="text-lg animate-bounce">✨</div>
                </div>
              </div>
              
              {/* Hint content */}
              <div className="text-center space-y-1">
                <p className="text-xs text-white/90 leading-relaxed font-medium">
                  {currentHint.hint}
                </p>
                <div className="flex items-center justify-center space-x-1 text-xs">
                  <span className="text-yellow-300">⚡</span>
                  <span className="text-yellow-200 font-semibold">Element: {currentHint.element}</span>
                  <span className="text-yellow-300">⚡</span>
                </div>
              </div>
            </div>
            
            {/* Bottom glow effect */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent"></div>
          </div>
        </div>

        {/* 🔧 DESKTOP VERSION - Enhanced cosmic hint display */}
        <div className="hidden md:block mb-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-indigo-500/20 border border-purple-300/30 backdrop-blur-sm">
            
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-4 left-6 w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
              <div className="absolute top-8 right-8 w-1 h-1 bg-purple-300 rounded-full animate-pulse delay-500"></div>
              <div className="absolute bottom-6 left-12 w-1 h-1 bg-blue-300 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute bottom-8 right-6 w-2 h-2 bg-pink-300 rounded-full animate-pulse delay-700"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-xl"></div>
            </div>
            
            <div className="relative z-10 p-6">
              {/* Header with mystical design */}
              <div className="flex items-center justify-center mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl animate-spin-slow">🔮</div>
                  <h3 className="font-bold text-lg bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
                    Cosmic Hint Revealed
                  </h3>
                  <div className="text-2xl animate-bounce">✨</div>
                </div>
              </div>
              
              {/* Hint content */}
              <div className="text-center space-y-3">
                <p className="text-sm text-white/90 leading-relaxed font-medium max-w-md mx-auto">
                  {currentHint.hint}
                </p>
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-yellow-300 text-lg">⚡</span>
                  <span className="text-yellow-200 font-semibold">Element: {currentHint.element}</span>
                  <span className="text-yellow-300 text-lg">⚡</span>
                </div>
              </div>
            </div>
            
            {/* Bottom glow effect */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-400/60 to-transparent"></div>
          </div>
        </div>
      </>
    );
  }

  // Hide completely if hint was used in the game
  if (hasUsedGameHint) {
    return null;
  }

  // 🌟 Show the beautiful hint button
  return (
    <>
      {/* 🔧 MOBILE VERSION - Compact mystical button */}
      <div className="md:hidden mb-2">
        <div className="relative group">
          
          {/* Glow effect behind button */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/50 via-blue-500/50 to-indigo-500/50 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
          
          <Button
            onClick={handleWatchAd}
            disabled={isAdLoading || !isAdAvailable}
            className="relative w-full bg-gradient-to-r from-purple-600/90 via-blue-600/90 to-indigo-600/90 hover:from-purple-700/90 hover:via-blue-700/90 hover:to-indigo-700/90 border-0 text-white font-semibold py-2.5 px-3 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none backdrop-blur-sm"
          >
            {isAdLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span className="text-xs">Unlocking Hint...</span>
                <div className="text-sm animate-pulse">🔮</div>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <span className="text-sm animate-bounce">🎬</span>
                <span className="text-xs font-bold">Watch Ad for Cosmic Hint</span>
                <span className="text-sm animate-pulse">✨</span>
              </div>
            )}
            
            {/* Inner glow */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Button>
        </div>
        
        <div className="text-center mt-1">
          <p className="text-xs text-muted-foreground/80">
            <span className="text-purple-300">•</span> One hint per game <span className="text-purple-300">•</span> Reveals zodiac element
          </p>
        </div>
      </div>

      {/* 🔧 DESKTOP VERSION - Full mystical experience */}
      <div className="hidden md:block mb-4">
        <div className="relative group">
          
          {/* Enhanced glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-indigo-500/30 rounded-2xl blur-lg opacity-40 group-hover:opacity-70 transition-all duration-500"></div>
          
          <div className="relative bg-gradient-to-br from-card/80 to-card/60 rounded-2xl border border-purple-300/30 backdrop-blur-sm overflow-hidden">
            
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-3 left-4 w-1 h-1 bg-purple-300/60 rounded-full animate-pulse"></div>
              <div className="absolute top-6 right-6 w-0.5 h-0.5 bg-blue-300/60 rounded-full animate-pulse delay-300"></div>
              <div className="absolute bottom-4 left-8 w-0.5 h-0.5 bg-indigo-300/60 rounded-full animate-pulse delay-700"></div>
              <div className="absolute bottom-3 right-4 w-1 h-1 bg-pink-300/60 rounded-full animate-pulse delay-1000"></div>
            </div>
            
            <div className="relative z-10 p-4">
              <Button
                onClick={handleWatchAd}
                disabled={isAdLoading || !isAdAvailable}
                className="w-full bg-gradient-to-r from-purple-600/90 via-blue-600/90 to-indigo-600/90 hover:from-purple-700/90 hover:via-blue-700/90 hover:to-indigo-700/90 border-0 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none backdrop-blur-sm shadow-lg"
              >
                {isAdLoading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span className="text-base">Unlocking Cosmic Wisdom...</span>
                    <div className="text-xl animate-pulse">🔮</div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <span className="text-xl animate-bounce">🎬</span>
                    <span className="text-base font-bold">Watch Ad for Cosmic Hint</span>
                    <span className="text-xl animate-pulse">✨</span>
                  </div>
                )}
                
                {/* Inner shimmer effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-12 transform translate-x-full group-hover:translate-x-0"></div>
              </Button>
              
              <div className="text-center mt-3">
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground/80">
                  <span className="text-purple-400">⭐</span>
                  <span>One cosmic hint per game</span>
                  <span className="text-blue-400">•</span>
                  <span>Reveals elemental wisdom</span>
                  <span className="text-indigo-400">⭐</span>
                </div>
              </div>
            </div>
            
            {/* Bottom border glow */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent"></div>
          </div>
        </div>
      </div>
    </>
  );
};