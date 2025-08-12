import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSounds } from '@/hooks/useSounds';
import { zodiacSigns } from '@/data/zodiac';

interface LoginScreenProps {
  onLogin: (username: string, password: string) => { success: boolean; error?: string };
  onSignup: (username: string, password: string, zodiacSign?: string) => { success: boolean; error?: string };
}

export const LoginScreen = ({ onLogin, onSignup }: LoginScreenProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [zodiacSign, setZodiacSign] = useState('');
  const [error, setError] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const { playSelect, playIncorrect } = useSounds();

  const validatePassword = (password: string): string | null => {
    if (password.length < 8) return 'Password must be at least 8 characters long';
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
    if (!/[0-9]/.test(password)) return 'Password must contain at least one number';
    if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password)) return 'Password must contain at least one special character';
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSelect();
    
    if (!username || !password) {
      setError('Please enter both username and password');
      playIncorrect();
      return;
    }

    if (isSignup) {
      const passwordError = validatePassword(password);
      if (passwordError) {
        setError(passwordError);
        playIncorrect();
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match');
        playIncorrect();
        return;
      }

      if (!zodiacSign) {
        setError('Please select your zodiac sign');
        playIncorrect();
        return;
      }
      
      const result = onSignup(username, password, zodiacSign);
      if (!result.success) {
        setError(result.error || 'Signup failed');
        playIncorrect();
      }
    } else {
      const result = onLogin(username, password);
      if (!result.success) {
        setError(result.error || 'Login failed');
        playIncorrect();
      }
    }
  };

  const toggleMode = () => {
    playSelect();
    setIsSignup(!isSignup);
    setError('');
    setConfirmPassword('');
    setZodiacSign('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20"></div>
      
      {/* Centered Content */}
      <div className="flex-1 flex items-center justify-center p-3 md:p-4">
        <Card className="relative w-full max-w-md backdrop-blur-lg border-card-border">
          {/* Header */}
          <div className="text-center p-4 sm:p-6 md:p-8 pb-3 sm:pb-4 md:pb-6">
            <div className="text-4xl sm:text-5xl md:text-6xl mb-3 md:mb-4 floating-animation">⭐</div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">
              Celebrity Zodiac
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Guess the zodiac signs of your favorite celebrities!
            </p>
          </div>

          {/* Form */}
          <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 md:pb-8">
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-card/50 border-card-border h-11 md:h-12 text-base"
                />
              </div>
              
              <div>
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-card/50 border-card-border h-11 md:h-12 text-base"
                />
              </div>

              {isSignup && (
                <>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    Password must contain: 8+ characters, uppercase, lowercase, number, and special character
                  </div>
                  <div>
                    <Input
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-card/50 border-card-border h-11 md:h-12 text-base"
                    />
                  </div>
                  
                  {/* Zodiac Sign Selection - Mobile Optimized */}
                  <div>
                    <Select value={zodiacSign} onValueChange={setZodiacSign}>
                      <SelectTrigger className="w-full bg-card/50 border-card-border h-11 md:h-12 text-base">
                        <SelectValue placeholder="Select your zodiac sign ⭐" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[200px] md:max-h-[300px]">
                        {zodiacSigns.map((sign) => (
                          <SelectItem key={sign.name} value={sign.name}>
                            <span className="flex items-center gap-2">
                              <span className="text-base md:text-lg">{sign.symbol}</span>
                              <span className="text-sm md:text-base">{sign.name}</span>
                              <span className="text-xs text-muted-foreground ml-1 hidden sm:inline">
                                ({sign.element})
                              </span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {error && (
                <div className="text-destructive text-sm text-center bg-destructive/10 p-2 md:p-3 rounded-lg">
                  {error}
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full btn-primary text-base md:text-lg py-3 md:py-4"
              >
                {isSignup ? 'Create Cosmic Account' : 'Enter the Cosmic Game'}
              </Button>
            </form>

            <div className="mt-4 md:mt-6 text-center">
              <Button 
                type="button"
                onClick={toggleMode}
                className="text-sm text-muted-foreground hover:text-primary transition-colors bg-transparent border-0 p-0 h-auto underline"
              >
                {isSignup ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};