import { renderToString } from 'react-dom/server';
import App from './App';
import fotos from './data/fotos.json';
import { TAMANO_BOLSA } from './components/Hero';

export const render = () => renderToString(<App />);
export const bolsaPrincipal = { anchos: fotos['bolsa-sal'].anchos, sizes: TAMANO_BOLSA };
