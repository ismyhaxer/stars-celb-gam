import { useState, useCallback, useEffect } from 'react';
import { GameState, Celebrity, CelebrityCategory, LeaderboardEntry } from '../types/game';
import { getRandomCelebrities } from '../data/celebrities';
import { calculateZodiacSign } from '../data/zodiac';
import { useSounds } from './useSounds';
import { useDatabase } from './useDatabase';
import { zodiacSigns } from '../data/zodiac';
import { ZodiacHint } from '../data/hints';

const ROUNDS_PER_GAME = 5;
const POINTS_PER_CORRECT = 20;
const ROUND_TIME = 15;

export const useGame = () => {
  const { saveGameScore } = useDatabase();
  const [gameState, setGameState] = useState<GameState>({
    currentRound: 0,
    score: 0,
    selectedCategory: null,
    currentCelebrity: null,
    gamePhase: 'login',
    timeLeft: ROUND_TIME,
    isAnswered: false,
    lastAnswer: null,
    usedCelebrities: [],
    hasUsedHint: false, // Add this
    currentHint: null
  });

  // ✅ Track hint usage per game (not per round)
  const [hasUsedGameHint, setHasUsedGameHint] = useState(false);

  const [username, setUsername] = useState<string>('');
  const [userZodiacSign, setUserZodiacSign] = useState<string>('');
  const { playTick, playCritical, playCorrect, playIncorrect, playSelect, playGameOver } = useSounds();

  const handleHintUsed = useCallback((hint: ZodiacHint) => {
    setGameState(prev => ({
      ...prev,
      hasUsedHint: true,
      currentHint: hint
    }));
    // 🔧 FIX: Only set this to true when hint is ACTUALLY used successfully
    setHasUsedGameHint(true);
  }, []);

  const handleHintFailed = useCallback(() => {
    console.log('Ad failed to load or was skipped');
    // 🔧 FIX: Do NOT set hasUsedGameHint to true here - user should be able to try again
    // setHasUsedGameHint(true); // ❌ REMOVE this line if it exists
  }, []);

  // Define nextRound first (before it's used in useEffect)
  const nextRound = useCallback(() => {
    setGameState(prev => {
      const nextRoundNum = prev.currentRound + 1;
      const nextCelebrity = prev.usedCelebrities[nextRoundNum - 1];

      return {
        ...prev,
        currentRound: nextRoundNum,
        currentCelebrity: nextCelebrity,
        gamePhase: 'quiz',
        timeLeft: ROUND_TIME,
        isAnswered: false,
        lastAnswer: null,
        hasUsedHint: false, // ✅ Reset hint visibility for new round
        currentHint: null   // ✅ Clear hint for new round
      };
    });
  }, []);

  // ✅ Fixed Timer effect with proper feedback phase transition
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (gameState.gamePhase === 'quiz' && gameState.timeLeft > 0 && !gameState.isAnswered) {
      interval = setInterval(() => {
        setGameState(prev => {
          const newTimeLeft = prev.timeLeft - 1;

          // Play sounds based on remaining time
          if (newTimeLeft <= 5 && newTimeLeft > 0) {
            playCritical();
          } else if (newTimeLeft <= 10 && newTimeLeft > 5) {
            playTick();
          }

          // ✅ Time's up - move to feedback phase properly
          if (newTimeLeft <= 0) {
            playIncorrect();
            return {
              ...prev,
              timeLeft: 0,
              isAnswered: true,
              lastAnswer: {
                correct: false,
                selectedZodiac: 'Time\'s up!',
                correctZodiac: calculateZodiacSign(prev.currentCelebrity!.birthday).name
              },
              gamePhase: 'feedback' // ✅ This was missing - now moves to feedback phase
            };
          }

          return { ...prev, timeLeft: newTimeLeft };
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [gameState.gamePhase, gameState.timeLeft, gameState.isAnswered, playIncorrect, playTick, playCritical]);

  // ✅ Auto-advance after feedback (works for both answered and timeout scenarios)
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (gameState.gamePhase === 'feedback') {
      timeout = setTimeout(() => {
        if (gameState.currentRound >= ROUNDS_PER_GAME) {
          // Game over
          playGameOver();
          setGameState(prev => ({ ...prev, gamePhase: 'game-over' }));
        } else {
          // Next round
          nextRound();
        }
      }, 2000); // Show feedback for 2 seconds then advance
    }

    return () => clearTimeout(timeout);
  }, [gameState.gamePhase, gameState.currentRound, playGameOver, nextRound]);

  const login = useCallback((user: string, pass: string) => {
    const users = JSON.parse(localStorage.getItem('zodiac-users') || '{}');
    const userData = users[user];

    const storedPassword = typeof userData === 'string' ? userData : userData?.password;
    const storedZodiacSign = typeof userData === 'object' ? userData?.zodiacSign : null;

    if (userData && storedPassword === pass) {
      setUsername(user);
      setUserZodiacSign(storedZodiacSign || '');
      setGameState(prev => ({ ...prev, gamePhase: 'category-selection' }));
      return { success: true };
    }
    return { success: false, error: 'Invalid username or password' };
  }, []);

  const signup = useCallback((user: string, pass: string, zodiacSign?: string) => {
    const users = JSON.parse(localStorage.getItem('zodiac-users') || '{}');
    if (users[user]) {
      return { success: false, error: 'This username is already taken. Please choose a different username.' };
    }

    users[user] = {
      password: pass,
      zodiacSign: zodiacSign || null
    };
    localStorage.setItem('zodiac-users', JSON.stringify(users));
    setUsername(user);
    setUserZodiacSign(zodiacSign || '');
    setGameState(prev => ({ ...prev, gamePhase: 'category-selection' }));
    return { success: true };
  }, []);

  const selectCategory = useCallback((category: CelebrityCategory) => {
    playSelect();
    const celebrities = getRandomCelebrities(category, ROUNDS_PER_GAME);
    setGameState(prev => ({
      ...prev,
      selectedCategory: category,
      gamePhase: 'quiz',
      currentRound: 1,
      currentCelebrity: celebrities[0],
      usedCelebrities: celebrities,
      timeLeft: ROUND_TIME,
      isAnswered: false,
      // 🔧 FIX: Make sure these are reset for new games
      hasUsedHint: false,
      currentHint: null
    }));
    // 🔧 FIX: Reset the game-wide hint usage for new game
    setHasUsedGameHint(false);
  }, [playSelect]);

  const answerQuestion = useCallback((selectedZodiac: string) => {
    if (gameState.isAnswered || !gameState.currentCelebrity) return;

    const correctZodiac = calculateZodiacSign(gameState.currentCelebrity.birthday);
    const isCorrect = selectedZodiac === correctZodiac.name;

    // Play sound based on correctness
    if (isCorrect) {
      playCorrect();
    } else {
      playIncorrect();
    }

    setGameState(prev => ({
      ...prev,
      isAnswered: true,
      score: isCorrect ? prev.score + POINTS_PER_CORRECT : prev.score,
      lastAnswer: {
        correct: isCorrect,
        selectedZodiac,
        correctZodiac: correctZodiac.name
      },
      gamePhase: 'feedback'
    }));
  }, [gameState.isAnswered, gameState.currentCelebrity, playCorrect, playIncorrect]);

  const calculateGrade = useCallback((score: number): string => {
    const percentage = (score / (ROUNDS_PER_GAME * POINTS_PER_CORRECT)) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C+';
    if (percentage >= 40) return 'C';
    if (percentage >= 30) return 'D';
    return 'F';
  }, []);

  const saveScore = useCallback(async () => {
    const percentage = (gameState.score / (ROUNDS_PER_GAME * POINTS_PER_CORRECT)) * 100;
    const grade = calculateGrade(gameState.score);
    const leaderboard = JSON.parse(localStorage.getItem('zodiac-leaderboard') || '[]');
    const existingUserIndex = leaderboard.findIndex((entry: LeaderboardEntry) => entry.username === username);

    if (existingUserIndex >= 0) {
      // Add to existing user's cumulative score
      leaderboard[existingUserIndex].score += gameState.score;
      leaderboard[existingUserIndex].gamesPlayed = (leaderboard[existingUserIndex].gamesPlayed || 1) + 1;
      leaderboard[existingUserIndex].percentage = Math.round((leaderboard[existingUserIndex].score / (leaderboard[existingUserIndex].gamesPlayed * ROUNDS_PER_GAME * POINTS_PER_CORRECT)) * 100);
      leaderboard[existingUserIndex].grade = calculateGrade(leaderboard[existingUserIndex].score);
      leaderboard[existingUserIndex].date = new Date().toISOString();
      // Update zodiac sign (in case user changed it)
      leaderboard[existingUserIndex].zodiacSign = userZodiacSign;
    } else {
      // Create new entry
      const entry: LeaderboardEntry = {
        username,
        zodiacSign: userZodiacSign, // Add zodiac sign here
        score: gameState.score,
        percentage: Math.round(percentage),
        date: new Date().toISOString(),
        grade,
        gamesPlayed: 1
      };
      leaderboard.push(entry);
    }

    leaderboard.sort((a: LeaderboardEntry, b: LeaderboardEntry) => b.score - a.score);
    localStorage.setItem('zodiac-leaderboard', JSON.stringify(leaderboard.slice(0, 10)));

    console.log('Saving score for user:', username);
    if (!username) {
      console.error('No username found when saving score');
      return { success: false, error: 'No username' };
    }

    const result = await saveGameScore(
      username,
      gameState.score,
      gameState.selectedCategory || undefined
    );

    console.log('Database save result:', result);
    return result;
  }, [username, userZodiacSign, gameState.score, gameState.selectedCategory, saveGameScore, calculateGrade]);

  const resetGame = useCallback(() => {
    playSelect();
    setGameState({
      currentRound: 0,
      score: 0,
      selectedCategory: null,
      currentCelebrity: null,
      gamePhase: 'category-selection',
      timeLeft: ROUND_TIME,
      isAnswered: false,
      lastAnswer: null,
      usedCelebrities: [],
      hasUsedHint: false,
      currentHint: null
    });
    setHasUsedGameHint(false); // ✅ Reset game hint usage
  }, [playSelect]);

  const exitGame = useCallback(() => {
    playSelect();
    setGameState(prev => ({
      ...prev,
      gamePhase: 'category-selection',
      currentRound: 0,
      score: 0,
      selectedCategory: null,
      currentCelebrity: null,
      timeLeft: ROUND_TIME,
      isAnswered: false,
      lastAnswer: null,
      usedCelebrities: [],
      hasUsedHint: false,
      currentHint: null
    }));
    setHasUsedGameHint(false); // ✅ Reset game hint usage
  }, [playSelect]);

  const showLeaderboard = useCallback(() => {
    playSelect();
    setGameState(prev => ({ ...prev, gamePhase: 'leaderboard' }));
  }, [playSelect]);

  const logout = useCallback(() => {
    playSelect();
    setUsername('');
    setUserZodiacSign('');
    setGameState({
      currentRound: 0,
      score: 0,
      selectedCategory: null,
      currentCelebrity: null,
      gamePhase: 'login',
      timeLeft: ROUND_TIME,
      isAnswered: false,
      lastAnswer: null,
      usedCelebrities: [],
      hasUsedHint: false,
      currentHint: null
    });
    setHasUsedGameHint(false); // ✅ Reset game hint usage
  }, [playSelect]);

  // ✅ Helper function to get correct zodiac sign for current celebrity
  const getCurrentCelebrityZodiacSign = useCallback((): string | null => {
    if (!gameState.currentCelebrity) return null;
    return calculateZodiacSign(gameState.currentCelebrity.birthday).name;
  }, [gameState.currentCelebrity]);

  return {
    gameState,
    username,
    login,
    signup,
    logout,
    selectCategory,
    answerQuestion,
    calculateGrade,
    saveScore,
    resetGame,
    exitGame,
    showLeaderboard,
    ROUNDS_PER_GAME,
    POINTS_PER_CORRECT,
    handleHintUsed,
    handleHintFailed,
    getCurrentCelebrityZodiacSign,
    hasUsedGameHint // ✅ Make sure this is exported
  };
};