import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Header, Footer, BotonFlotante } from './components/Marco';
import { Hero } from './components/Hero';
import { Franja, Campo, Nombre } from './components/Secciones';
import { Momentos } from './components/Momentos';
import { DondeComprar } from './components/DondeComprar';
import { Negocio } from './components/Negocio';

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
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
    </LazyMotion>
  );
}
