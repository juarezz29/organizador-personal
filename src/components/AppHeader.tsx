import { useState } from 'react';
import { Bell, Menu, X } from 'lucide-react';

type AppHeaderProps = { onMenuClick: () => void };

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const [panel, setPanel] = useState<'notifications' | 'profile' | null>(null);
  const now = new Date();
  const date = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';

  return <header className="topbar">
    <button type="button" className="mobile-menu icon-button" onClick={onMenuClick} aria-label="Abrir menú"><Menu size={21} /></button>
    <div className="header-greeting"><span className="greeting-text">{greeting}, <strong>qué bueno verte</strong></span><span className="header-date"><span className="date-indicator" />{date}</span></div>
    <div className="header-actions">
      <div className="header-popover-anchor">
        <button type="button" className="notification-button icon-button" aria-label="Notificaciones" aria-expanded={panel === 'notifications'} onClick={() => setPanel(panel === 'notifications' ? null : 'notifications')}><Bell size={18} strokeWidth={1.8} /></button>
        {panel === 'notifications' && <div className="header-popover"><button type="button" aria-label="Cerrar notificaciones" onClick={() => setPanel(null)}><X size={14} /></button><strong>Notificaciones</strong><p>No tienes recordatorios pendientes.</p></div>}
      </div>
      <span className="header-divider" />
      <div className="header-popover-anchor">
        <button type="button" className="profile-button" aria-label="Abrir perfil" aria-expanded={panel === 'profile'} onClick={() => setPanel(panel === 'profile' ? null : 'profile')}><span className="profile-avatar"><span>O</span></span><span className="profile-copy"><strong>Ocean Flow</strong><small>Espacio personal</small></span></button>
        {panel === 'profile' && <div className="header-popover profile-popover"><button type="button" aria-label="Cerrar perfil" onClick={() => setPanel(null)}><X size={14} /></button><strong>Ocean Flow</strong><p>Espacio personal activo</p></div>}
      </div>
    </div>
  </header>;
}
