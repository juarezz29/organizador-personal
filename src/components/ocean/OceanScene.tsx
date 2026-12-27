import { useEffect, useState } from 'react';
import type { SectionId } from '../../data/navigation';
import { FaunaLayer } from './FaunaLayer';
import { WaterLayers } from './WaterLayers';

export type OceanMood = 'surface' | 'current' | 'quiet' | 'reef' | 'deep';

const moodBySection: Record<SectionId, OceanMood> = {
  inicio: 'surface',
  calendario: 'surface',
  tareas: 'current',
  habitos: 'reef',
  finanzas: 'deep',
  estudios: 'current',
  proyectos: 'reef',
  journal: 'quiet',
  comidas: 'reef',
  viajes: 'surface',
  configuracion: 'deep',
};

function useMotionSettings() {
  const [reduced, setReduced] = useState(false);
  const [simplified, setSimplified] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setReduced(motionQuery.matches);
      setSimplified(motionQuery.matches || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4));
    };
    const syncVisibility = () => setPaused(document.hidden);
    syncMotion();
    syncVisibility();
    motionQuery.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  return { reduced, simplified, paused };
}

export function OceanScene({ section }: { section: SectionId }) {
  const mood = moodBySection[section];
  const { reduced, simplified, paused } = useMotionSettings();
  return (
    <div className={`ocean-world${simplified ? ' is-simplified' : ''}${reduced ? ' is-motion-reduced' : ''}${paused ? ' is-paused' : ''}`} data-mood={mood} aria-hidden="true">
      <div className="ocean-depth" />
      <div className="mood-glow mood-glow-surface" />
      <div className="mood-glow mood-glow-current" />
      <div className="mood-glow mood-glow-quiet" />
      <div className="mood-glow mood-glow-reef" />
      <div className="mood-glow mood-glow-deep" />
      <WaterLayers simplified={simplified} />
      <FaunaLayer section={section} />
      <div className="ocean-vignette" />
    </div>
  );
}
