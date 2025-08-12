import { Celebrity } from '../types/game';
import { zodiacSigns } from '../data/zodiac';
import { useWikipediaImage } from '../hooks/useWikipediaImage';

interface QuizScreenProps {
  celebrity: Celebrity;
  currentRound: number;
  totalRounds: number;
  timeLeft: number;
  score: number;
  onAnswer: (zodiac: string) => void;
  onExit: () => void;
  isAnswered: boolean;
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
  isAnswered
}: QuizScreenProps) => {
  const { imageUrl, isLoading, error } = useWikipediaImage(celebrity.name);

  const getTimerColor = () => {
    if (timeLeft > 20) return 'text-success';
    if (timeLeft > 10) return 'text-secondary';
    return 'text-destructive timer-critical';
  };

  const getTimerProgress = () => {
    return (timeLeft / 30) * 100;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Compact Header */}
      <div className="flex justify-between items-center p-3 md:p-4 bg-background/80 backdrop-blur-sm border-b flex-shrink-0">
        <div className="text-left">
          <div className="text-xs md:text-sm text-muted-foreground">Round {currentRound}/{totalRounds}</div>
          <div className="text-lg md:text-2xl font-bold gradient-text">Score: {score}</div>
        </div>

        <div className="text-center">
          <div className={`text-2xl md:text-4xl font-bold ${getTimerColor()}`}>
            {timeLeft}s
          </div>
          <div className="w-20 md:w-32 h-1.5 md:h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ${timeLeft > 10 ? 'bg-success' : 'bg-destructive'
                }`}
              style={{ width: `${getTimerProgress()}%` }}
            ></div>
          </div>
        </div>

        <div className="text-right">
          <button
            onClick={onExit}
            className="px-2 md:px-4 py-1 md:py-2 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors text-xs md:text-sm"
          >
            Exit
          </button>
          <div className="text-xs text-muted-foreground mt-1 hidden md:block">
            (Points won't be saved)
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center justify-start min-h-full p-3 md:p-4">
          <div className="w-full max-w-4xl space-y-4 md:space-y-6">

            {/* Compact Celebrity Card */}
            <div className="celebrity-card w-full max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-6 items-center">
                {/* Smaller Image on Mobile */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 rounded-xl overflow-hidden bg-muted flex items-center justify-center flex-shrink-0">
                  {isLoading ? (
                    <div className="animate-pulse text-2xl md:text-4xl">⭐</div>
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
                    <div className="text-3xl md:text-6xl">{getCategoryEmoji(celebrity.category)}</div>
                  )}

                  {/* Fallback emoji */}
                  <div className="w-full h-full items-center justify-center text-3xl md:text-6xl hidden">
                    {getCategoryEmoji(celebrity.category)}
                  </div>
                </div>

                {/* Compact Info */}
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text mb-2 md:mb-4">
                    {celebrity.name}
                  </h2>
                  <div className="space-y-1 md:space-y-2 text-sm md:text-base">
                    {celebrity.achievements.slice(0, 2).map((achievement, index) => (
                      <div key={index} className="text-muted-foreground">
                        • {achievement}
                      </div>
                    ))}
                    {celebrity.achievements.length > 2 && (
                      <div className="text-muted-foreground text-xs">
                        +{celebrity.achievements.length - 2} more achievements
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Question */}
            <div className="text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-1 md:mb-2">
                What's their zodiac sign?
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Choose the correct zodiac sign for {celebrity.name}
              </p>
            </div>

            {/* Mobile-Optimized Zodiac Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-4 gap-2 md:gap-4 max-w-3xl w-full mx-auto pb-4">
              {zodiacSigns.map((sign) => (
                <div
                  key={sign.name}
                  onClick={() => !isAnswered && onAnswer(sign.name)}
                  className={`zodiac-card ${sign.element} ${isAnswered ? 'opacity-50 cursor-not-allowed' : ''
                    } min-h-[80px] sm:min-h-[100px] md:min-h-[120px]`}
                >
                  <div className="text-xl sm:text-2xl md:text-3xl mb-1 md:mb-2 text-center flex items-center justify-center">
                    {sign.symbol}
                  </div>
                  <div className="font-medium text-xs sm:text-sm md:text-sm text-center">
                    {sign.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};