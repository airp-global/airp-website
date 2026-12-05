import { renderToString } from 'react-dom/server';
import App from './App';
export { META, OG_DESCRIPTION } from './content/site';
export const render = (path: string) => renderToString(<App path={path} />);
