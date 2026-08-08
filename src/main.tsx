import {StrictMode, lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const isRedesignPreview = new URLSearchParams(window.location.search).get('redesign') === '1';
const RedesignApp = isRedesignPreview ? lazy(() => import('./redesign/RedesignApp.tsx')) : null;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {RedesignApp ? (
      <Suspense fallback={null}>
        <RedesignApp />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
