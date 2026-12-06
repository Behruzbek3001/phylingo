import { useCallback } from 'react';
import type { Language } from '../types';
import { useProgress } from '../state/store';
import { translate, tr, type TFn, type TVars } from './lang';

export { translate, T, getLang, tr } from './lang';
export type { TFn, TVars } from './lang';

/** React hook: a translate function bound to the student's language. See ./lang.ts for the format. */
export function useT(): TFn {
  const lang = useProgress().settings.language;
  return useCallback((key: string, vars?: TVars) => translate(lang, key, vars), [lang]);
}

export const useLang = () => useProgress().settings.language;

/** For code outside React. */
export const tNow: TFn = tr;

export const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'uz', label: 'Oʻzbekcha' },
];
