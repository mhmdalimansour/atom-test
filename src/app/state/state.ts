import { atom } from '../atom';

export const themeAtom = atom<'light' | 'dark'>('theme', 'light');
