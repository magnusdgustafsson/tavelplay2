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
    crown: { icon: 'xmas_tomtefar', name: 'Tomtefar (Most Wins)' },
    assist: { icon: 'xmas_nisse', name: 'Tomtenisse (Most Assists)' },
    best_def: { icon: 'xmas_snogubbe', name: 'Snögubben (Best Defender)' },
    mvp: { icon: 'xmas_jultomten', name: 'Jultomten (MVP)' },
    best_gk: { icon: 'xmas_grinchen', name: 'Grinchen (Best Goalkeeper)' },
    pig: { icon: 'xmas_ham', name: 'Julskinka (Pig)' },
    star: { icon: 'xmas_star', name: 'Stjärngosse (Most Points)' },
    bullseye: { icon: 'xmas_rudolf', name: 'Rudolf (Most Goals)' },
    hat: { icon: 'xmas_hat', name: 'Tomteluva (Hattrick)' },
    ...Object.fromEntries(
      [2, 3, 4, 5, 6, 7, 8, 9].map((n) => [`hat_${n}`, { icon: `xmas_hat_${n}`, name: `Tomteluva ×${n} (Hattricks)` }]),
    ),
  },
};

export function themeInfo(id: ThemeId) {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
