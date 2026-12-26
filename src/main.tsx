import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import '@fontsource/bowlby-one/400.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/700.css';
import '@fontsource/caveat/700.css';
import './index.css';
import { Header, Footer, BotonFlotante } from './components/Marco';
import { Hero } from './components/Hero';
import { Franja, Campo, Nombre } from './components/Secciones';
import { Momentos } from './components/Momentos';
import { DondeComprar } from './components/DondeComprar';
import { Negocio } from './components/Negocio';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Franja />
        <Campo />
        <Nombre />
        <Momentos />
        <DondeComprar />
        <Negocio />
      </main>
      <Footer />
      <BotonFlotante />
    </MotionConfig>
  </StrictMode>,
);
