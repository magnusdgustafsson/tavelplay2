import './c64.css';
import './light.css';
import './arena.css';
import './xmas.css';

export type ThemeId = 'c64' | 'light' | 'arena' | 'xmas';

export const THEMES: { id: ThemeId; name: string; description: string; logo: string }[] = [
  { id: 'c64', name: 'C64 Retro', description: 'Pixel font, grey retro look', logo: 'logo.svg' },
  { id: 'light', name: 'Modern Light', description: 'Clean, bright and easy to read', logo: 'logo.svg' },
  { id: 'arena', name: 'Arena', description: 'Scoreboard style with glowing numbers', logo: 'logo-neon.png' },
  { id: 'xmas', name: 'Jul', description: 'C64 with a Christmas twist', logo: 'logo.svg' },
];

/** Seasonal themes can rename awards and swap their icons. */
export const THEME_AWARDS: Partial<Record<ThemeId, Record<string, { icon: string; name: string }>>> = {
  xmas: {
    pig: { icon: 'xmas_ham', name: 'Julskinka' },
    star: { icon: 'xmas_star', name: 'Stjärngosse' },
  },
};

export function themeInfo(id: ThemeId) {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
