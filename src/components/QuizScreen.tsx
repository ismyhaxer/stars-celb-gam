// 🔧 UPDATE: src/components/QuizScreen.tsx
import { Celebrity } from '../types/game';
import { zodiacSigns } from '../data/zodiac';
import { useWikipediaImage } from '../hooks/useWikipediaImage';
import { HintSystem } from './HintSystem';
import { calculateZodiacSign } from '../data/zodiac';
import { ZodiacHint } from '../data/hints';

interface QuizScreenProps {
  celebrity: Celebrity;
  currentRound: number;
  totalRounds: number;
  timeLeft: number;
  score: number;
  onAnswer: (zodiac: string) => void;
  onExit: () => void;
  isAnswered: boolean;
  hasUsedHint: boolean;
  currentHint: ZodiacHint | null;
  hasUsedGameHint: boolean;
  onHintUsed: (hint: ZodiacHint) => void;
  onHintFailed: () => void;
}

const getCategoryEmoji = (category: string): string => {
  const emojis: Record<string, string> = {
    actors: '🎭',
    singers: '🎤',
    footballers: '⚽',
    basketball: '🏀',
    wwe: '🤼',
    ufc: '🥊',
    kdrama: '🇰🇷'
  };
  return emojis[category] || '⭐';
};

export const QuizScreen = ({ 
  celebrity, 
  currentRound, 
  totalRounds, 
  timeLeft, 
  score, 
  onAnswer, 
  onExit,
  isAnswered,
  hasUsedHint,
  currentHint,
  hasUsedGameHint,
  onHintUsed,
  onHintFailed
}: QuizScreenProps) => {
  const { imageUrl, isLoading, error } = useWikipediaImage(celebrity.name);

  const getTimerColor = () => {
    if (timeLeft > 10) return 'text-success';
    if (timeLeft > 5) return 'text-secondary';
    return 'text-destructive timer-critical';
  };

  const getTimerProgress = () => {
    return (timeLeft / 15) * 100;
  };

  const correctZodiacSign = calculateZodiacSign(celebrity.birthday).name;

  return (
    <>
      {/* 🔧 MOBILE VERSION - Perfect fit, no scroll */}
      <div className="h-screen w-full flex flex-col overflow-hidden md:hidden">
        
        {/* 🔧 Mobile Header - Fixed height */}
        <div className="flex-shrink-0 px-3 py-2 bg-background/95 backdrop-blur-sm border-b border-border/20">
          <div className="flex justify-between items-center">
            
            <div className="text-left">
              <div className="text-xs text-muted-foreground">Round {currentRound}/{totalRounds}</div>
              <div className="text-sm font-bold gradient-text">Score: {score}</div>
            </div>
            
            <div className="text-center">
              <div className={`text-xl font-bold ${getTimerColor()}`}>
                {timeLeft}s
              </div>
              <div className="w-16 h-1 bg-muted rounded-full overflow-hidden mx-auto">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    timeLeft > 5 ? 'bg-success' : 'bg-destructive'
                  }`}
                  style={{ width: `${getTimerProgress()}%` }}
                ></div>
              </div>
            </div>

            <div className="text-right">
              <button
                onClick={onExit}
                className="px-2 py-1 bg-destructive/20 text-destructive rounded text-xs"
              >
                Exit
              </button>
            </div>
          </div>
        </div>

        {/* 🔧 Mobile Content - Flexible space with proper spacing */}
        <div className="flex-1 flex flex-col justify-center px-3 py-2 min-h-0">
          
          {/* 🔧 Celebrity Section - Compact */}
          <div className="flex flex-col items-center text-center mb-3">
            
            {/* Celebrity Image - Smaller for mobile */}
            <div className="w-28 h-28 rounded-lg overflow-hidden bg-muted flex items-center justify-center shadow-md mb-2">
              {isLoading ? (
                <div className="animate-pulse text-2xl">⭐</div>
              ) : imageUrl ? (
                <img 
                  src={imageUrl} 
                  alt={celebrity.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = '';
                    (e.currentTarget as HTMLElement).style.display = 'none';
                    ((e.currentTarget.nextElementSibling as HTMLElement)!).style.display = 'flex';
                  }}
                />
              ) : (
                <div className="text-3xl">{getCategoryEmoji(celebrity.category)}</div>
              )}
              
              <div className="w-full h-full items-center justify-center text-3xl hidden">
                {getCategoryEmoji(celebrity.category)}
              </div>
            </div>

            {/* Celebrity Info - Compact */}
            <div className="text-center max-w-xs">
              <h2 className="text-base font-bold gradient-text mb-1">
                {celebrity.name}
              </h2>
              
              {/* Achievements - Show only 2 on mobile */}
              <div className="space-y-0.5">
                {celebrity.achievements.slice(0, 2).map((achievement, index) => (
                  <div key={index} className="text-xs text-muted-foreground leading-tight">
                    • {achievement.length > 35 ? `${achievement.substring(0, 32)}...` : achievement}
                  </div>
                ))}
                {celebrity.achievements.length > 2 && (
                  <div className="text-xs text-muted-foreground/60 italic">
                    +{celebrity.achievements.length - 2} more
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 🔧 Hint System - Compact version */}
          {!isAnswered && (
            <div className="w-full max-w-xs mx-auto mb-3">
              <HintSystem
                correctZodiacSign={correctZodiacSign}
                hasUsedHint={hasUsedHint}
                currentHint={currentHint}
                hasUsedGameHint={hasUsedGameHint}
                onHintUsed={onHintUsed}
                onHintFailed={onHintFailed}
              />
            </div>
          )}

          {/* 🔧 Question - Compact */}
          <div className="text-center mb-3">
            <h3 className="text-sm font-bold text-foreground">
              What's their zodiac sign?
            </h3>
          </div>

          {/* 🔧 Zodiac Grid - Optimized sizing */}
          <div className="w-full max-w-xs mx-auto">
            <div className="grid grid-cols-4 gap-1.5">
              {zodiacSigns.map((sign) => (
                <div
                  key={sign.name}
                  onClick={() => !isAnswered && onAnswer(sign.name)}
                  className={`
                    zodiac-card ${sign.element} 
                    ${isAnswered ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105'}
                    flex flex-col items-center justify-center text-center 
                    p-1.5 min-h-[48px] rounded-md transition-all duration-300
                    transform active:scale-95
                  `}
                >
                  <div className="text-base mb-0.5 flex items-center justify-center">
                    {sign.symbol}
                  </div>
                  <div className="font-medium text-xs text-center leading-tight">
                    {sign.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 🔧 DESKTOP VERSION - Unchanged for optimal desktop experience */}
      <div className="min-h-screen hidden md:flex md:flex-col">
        
        {/* Desktop Header */}
        <div className="flex-shrink-0 p-6">
          <div className="flex justify-between items-center max-w-6xl mx-auto">
            
            <div className="text-left">
              <div className="text-sm text-muted-foreground">Round {currentRound} of {totalRounds}</div>
              <div className="text-2xl font-bold gradient-text">Score: {score}</div>
            </div>
            
            <div className="text-center">
              <div className={`text-4xl font-bold ${getTimerColor()}`}>
                {timeLeft}s
              </div>
              <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    timeLeft > 5 ? 'bg-success' : 'bg-destructive'
                  }`}
                  style={{ width: `${getTimerProgress()}%` }}
                ></div>
              </div>
            </div>

            <div className="text-right">
              <button
                onClick={onExit}
                className="px-4 py-2 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors text-sm"
              >
                Exit Game
              </button>
              <div className="text-xs text-muted-foreground mt-1">
                (Points won't be saved)
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-6">
          <div className="w-full max-w-4xl mx-auto space-y-8">
            
            {/* Desktop Celebrity Card */}
            <div className="celebrity-card w-full">
              <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">
                
                <div className="w-48 h-48 rounded-xl overflow-hidden bg-muted flex items-center justify-center flex-shrink-0">
                  {isLoading ? (
                    <div className="animate-pulse text-4xl">⭐</div>
                  ) : imageUrl ? (
                    <img 
                      src={imageUrl} 
                      alt={celebrity.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '';
                        (e.currentTarget as HTMLElement).style.display = 'none';
                        ((e.currentTarget.nextElementSibling as HTMLElement)!).style.display = 'flex';
                      }}
                    />
                  ) : (
                    <div className="text-6xl">{getCategoryEmoji(celebrity.category)}</div>
                  )}
                  
                  <div className="w-full h-full items-center justify-center text-6xl hidden">
                    {getCategoryEmoji(celebrity.category)}
                  </div>
                </div>

                <div className="flex-1 text-center lg:text-left">
                  <h2 className="text-3xl font-bold gradient-text mb-4">
                    {celebrity.name}
                  </h2>
                  <div className="space-y-2">
                    {celebrity.achievements.map((achievement, index) => (
                      <div key={index} className="text-muted-foreground">
                        • {achievement}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Hint System */}
            {!isAnswered && (
              <div className="w-full max-w-2xl mx-auto">
                <HintSystem
                  correctZodiacSign={correctZodiacSign}
                  hasUsedHint={hasUsedHint}
                  currentHint={currentHint}
                  hasUsedGameHint={hasUsedGameHint}
                  onHintUsed={onHintUsed}
                  onHintFailed={onHintFailed}
                />
              </div>
            )}

            {/* Desktop Question */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                What's their zodiac sign?
              </h3>
              <p className="text-muted-foreground">
                Choose the correct zodiac sign for {celebrity.name}
              </p>
            </div>

            {/* Desktop Zodiac Grid */}
            <div className="flex justify-center">
              <div className="grid grid-cols-4 gap-4 max-w-4xl w-full">
                {zodiacSigns.map((sign) => (
                  <div
                    key={sign.name}
                    onClick={() => !isAnswered && onAnswer(sign.name)}
                    className={`zodiac-card ${sign.element} ${
                      isAnswered ? 'opacity-50 cursor-not-allowed' : ''
                    } flex flex-col items-center justify-center text-center p-4 min-h-[100px]`}
                  >
                    <div className="text-3xl mb-2 flex items-center justify-center">
                      {sign.symbol}
                    </div>
                    <div className="font-medium text-sm text-center">
                      {sign.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};