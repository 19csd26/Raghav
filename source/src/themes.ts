/** One set of tokens drives both the page and the 3D world. Add a theme here and it appears in the switcher. */
export const TOKENS = ['bg', 'ink', 'card', 'cardInk', 'a', 'b', 'c', 'd', 'e', 'road'] as const;
export type Token = (typeof TOKENS)[number];
export type Theme = Record<Token, string> & { name: string; night?: boolean };

export const THEMES: Theme[] = [
  { name: 'Volt', bg: '#ffc928', ink: '#20124d', card: '#ffffff', cardInk: '#20124d', a: '#3557ff', b: '#ff4169', c: '#0fbf8c', d: '#ffffff', e: '#ff8416', road: '#3d2b85' },
  { name: 'Monsoon', bg: '#1fcdbd', ink: '#06283f', card: '#ffffff', cardInk: '#06283f', a: '#ff4f7b', b: '#ffd42e', c: '#2747e8', d: '#ffffff', e: '#ff8a3a', road: '#0a4a63' },
  { name: 'Gulmohar', bg: '#ff7350', ink: '#38072c', card: '#fffaf2', cardInk: '#38072c', a: '#ffd23f', b: '#6433ff', c: '#00bd9f', d: '#fff4e6', e: '#ff2b80', road: '#74153f' },
  { name: 'Night', bg: '#1d1550', ink: '#ffffff', card: '#2d2370', cardInk: '#ffffff', a: '#5b7dff', b: '#ff5c9f', c: '#27dfae', d: '#efeaff', e: '#ffb02e', road: '#0e0930', night: true },
];
