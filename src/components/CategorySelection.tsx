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
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        
        {/* Header Section - Centered */}
        <div className="text-center mb-12">
          <div className="text-6xl md:text-8xl mb-6 floating-animation">⭐</div>
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
            Choose Your Category
          </h1>
          <div className="space-y-2">
            <p className="text-lg md:text-xl text-muted-foreground">
              Choose your celebrity category and test your zodiac knowledge
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-sm md:text-base text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="text-accent">•</span> 5 rounds
              </span>
              <span className="flex items-center gap-1">
                <span className="text-accent">•</span> 15 seconds each
              </span>
              <span className="flex items-center gap-1">
                <span className="text-accent">•</span> 20 points per correct answer
              </span>
            </div>
          </div>
        </div>

        {/* Categories Grid - Perfectly Centered */}
        <div className="flex justify-center mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-5xl">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className="category-card group cursor-pointer transform transition-all duration-300 hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl`}></div>
                
                <div className="relative z-10 text-center p-6">
                  <div className="text-5xl md:text-6xl mb-4 floating-animation transform group-hover:scale-110 transition-transform duration-300">
                    {category.emoji}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    Guess the zodiac signs
                  </p>
                </div>

                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient} rounded-b-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Instruction Text - Centered */}
        <div className="text-center mb-8">
          <p className="text-sm md:text-base text-muted-foreground animate-pulse">
            ✨ Click any category to start your cosmic journey! ✨
          </p>
        </div>

        {/* Action Buttons - Centered */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onShowLeaderboard}
            className="btn-accent px-8 py-3 rounded-xl font-semibold text-base min-w-[200px] transform transition-all duration-300 hover:scale-105"
          >
            View Leaderboard 🏆
          </button>
          <button 
            onClick={onLogout}
            className="border border-border px-8 py-3 rounded-xl bg-background hover:bg-accent transition-all duration-300 font-semibold text-base min-w-[200px] transform hover:scale-105"
          >
            Logout 🚪
          </button>
        </div>

      </div>
    </div>
  );
};