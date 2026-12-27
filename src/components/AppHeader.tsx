import { Bell, Menu } from 'lucide-react';

type AppHeaderProps = { onMenuClick: () => void };

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const now = new Date();
  const date = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';

  return <header className="topbar">
    <button type="button" className="mobile-menu icon-button" onClick={onMenuClick} aria-label="Abrir menú"><Menu size={21} /></button>
    <div className="header-greeting"><span className="greeting-text">{greeting}, <strong>qué bueno verte</strong></span><span className="header-date"><span className="date-indicator" />{date}</span></div>
    <div className="header-actions">
      <button type="button" className="notification-button icon-button" aria-label="Notificaciones"><Bell size={18} strokeWidth={1.8} /></button>
      <span className="header-divider" />
      <div className="profile-button" aria-label="Perfil de usuario"><span className="profile-avatar"><span>O</span></span><span className="profile-copy"><strong>Ocean Flow</strong><small>Espacio personal</small></span></div>
    </div>
  </header>;
}
