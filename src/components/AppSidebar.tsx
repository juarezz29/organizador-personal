import { Waves, X } from 'lucide-react';
import { navigationItems, type NavigationItem, type SectionId } from '../data/navigation';

type AppSidebarProps = {
  activeSection: SectionId;
  mobileOpen: boolean;
  onNavigate: (section: SectionId) => void;
  onClose: () => void;
};

const groups: { id: NavigationItem['group']; title: string }[] = [
  { id: 'principal', title: 'TU ESPACIO' },
  { id: 'vida', title: 'VIDA COTIDIANA' },
  { id: 'preferencias', title: 'PREFERENCIAS' },
];

export function AppSidebar({ activeSection, mobileOpen, onNavigate, onClose }: AppSidebarProps) {
  return (
    <>
      <button className={`sidebar-scrim${mobileOpen ? ' is-visible' : ''}`} aria-label="Cerrar menú" onClick={onClose} tabIndex={mobileOpen ? 0 : -1} />
      <aside className={`sidebar${mobileOpen ? ' is-open' : ''}`} aria-label="Navegación principal">
        <div className="sidebar-brand-row">
          <a className="brand" href="#inicio" onClick={(event) => { event.preventDefault(); onNavigate('inicio'); }}>
            <span className="brand-mark"><Waves size={20} strokeWidth={1.7} /></span>
            <span className="brand-copy"><strong>Ocean Flow</strong><small>organizador personal</small></span>
          </a>
          <button className="sidebar-close icon-button" onClick={onClose} aria-label="Cerrar menú"><X size={19} /></button>
        </div>
        <nav className="sidebar-nav">
          {groups.map((group) => (
            <div className="nav-group" key={group.id}>
              <p className="nav-group-label">{group.title}</p>
              {navigationItems.filter((item) => item.group === group.id).map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return <button key={item.id} type="button" className={`nav-item${active ? ' active' : ''}`} aria-current={active ? 'page' : undefined} onClick={() => onNavigate(item.id)}>
                  <Icon size={17} strokeWidth={active ? 2 : 1.8} /><span>{item.label}</span>{active && <span className="nav-active-dot" />}
                </button>;
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-note"><span className="note-sparkle">✳</span><p>Encuentra tu ritmo<br /><strong>bajo la superficie.</strong></p></div>
        <div className="sidebar-bottom"><span className="sidebar-bottom-dot" /> Un espacio propio</div>
      </aside>
    </>
  );
}
