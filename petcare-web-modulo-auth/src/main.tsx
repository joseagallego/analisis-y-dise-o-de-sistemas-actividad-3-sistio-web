import { ClerkFailed, ClerkProvider } from '@clerk/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { StatusScreen } from './components/StatusScreen';
import { AUTH_ROUTES } from './hooks';
import './styles/global.css';

const rawKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;
// Rechaza la key de ejemplo de .env.example: con ella Clerk nunca carga y la sesión queda "cargando".
const publishableKey = rawKey && /^pk_(test|live)_/.test(rawKey) && !rawKey.includes('xxxx') ? rawKey : undefined;
const root = createRoot(document.getElementById('root')!);

if (!publishableKey) {
  // Falla explícita y visible en lugar de una pantalla en blanco.
  root.render(
    <StatusScreen title="Falta configurar Clerk" message="Pega tu Publishable key real (pk_test_...) en VITE_CLERK_PUBLISHABLE_KEY del archivo .env y reinicia npm run dev." />,
  );
} else {
  root.render(
    <StrictMode>
      <ClerkProvider publishableKey={publishableKey} afterSignOutUrl={AUTH_ROUTES.login}>
        <ClerkFailed>
          <StatusScreen title="No se pudo conectar con Clerk" message="Revisa que la Publishable key sea correcta y que tengas conexión a internet." />
        </ClerkFailed>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ClerkProvider>
    </StrictMode>,
  );
}
