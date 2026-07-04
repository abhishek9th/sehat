import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useHealthAlertNotification, type NotificationPhase } from '../hooks/useHealthAlertNotification';

const MOBILE_BREAKPOINT = 768;

function useIsMobileViewport() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BREAKPOINT : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isMobile;
}

type NotificationCardProps = {
  variant: 'phone' | 'mobile';
  phase: NotificationPhase;
  isActive: boolean;
  onEnterEnd: () => void;
  onExitEnd: () => void;
  exitDurationMs: number;
};

function NotificationCard({
  variant,
  phase,
  isActive,
  onEnterEnd,
  onExitEnd,
  exitDurationMs,
}: NotificationCardProps) {
  const { t } = useLanguage();

  if (!isActive) return null;

  const animationClass =
    phase === 'entering'
      ? 'health-alert-notification--enter'
      : phase === 'exiting'
        ? 'health-alert-notification--exit'
        : 'health-alert-notification--visible';

  return (
    <div
      className={`health-alert-notification health-alert-notification--${variant} ${animationClass}`}
      role="alert"
      aria-live="polite"
      onAnimationEnd={(event) => {
        if (event.animationName === 'health-alert-drop-in') onEnterEnd();
        if (event.animationName === 'health-alert-slide-up') onExitEnd();
      }}
      style={
        phase === 'exiting'
          ? { animationDuration: `${exitDurationMs}ms` }
          : undefined
      }
    >
      <div className="health-alert-notification__card">
        <div className="health-alert-notification__icon-wrap">
          <img
            src="/device-corner-icon.png"
            alt=""
            aria-hidden="true"
            className="health-alert-notification__icon"
          />
        </div>
        <div className="health-alert-notification__body">
          <p className="health-alert-notification__app">{t.notification.appName}</p>
          <p className="health-alert-notification__message">{t.notification.message}</p>
        </div>
      </div>
    </div>
  );
}

export default function HealthAlertNotificationHost() {
  const isMobile = useIsMobileViewport();
  const [phoneDisplay, setPhoneDisplay] = useState<HTMLElement | null>(null);
  const notification = useHealthAlertNotification();

  useEffect(() => {
    if (isMobile) {
      setPhoneDisplay(null);
      return;
    }

    const findDisplay = () => document.querySelector<HTMLElement>('.phone-display');

    const existing = findDisplay();
    if (existing) {
      setPhoneDisplay(existing);
      return;
    }

    const observer = new MutationObserver(() => {
      const display = findDisplay();
      if (display) {
        setPhoneDisplay(display);
        observer.disconnect();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [isMobile]);

  const cardProps = {
    phase: notification.phase,
    isActive: notification.isActive,
    onEnterEnd: notification.handleEnterEnd,
    onExitEnd: notification.handleExitEnd,
    exitDurationMs: notification.exitDurationMs,
  };

  if (isMobile) {
    return <NotificationCard variant="mobile" {...cardProps} />;
  }

  if (!phoneDisplay) return null;

  return createPortal(<NotificationCard variant="phone" {...cardProps} />, phoneDisplay);
}
