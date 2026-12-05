import { en } from './en';
import type { Dict, H } from './en';
import { ko } from './ko';
import { ru } from './ru';
import { tr } from './tr';

export type { Dict, H };
export type Lang = 'en' | 'tr' | 'ru' | 'ko';
export const LANGS: Lang[] = ['en', 'tr', 'ru', 'ko'];
export const DICTS: Record<Lang, Dict> = { en, tr, ru, ko };

/** "/tr/faq/" -> ["tr", "/faq/"]. English has no prefix. */
export const splitLang = (p: string): [Lang, string] => {
  const m = p.match(/^\/(tr|ru|ko)(\/.*)?$/);
  return m ? [m[1] as Lang, m[2] || '/'] : ['en', p];
};
export const withLang = (l: Lang, p: string) => (l === 'en' ? p : `/${l}${p}`);

/** The language is fixed for a page load (switching reloads), so a module value is enough, on the server too. */
let current: Lang = 'en';
export const setLang = (l: Lang) => { current = l; };
export const getLang = () => current;
export const useT = () => DICTS[current];
export const t = () => DICTS[current];
