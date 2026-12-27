const bubbles = [
  ['7%', '74%', '8s', '-2s', '4px'], ['16%', '88%', '11s', '-7s', '3px'], ['29%', '68%', '9s', '-4s', '5px'],
  ['42%', '91%', '12s', '-9s', '3px'], ['54%', '77%', '10s', '-1s', '4px'], ['67%', '94%', '13s', '-8s', '5px'],
  ['76%', '72%', '9s', '-5s', '3px'], ['89%', '87%', '12s', '-3s', '4px'], ['95%', '65%', '10s', '-6s', '3px'],
];
const particles = [
  ['8%', '45%', '1.8s', '-.8s'], ['18%', '28%', '2.6s', '-1.3s'], ['31%', '62%', '2.2s', '-.4s'],
  ['43%', '39%', '3s', '-2.2s'], ['56%', '54%', '2.4s', '-1.7s'], ['69%', '31%', '1.9s', '-.6s'],
  ['82%', '48%', '2.8s', '-2.1s'], ['91%', '24%', '2.1s', '-1.1s'], ['25%', '83%', '3.1s', '-.3s'],
  ['62%', '78%', '2.7s', '-1.5s'], ['74%', '66%', '2s', '-.9s'], ['37%', '18%', '2.4s', '-1.9s'],
];

export function WaterLayers({ simplified }: { simplified: boolean }) {
  return (
    <>
      <div className="ocean-surface">
        <svg className="surface-wave wave-back" viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path d="M0 62 C180 18 290 102 480 62 S790 32 960 68 1250 108 1440 48 V0 H0Z" />
        </svg>
        <svg className="surface-wave wave-front" viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path d="M0 82 C210 122 320 28 520 72 S830 128 1040 72 1280 34 1440 80 V0 H0Z" />
        </svg>
        <span className="surface-glint glint-one" /><span className="surface-glint glint-two" /><span className="surface-glint glint-three" />
      </div>
      <div className="sun-rays"><i /><i /><i /><i /><i /></div>
      <div className="water-caustics" />
      <div className="water-current current-one" /><div className="water-current current-two" />
      <div className="bubble-field">
        {bubbles.map(([left, top, duration, delay, size], index) => (
          <span className="bubble" key={index} style={{ left, top, animationDuration: duration, animationDelay: delay, width: size, height: size }} />
        ))}
      </div>
      <div className="biolum-particles">
        {particles.map(([left, top, duration, delay], index) => (
          <span className={`bio-particle bio-particle-${index % 3}`} key={index} style={{ left, top, animationDuration: duration, animationDelay: delay }} />
        ))}
      </div>
      {!simplified && <div className="distant-haze" />}
    </>
  );
}
