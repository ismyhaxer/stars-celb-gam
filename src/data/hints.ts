// 🔧 CREATE THIS FILE IF MISSING: src/data/hints.ts
export interface ZodiacHint {
  sign: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  hint: string;
  celebrity: string;
}

export const zodiacHints: Record<string, ZodiacHint> = {
  'Aries': {
    sign: 'Aries',
    element: 'Fire',
    hint: "They're part of a fiery sign known for bold moves — same as Lady Gaga.",
    celebrity: 'Lady Gaga'
  },
  'Taurus': {
    sign: 'Taurus',
    element: 'Earth',
    hint: "Grounded and persistent, they share an Earth sign with Adele.",
    celebrity: 'Adele'
  },
  'Gemini': {
    sign: 'Gemini',
    element: 'Air',
    hint: "An airy communicator, just like Johnny Depp.",
    celebrity: 'Johnny Depp'
  },
  'Cancer': {
    sign: 'Cancer',
    element: 'Water',
    hint: "A water sign with deep emotions — think Ariana Grande vibes.",
    celebrity: 'Ariana Grande'
  },
  'Leo': {
    sign: 'Leo',
    element: 'Fire',
    hint: "Fire sign royalty, same as Jennifer Lopez.",
    celebrity: 'Jennifer Lopez'
  },
  'Virgo': {
    sign: 'Virgo',
    element: 'Earth',
    hint: "An Earth sign with perfectionist streaks, like Beyoncé.",
    celebrity: 'Beyoncé'
  },
  'Libra': {
    sign: 'Libra',
    element: 'Air',
    hint: "Air sign charmers, in the same league as Kim Kardashian.",
    celebrity: 'Kim Kardashian'
  },
  'Scorpio': {
    sign: 'Scorpio',
    element: 'Water',
    hint: "A water sign with magnetic intensity — like Drake.",
    celebrity: 'Drake'
  },
  'Sagittarius': {
    sign: 'Sagittarius',
    element: 'Fire',
    hint: "Fire sign adventurers, sharing a sign with Taylor Swift.",
    celebrity: 'Taylor Swift'
  },
  'Capricorn': {
    sign: 'Capricorn',
    element: 'Earth',
    hint: "Earth sign climbers, just like Michelle Obama.",
    celebrity: 'Michelle Obama'
  },
  'Aquarius': {
    sign: 'Aquarius',
    element: 'Air',
    hint: "An air sign with visionary flair — same as Harry Styles.",
    celebrity: 'Harry Styles'
  },
  'Pisces': {
    sign: 'Pisces',
    element: 'Water',
    hint: "A dreamy water sign, like Rihanna.",
    celebrity: 'Rihanna'
  }
};