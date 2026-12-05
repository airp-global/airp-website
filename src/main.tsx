import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/geist-mono/wght.css';
import '@fontsource/instrument-serif/400-italic.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import App from './App';
import { setLang, splitLang } from './i18n';
import { normalize } from './lib/router';

const el = document.getElementById('root')!;
const [lang, rest] = splitLang(location.pathname);
setLang(lang);
const app = <App path={normalize(rest)} />;
if (el.firstElementChild) hydrateRoot(el, app);
else createRoot(el).render(app);
