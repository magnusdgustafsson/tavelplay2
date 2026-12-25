import './c64.css';
import './light.css';
import './arena.css';
import './xmas.css';

/** What the user picks in Settings. */
export type ThemeId = 'c64' | 'light' | 'arena' | 'seasonal';
/** What is actually shown: the picked theme, or for "seasonal" the theme of the season. */
export type AppliedTheme = 'c64' | 'light' | 'arena' | 'xmas';

export const THEMES: { id: ThemeId; name: string; description: string }[] = [
  { id: 'c64', name: 'C64 Retro', description: 'Pixel font, grey retro look' },
  { id: 'light', name: 'Modern Light', description: 'Clean, bright and easy to read' },
  { id: 'arena', name: 'Arena', description: 'Scoreboard style with glowing numbers' },
  { id: 'seasonal', name: 'Seasonal', description: 'Changes with the season – Christmas in December' },
];

const APPLIED: Record<AppliedTheme, { name: string; logo: string }> = {
  c64: { name: 'C64 Retro', logo: 'logo.svg' },
  light: { name: 'Modern Light', logo: 'logo.svg' },
  arena: { name: 'Arena', logo: 'logo-neon.png' },
  xmas: { name: 'Jul', logo: 'logo.svg' },
};

/**
 * Seasons for the "Seasonal" theme. Add a new season here (with its own
 * CSS file) and it switches on by itself during its months (1 = January).
 */
export const SEASONS: { theme: AppliedTheme; name: string; months: number[] }[] = [
  { theme: 'xmas', name: 'Jul', months: [12] },
];

/** Shown by "Seasonal" outside every season. */
export const SEASONAL_FALLBACK: AppliedTheme = 'c64';

export function currentSeason(date: Date = new Date()) {
  return SEASONS.find((s) => s.months.includes(date.getMonth() + 1)) ?? null;
}

export function resolveTheme(id: ThemeId | string, date: Date = new Date()): AppliedTheme {
  if (id === 'seasonal') return currentSeason(date)?.theme ?? SEASONAL_FALLBACK;
  return id in APPLIED ? (id as AppliedTheme) : 'c64';
}

/** Seasonal themes can rename awards and swap their icons. */
export const THEME_AWARDS: Partial<Record<AppliedTheme, Record<string, { icon: string; name: string }>>> = {
  xmas: {
    crown: { icon: 'xmas_tomtefar', name: 'Tomtefar (Most Wins)' },
    assist: { icon: 'xmas_nisse', name: 'Tomtenisse (Most Assists)' },
    best_def: { icon: 'xmas_snogubbe', name: 'Snögubben (Best Defender)' },
    mvp: { icon: 'xmas_mcclane', name: 'John McClane (MVP)' },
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

export function themeInfo(id: AppliedTheme) {
  return APPLIED[id] ?? APPLIED.c64;
}
