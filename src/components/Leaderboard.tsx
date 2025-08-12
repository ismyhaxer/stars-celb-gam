import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { LeaderboardEntry } from '../types/game';
import { useDatabase } from '@/hooks/useDatabase';
import { zodiacSigns } from '@/data/zodiac';

interface LeaderboardProps {
  onBack: () => void;
  onLogout: () => void;
  refreshTrigger?: number;
}

export const Leaderboard = ({ onBack, onLogout, refreshTrigger }: LeaderboardProps) => {
  const [scores, setScores] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const { getLeaderboard } = useDatabase();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      // ✅ REMOVED THE LIMIT - fetch ALL users
      const data = await getLeaderboard();
      setScores(data);
      setLoading(false);
    };

    fetchLeaderboard();
  }, [refreshTrigger, getLeaderboard]);

  const getPositionEmoji = (position: number): string => {
    const emojis = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
    return emojis[position - 1] || '📍';
  };

  const getGradeColor = (grade: string): string => {
    if (grade.startsWith('A')) return 'text-success';
    if (grade.startsWith('B')) return 'text-primary';
    if (grade.startsWith('C')) return 'text-secondary';
    return 'text-destructive';
  };

  const getZodiacSymbol = (zodiacName: string | undefined): string => {
    if (!zodiacName) return '⭐';
    const zodiac = zodiacSigns.find(sign => sign.name === zodiacName);
    return zodiac?.symbol || '⭐';
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-3 md:p-4">
        <div className="text-center">
          <div className="text-4xl md:text-6xl mb-4 floating-animation">🏆</div>
          <p className="text-muted-foreground">Loading all players...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 text-center p-4 md:p-6 border-b bg-background/80 backdrop-blur-sm">
        <div className="text-4xl md:text-6xl mb-2 md:mb-4 floating-animation">🏆</div>
        <h1 className="text-2xl md:text-4xl font-bold gradient-text mb-1 md:mb-2">
          Leaderboard
        </h1>
        <p className="text-sm md:text-base text-muted-foreground">
          All {scores.length} cosmic scholars ranked by performance
        </p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-3 md:p-4">
          {scores.length === 0 ? (
            <div className="celebrity-card text-center mt-4">
              <div className="text-4xl md:text-6xl mb-4">⭐</div>
              <h3 className="text-lg md:text-xl font-bold mb-2">No scores yet!</h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Be the first to complete a game and claim your spot on the leaderboard.
              </p>
            </div>
          ) : (
            <div className="space-y-3 md:space-y-4">
              {scores.map((entry, index) => (
                <div key={`${entry.username}-${entry.id || entry.date}`} className="celebrity-card">
                  {/* Mobile Layout - Stacked */}
                  <div className="block sm:hidden">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="text-xl font-bold text-muted-foreground">
                          #{index + 1}
                        </div>
                        <div className="text-2xl">
                          {getPositionEmoji(index + 1)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="font-bold text-base gradient-text">
                              {entry.username}
                            </div>
                            <div className="text-lg" title={entry.zodiacSign || 'Unknown'}>
                              {getZodiacSymbol(entry.zodiacSign)}
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {formatDate(entry.date)}
                          </div>
                        </div>
                      </div>
                      <div className={`text-lg font-bold ${getGradeColor(entry.grade)}`}>
                        {entry.grade}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="font-bold text-lg gradient-text">
                          {entry.score}
                        </div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                      
                      <div>
                        <div className="font-bold text-lg text-primary">
                          {entry.percentage}%
                        </div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                      
                      <div>
                        <div className="font-bold text-lg text-accent">
                          {entry.gamesPlayed}
                        </div>
                        <div className="text-xs text-muted-foreground">Games</div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Layout - Horizontal */}
                  <div className="hidden sm:flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-xl font-bold text-muted-foreground min-w-[3rem]">
                        #{index + 1}
                      </div>
                      <div className="text-3xl">
                        {getPositionEmoji(index + 1)}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="font-bold text-lg gradient-text">
                            {entry.username}
                          </div>
                          <div className="text-xl" title={entry.zodiacSign || 'Unknown'}>
                            {getZodiacSymbol(entry.zodiacSign)}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(entry.date)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-center">
                      <div>
                        <div className="font-bold text-xl gradient-text">
                          {entry.score}
                        </div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                      
                      <div>
                        <div className="font-bold text-xl text-accent">
                          {entry.gamesPlayed}
                        </div>
                        <div className="text-xs text-muted-foreground">Games</div>
                      </div>

                      <div>
                        <div className="font-bold text-xl text-primary">
                          {entry.percentage}%
                        </div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>

                      <div>
                        <div className={`font-bold text-xl ${getGradeColor(entry.grade)}`}>
                          {entry.grade}
                        </div>
                        <div className="text-xs text-muted-foreground">Grade</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* End of List Indicator */}
              {scores.length > 0 && (
                <div className="text-center mt-8 p-4 text-muted-foreground border-t border-dashed">
                  <div className="text-3xl mb-2">🌟</div>
                  <p className="font-semibold">End of Leaderboard</p>
                  <p className="text-sm">All {scores.length} cosmic scholars shown above</p>
                  <div className="text-2xl mt-2">🏆</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="flex-shrink-0 p-3 md:p-4 border-t bg-background/80 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Button 
            onClick={onBack}
            className="btn-primary flex-1 py-3"
          >
            Back to Game ⭐
          </Button>
          <Button 
            onClick={onLogout}
            variant="outline"
            className="flex-1 py-3"
          >
            Logout 🚪
          </Button>
        </div>
      </div>
    </div>
  );
};