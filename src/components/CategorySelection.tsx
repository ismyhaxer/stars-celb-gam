import { CelebrityCategory } from '../types/game';

interface CategorySelectionProps {
  onSelectCategory: (category: CelebrityCategory) => void;
  onShowLeaderboard: () => void;
  onLogout: () => void;
}

const categories = [
  { id: 'actors' as CelebrityCategory, name: 'Actors', emoji: '🎭', gradient: 'from-primary to-primary-glow' },
  { id: 'singers' as CelebrityCategory, name: 'Singers', emoji: '🎤', gradient: 'from-secondary to-secondary-glow' },
  { id: 'footballers' as CelebrityCategory, name: 'Footballers', emoji: '⚽', gradient: 'from-accent to-accent-glow' },
  { id: 'basketball' as CelebrityCategory, name: 'Basketball', emoji: '🏀', gradient: 'from-fire to-orange-400' },
  { id: 'wwe' as CelebrityCategory, name: 'WWE', emoji: '🤼', gradient: 'from-earth to-green-400' },
  { id: 'ufc' as CelebrityCategory, name: 'UFC', emoji: '🥊', gradient: 'from-water to-cyan-400' },
  { id: 'kdrama' as CelebrityCategory, name: 'K-Drama', emoji: '🇰🇷', gradient: 'from-water to-pink-400' }
];

export const CategorySelection = ({ onSelectCategory, onShowLeaderboard, onLogout }: CategorySelectionProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 text-center p-4 md:p-6 border-b bg-background/80 backdrop-blur-sm">
        <div className="text-4xl md:text-6xl mb-3 md:mb-4 floating-animation">⭐</div>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold gradient-text mb-2 md:mb-4">
          Choose Your Category
        </h1>
        <p className="text-base md:text-xl text-muted-foreground mb-2">
          Choose your celebrity category
        </p>
        <p className="text-sm md:text-base text-muted-foreground">
          5 rounds • 30 seconds each • 20 points per correct answer
        </p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center justify-start min-h-full p-3 md:p-4">
          <div className="w-full max-w-4xl space-y-4 md:space-y-6">

            {/* Category Grid - Mobile Optimized */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 w-full">
              {categories.map((category) => (
                <div
                  key={category.id}
                  onClick={() => onSelectCategory(category.id)}
                  className="category-card group min-h-[140px] sm:min-h-[160px] md:min-h-[180px]"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl`}></div>

                  <div className="relative z-10 text-center h-full flex flex-col justify-center p-3 md:p-4">
                    <div className="text-3xl sm:text-4xl md:text-6xl mb-2 md:mb-4 floating-animation">
                      {category.emoji}
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-1 md:mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      Guess the zodiac signs
                    </p>
                  </div>

                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient} rounded-b-2xl opacity-60`}></div>
                </div>
              ))}
            </div>

            {/* Helper Text */}
            <div className="text-center text-sm md:text-base text-muted-foreground">
              Click any category to start your cosmic journey!
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="flex-shrink-0 p-3 md:p-4 border-t bg-background/80 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <button
            onClick={onShowLeaderboard}
            className="btn-accent px-4 md:px-6 py-3 rounded-lg flex-1 text-sm md:text-base"
          >
            View Leaderboard 🏆
          </button>
          <button
            onClick={onLogout}
            className="border border-border px-4 md:px-6 py-3 rounded-lg bg-background hover:bg-accent transition-colors flex-1 text-sm md:text-base"
          >
            Logout 🚪
          </button>
        </div>
      </div>
    </div>
  );
};