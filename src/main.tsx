import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// solo el alfabeto latino: cubre tildes, ñ, ¡ y ¿
import '@fontsource/bowlby-one/latin-400.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/caveat/latin-700.css';
import './index.css';
import App from './App';

const raiz = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
// en producción el HTML ya viene dibujado; en desarrollo está vacío
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
