import { useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { LeaderboardEntry } from '@/types/game';

export interface GameSession {
  id?: string;
  username: string;
  score: number;
  category?: string;
  completed_at: string;
}

export const useDatabase = () => {
  const calculateGrade = (averageScore: number): string => {
    const percentage = averageScore;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C+';
    if (percentage >= 40) return 'C';
    if (percentage >= 30) return 'D';
    return 'F';
  };

  const getUserZodiacSign = (username: string): string | null => {
    try {
      const users = JSON.parse(localStorage.getItem('zodiac-users') || '{}');
      const userData = users[username];

      // Handle both old format (string) and new format (object)
      if (typeof userData === 'object' && userData?.zodiacSign) {
        return userData.zodiacSign;
      }
      return null;
    } catch (error) {
      console.error('Error getting zodiac sign:', error);
      return null;
    }
  };

  const saveGameScore = useCallback(async (username: string, score: number, category?: string) => {
    try {
      console.log('🎯 Starting saveGameScore for:', { username, score, category });

      // Get zodiac sign from localStorage
      const zodiacSign = getUserZodiacSign(username);
      console.log('🌟 Retrieved zodiac sign:', zodiacSign);

      // Insert game session
      console.log('💾 Inserting game session...');
      const { error: sessionError } = await supabase
        .from('game_sessions')
        .insert({
          username,
          score,
          category,
          completed_at: new Date().toISOString()
        });

      if (sessionError) {
        console.error('❌ Game session error:', sessionError);
        throw sessionError;
      }
      console.log('✅ Game session saved successfully');

      // Check if user exists in leaderboard
      console.log('🔍 Checking if user exists in leaderboard...');
      const { data: existingUser, error: fetchError } = await supabase
        .from('leaderboard')
        .select('*')
        .eq('username', username)
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') {
        console.error('❌ Fetch user error:', fetchError);
        throw fetchError;
      }

      if (existingUser) {
        console.log('👤 Existing user found, updating...', existingUser);
        // Update existing user
        const newTotalScore = existingUser.total_score + score;
        const newGamesPlayed = existingUser.games_played + 1;
        const newAverageScore = newTotalScore / newGamesPlayed;
        const maxPossiblePerGame = 100;
        const newPercentage = Math.round((newAverageScore / maxPossiblePerGame) * 100);
        const newGrade = calculateGrade(newAverageScore);

        const updateData = {
          total_score: newTotalScore,
          games_played: newGamesPlayed,
          average_score: newAverageScore,
          percentage: newPercentage,
          grade: newGrade,
          zodiac_sign: zodiacSign,
          last_played: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        console.log('📝 Updating user with data:', updateData);

        const { error: updateError } = await supabase
          .from('leaderboard')
          .update(updateData)
          .eq('username', username);

        if (updateError) {
          console.error('❌ Update user error:', updateError);
          throw updateError;
        }
        console.log('✅ User updated successfully');
      } else {
        console.log('🆕 New user, creating leaderboard entry...');
        // Create new user entry
        const maxPossiblePerGame = 100;
        const percentage = Math.round((score / maxPossiblePerGame) * 100);
        const grade = calculateGrade(score);

        const insertData = {
          username,
          zodiac_sign: zodiacSign,
          total_score: score,
          games_played: 1,
          average_score: score,
          percentage,
          grade,
          last_played: new Date().toISOString()
        };

        console.log('📝 Inserting new user with data:', insertData);

        const { error: insertError } = await supabase
          .from('leaderboard')
          .insert(insertData);

        if (insertError) {
          console.error('❌ Insert user error:', insertError);
          throw insertError;
        }
        console.log('✅ New user created successfully');
      }

      return { success: true };
    } catch (error) {
      console.error('💥 Error saving game score:', error);

      // Log the full error details
      if (error && typeof error === 'object') {
        console.error('Error details:', JSON.stringify(error, null, 2));
      }

      return { success: false, error };
    }
  }, []);

  // ✅ REMOVED LIMIT - Fetch ALL users
  const getLeaderboard = useCallback(async (): Promise<LeaderboardEntry[]> => {
    try {
      console.log('🏆 Fetching leaderboard...');

      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .order('total_score', { ascending: false });

      if (error) {
        console.error('❌ Leaderboard fetch error:', error);
        throw error;
      }

      console.log('✅ Leaderboard fetched successfully:', data?.length || 0, 'users');
      console.log('📊 Raw data sample:', data?.slice(0, 2));

      // Map database fields to match LeaderboardEntry interface
      const mappedData = (data || []).map(item => ({
        id: item.id,
        username: item.username,
        zodiacSign: item.zodiac_sign || undefined,
        score: item.total_score,
        total_score: item.total_score,
        gamesPlayed: item.games_played || 1,
        games_played: item.games_played,
        average_score: item.average_score,
        percentage: item.percentage,
        grade: item.grade,
        date: item.last_played,
        last_played: item.last_played,
        created_at: item.created_at,
        updated_at: item.updated_at
      }));

      console.log('🔄 Mapped data sample:', mappedData?.slice(0, 2));
      return mappedData;
    } catch (error) {
      console.error('💥 Error fetching leaderboard:', error);
      return [];
    }
  }, []);

  const getUserStats = useCallback(async (username: string): Promise<LeaderboardEntry | null> => {
    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .eq('username', username)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      if (data) {
        return {
          id: data.id,
          username: data.username,
          zodiacSign: data.zodiac_sign || undefined, // ✅ Include zodiac sign
          score: data.total_score,
          total_score: data.total_score,
          gamesPlayed: data.games_played || 1,
          games_played: data.games_played,
          average_score: data.average_score,
          percentage: data.percentage,
          grade: data.grade,
          date: data.last_played,
          last_played: data.last_played,
          created_at: data.created_at,
          updated_at: data.updated_at
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching user stats:', error);
      return null;
    }
  }, []);

  const clearLeaderboard = useCallback(async () => {
    try {
      const { error } = await supabase
        .from('leaderboard')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000');

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Error clearing leaderboard:', error);
      return { success: false, error };
    }
  }, []);

  return {
    saveGameScore,
    getLeaderboard,
    getUserStats,
    clearLeaderboard
  };
};