import {createRoot} from 'react-dom/client';
import {Analytics} from '@vercel/analytics/react';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Eagerly register the offline Service Worker so all static assets & Melody artwork cache immediately
if ('serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      // App is fully cached for offline play on iPhone
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <Analytics />
  </>
);
