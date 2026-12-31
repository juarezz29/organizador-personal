import type { CSSProperties } from 'react';
import type { SectionId } from '../../data/navigation';
import fishSchool from '../../assets/marine/fish-school-small.png';
import mantaRay from '../../assets/marine/manta-ray-small.png';
import seaTurtle from '../../assets/marine/sea-turtle-small.png';
import humpbackWhale from '../../assets/marine/humpback-whale-small.png';
import moonJellyfish from '../../assets/marine/moon-jellyfish-small.png';
import octopus from '../../assets/marine/octopus-small.png';

type CreatureKind = 'fish' | 'ray' | 'turtle' | 'whale' | 'jellyfish' | 'octopus';
type Creature = {
  kind: CreatureKind;
  top: string;
  delay: string;
  duration: string;
  width: string;
  reverse?: boolean;
};

const artwork: Record<CreatureKind, string> = {
  fish: fishSchool,
  ray: mantaRay,
  turtle: seaTurtle,
  whale: humpbackWhale,
  jellyfish: moonJellyfish,
  octopus,
};

const sceneFauna: Record<SectionId, Creature[]> = {
  inicio: [
    { kind: 'turtle', top: '66%', delay: '-48s', duration: '78s', width: 'clamp(125px, 19vw, 260px)' },
    { kind: 'fish', top: '35%', delay: '-17s', duration: '38s', width: 'clamp(150px, 22vw, 300px)', reverse: true },
    { kind: 'whale', top: '51%', delay: '-98s', duration: '112s', width: 'clamp(245px, 36vw, 510px)', reverse: true },
  ],
  calendario: [
    { kind: 'ray', top: '39%', delay: '-31s', duration: '78s', width: 'clamp(190px, 28vw, 380px)' },
    { kind: 'turtle', top: '68%', delay: '-64s', duration: '86s', width: 'clamp(110px, 16vw, 225px)', reverse: true },
    { kind: 'fish', top: '28%', delay: '-42s', duration: '42s', width: 'clamp(125px, 19vw, 260px)' },
  ],
  tareas: [
    { kind: 'ray', top: '50%', delay: '-75s', duration: '85s', width: 'clamp(220px, 31vw, 420px)', reverse: true },
    { kind: 'fish', top: '31%', delay: '-14s', duration: '38s', width: 'clamp(155px, 22vw, 295px)' },
    { kind: 'turtle', top: '72%', delay: '-89s', duration: '94s', width: 'clamp(115px, 17vw, 230px)' },
  ],
  habitos: [
    { kind: 'jellyfish', top: '40%', delay: '-26s', duration: '61s', width: 'clamp(94px, 14vw, 190px)' },
    { kind: 'jellyfish', top: '67%', delay: '-61s', duration: '76s', width: 'clamp(72px, 10vw, 142px)', reverse: true },
    { kind: 'fish', top: '30%', delay: '-39s', duration: '42s', width: 'clamp(128px, 19vw, 256px)' },
  ],
  finanzas: [
    { kind: 'whale', top: '43%', delay: '-117s', duration: '126s', width: 'clamp(260px, 39vw, 550px)' },
    { kind: 'fish', top: '29%', delay: '-21s', duration: '40s', width: 'clamp(130px, 20vw, 270px)', reverse: true },
  ],
  estudios: [
    { kind: 'fish', top: '37%', delay: '-33s', duration: '39s', width: 'clamp(175px, 26vw, 350px)' },
    { kind: 'turtle', top: '65%', delay: '-93s', duration: '92s', width: 'clamp(130px, 19vw, 250px)', reverse: true },
    { kind: 'fish', top: '75%', delay: '-8s', duration: '44s', width: 'clamp(115px, 18vw, 245px)', reverse: true },
  ],
  proyectos: [
    { kind: 'ray', top: '44%', delay: '-62s', duration: '88s', width: 'clamp(205px, 30vw, 410px)' },
    { kind: 'whale', top: '68%', delay: '-132s', duration: '133s', width: 'clamp(225px, 33vw, 460px)', reverse: true },
  ],
  journal: [
    { kind: 'jellyfish', top: '37%', delay: '-49s', duration: '68s', width: 'clamp(100px, 15vw, 205px)' },
    { kind: 'octopus', top: '62%', delay: '-71s', duration: '91s', width: 'clamp(145px, 21vw, 285px)', reverse: true },
  ],
  comidas: [
    { kind: 'fish', top: '34%', delay: '-16s', duration: '38s', width: 'clamp(165px, 24vw, 325px)', reverse: true },
    { kind: 'turtle', top: '62%', delay: '-83s', duration: '91s', width: 'clamp(130px, 18vw, 245px)' },
    { kind: 'fish', top: '73%', delay: '-37s', duration: '42s', width: 'clamp(118px, 17vw, 228px)' },
  ],
  viajes: [
    { kind: 'whale', top: '47%', delay: '-39s', duration: '112s', width: 'clamp(270px, 40vw, 560px)', reverse: true },
    { kind: 'turtle', top: '70%', delay: '-101s', duration: '94s', width: 'clamp(112px, 16vw, 220px)' },
    { kind: 'fish', top: '28%', delay: '-6s', duration: '38s', width: 'clamp(132px, 20vw, 275px)' },
  ],
  configuracion: [
    { kind: 'octopus', top: '53%', delay: '-118s', duration: '110s', width: 'clamp(150px, 22vw, 295px)' },
    { kind: 'jellyfish', top: '33%', delay: '-30s', duration: '65s', width: 'clamp(77px, 12vw, 162px)', reverse: true },
  ],
};

export function FaunaLayer({ section }: { section: SectionId }) {
  const creatures = sceneFauna[section];
  return (
    <div className="fauna-layer">
      {creatures.map((creature, index) => {
        const durationSeconds = Number.parseFloat(creature.duration) * 0.45;

        return (
          <div
            key={`${section}-${creature.kind}-${index}`}
            className={`creature creature-${creature.kind}${creature.reverse ? ' moving-reverse' : ''}`}
            style={{
              top: creature.top,
              width: creature.width,
              '--swim-delay': creature.delay,
              '--swim-duration': `${durationSeconds}s`,
            } as CSSProperties}
          >
            <img className="creature-image" src={artwork[creature.kind]} alt="" draggable={false} />
          </div>
        );
      })}
    </div>
  );
}
