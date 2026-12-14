import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import type { AuthUser } from '../types';
import { AppHeader } from './AppHeader';
import { HomeIconLink } from './HomeIconLink';
import { ServiceTabs, type ServiceTab } from './ServiceTabs';

export interface InternalLayoutProps {
  user: AuthUser | null;
  tabs: readonly ServiceTab[];
  /** Accesos a la información del usuario (Mis mascotas, Mis citas). */
  shortcuts?: readonly ServiceTab[];
  onSignOut: () => void;
  isSigningOut?: boolean;
  /** Ruta del botón inferior "Home"; se omite en la propia pantalla Home. */
  homeHref?: string;
  children: ReactNode;
}

/** Estructura de las pantallas internas: cabecera naranja + pestañas + contenido + botón Home. */
export function InternalLayout({ user, tabs, shortcuts = [], onSignOut, isSigningOut, homeHref, children }: InternalLayoutProps) {
  return (
    <main className="android-frame">
      <AppHeader user={user} onSignOut={onSignOut} isSigningOut={isSigningOut} />
      <ServiceTabs tabs={tabs} />
      {shortcuts.length > 0 ? (
        <nav className="shortcuts-row" aria-label="Mi cuenta">
          {shortcuts.map((shortcut) => (
            <NavLink key={shortcut.to} to={shortcut.to} className={({ isActive }) => `figma-tab-btn${isActive ? ' active' : ''}`}>
              {shortcut.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
      {children}
      {homeHref ? (
        <footer className="figma-bottom-home">
          <HomeIconLink to={homeHref} title="Volver al Home" />
        </footer>
      ) : null}
    </main>
  );
}
