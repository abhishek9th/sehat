import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import DesktopPhoneFrame from './components/DesktopPhoneFrame.tsx';
import { LanguageProvider } from './i18n/LanguageContext.tsx';
import HealthAlertNotificationHost from './components/HealthAlertNotification.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <DesktopPhoneFrame>
        <App />
      </DesktopPhoneFrame>
      <HealthAlertNotificationHost />
    </LanguageProvider>
  </StrictMode>
);
