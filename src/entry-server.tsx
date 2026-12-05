import { renderToString } from 'react-dom/server';
import App from './App';
import { DICTS, LANGS, setLang, withLang } from './i18n';
import type { Lang } from './i18n';
export { META } from './content/site';
export { DICTS, LANGS, withLang };
export const render = (path: string, lang: Lang) => { setLang(lang); return renderToString(<App path={path} />); };
