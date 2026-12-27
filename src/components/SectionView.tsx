import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { NavigationItem } from '../data/navigation';

type SectionViewProps = { section: NavigationItem };

const dashboardCards = [
  { label: 'Mi calendario', hint: 'Tu tiempo, con otra perspectiva.', tone: 'blue' },
  { label: 'Tareas', hint: 'Un paso claro bajo la superficie.', tone: 'aqua' },
  { label: 'Hábitos', hint: 'Rituales que fluyen contigo.', tone: 'violet' },
];

export function SectionView({ section }: SectionViewProps) {
  const Icon = section.icon;
  const isHome = section.id === 'inicio';

  return (
    <>
      <div className="breadcrumb"><span>OCEAN FLOW</span><span className="breadcrumb-divider">/</span><strong>{section.label.toUpperCase()}</strong></div>
      <section className={`page-intro${isHome ? ' home-intro' : ''}`}>
        <div className="intro-copy">
          <span className={`intro-icon tone-${section.accent}`}><Icon size={18} strokeWidth={1.7} /></span>
          <p className="eyebrow">{isHome ? 'UN ORGANIZADOR PERSONAL' : 'UN RINCÓN DEL OCÉANO'}</p>
          <h1>{isHome ? <>Encuentra tu ritmo<br /><em>bajo la superficie.</em></> : section.label}</h1>
          <p className="intro-description">{isHome ? 'Un espacio inmersivo para ordenar tu vida, respirar profundo y avanzar a tu propio ritmo.' : section.description}</p>
        </div>
        <div className="intro-depth" aria-hidden="true"><span className="depth-line" /><span className="depth-glow" /><span className="depth-label">OCEAN<br />FLOW</span></div>
      </section>

      {isHome ? (
        <section className="dashboard-preview" aria-label="Secciones principales">
          <div className="section-title-row">
            <div><p className="eyebrow">EXPLORA A TU RITMO</p><h2>Tu espacio, en equilibrio</h2></div>
            <span className="soft-caption"><span className="caption-glow" />Un océano vivo</span>
          </div>
          <div className="preview-grid">
            {dashboardCards.map((card) => (
              <article className={`preview-card preview-${card.tone}`} key={card.label}>
                <div className="preview-card-top"><span className="preview-watermark">OCEAN FLOW</span><ArrowUpRight size={16} strokeWidth={1.6} /></div>
                <div><h3>{card.label}</h3><p>{card.hint}</p></div>
                <div className="preview-ripple" aria-hidden="true" />
              </article>
            ))}
          </div>
          <div className="coming-soon"><span className="coming-icon"><Sparkles size={16} /></span><div><strong>El océano está tomando forma</strong><p>Las herramientas de cada sección se incorporarán paso a paso.</p></div></div>
        </section>
      ) : (
        <section className="section-placeholder">
          <div className="placeholder-orb"><Icon size={23} strokeWidth={1.5} /></div>
          <p className="eyebrow">EN PREPARACIÓN</p>
          <h2>Un espacio por descubrir</h2>
          <p>{section.description}</p>
          <span className="placeholder-sparkle">✧</span>
        </section>
      )}
    </>
  );
}
