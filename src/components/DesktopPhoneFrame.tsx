import { useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import SehatDostHeading from './SehatDostHeading';
import { useLanguage } from '../i18n/LanguageContext';

const MOBILE_BREAKPOINT = 768;
const DISPLAY_WIDTH = 340;
const DISPLAY_HEIGHT = 672;
const FRAME_PADDING = 4;
const BEZEL = 6;
const DEVICE_WIDTH = DISPLAY_WIDTH + BEZEL * 2 + FRAME_PADDING * 2;
const DEVICE_HEIGHT = DISPLAY_HEIGHT + BEZEL * 2 + FRAME_PADDING * 2;

function useMobileViewport() {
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

function usePhoneScale(isSplitLayout: boolean) {
  const [scale, setScale] = useState(1);

  const updateScale = useCallback(() => {
    const padding = window.innerWidth >= 1024 ? 80 : 48;
    const availableWidth = isSplitLayout
      ? window.innerWidth * 0.46 - padding
      : window.innerWidth - padding;
    const availableHeight = window.innerHeight - padding;
    const scaleX = availableWidth / DEVICE_WIDTH;
    const scaleY = availableHeight / DEVICE_HEIGHT;
    setScale(Math.min(1, scaleX, scaleY));
  }, [isSplitLayout]);

  useEffect(() => {
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [updateScale]);

  return scale;
}

function useSplitLayout() {
  const [isSplit, setIsSplit] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');

    const handleChange = (event: MediaQueryListEvent) => {
      setIsSplit(event.matches);
    };

    setIsSplit(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isSplit;
}

function getPhoneScrollElement(viewport: HTMLDivElement | null): HTMLElement | null {
  if (!viewport) return null;
  const main = viewport.querySelector('main');
  if (main instanceof HTMLElement) return main;
  const scrollable = viewport.querySelector('.overflow-y-auto');
  return scrollable instanceof HTMLElement ? scrollable : null;
}

function useGlobalPhoneScroll(
  stageRef: React.RefObject<HTMLDivElement | null>,
  phoneViewportRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean
) {
  useEffect(() => {
    if (!enabled) return;

    const stage = stageRef.current;
    if (!stage) return;

    const handleWheel = (event: WheelEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest('.phone-app-viewport main')) {
        return;
      }

      const scrollEl = getPhoneScrollElement(phoneViewportRef.current);
      if (!scrollEl) return;

      event.preventDefault();
      scrollEl.scrollBy({ top: event.deltaY, behavior: 'auto' });
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [enabled, stageRef, phoneViewportRef]);
}

type DesktopPhoneFrameProps = {
  children: ReactNode;
};

function PhoneStatusBar() {
  return (
    <div className="phone-status-bar pointer-events-none" aria-hidden="true">
      <span className="phone-status-time">9:41</span>
      <div className="phone-status-icons">
        <div className="phone-icon-signal">
          <span /><span /><span /><span />
        </div>
        <div className="phone-icon-wifi">
          <svg viewBox="0 0 16 12" fill="currentColor">
            <path d="M8 11.5a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z" />
            <path d="M5.05 8.03a4.5 4.5 0 016.9 0l-1.05 1.15a3 3 0 00-4.8 0L5.05 8.03z" opacity="0.9" />
            <path d="M2.1 5.08a8.5 8.5 0 0111.8 0l-1.05 1.15a7 7 0 00-9.7 0L2.1 5.08z" opacity="0.7" />
          </svg>
        </div>
        <div className="phone-icon-battery">
          <div className="phone-battery-body">
            <div className="phone-battery-fill" />
          </div>
          <div className="phone-battery-cap" />
        </div>
      </div>
    </div>
  );
}

export default function DesktopPhoneFrame({ children }: DesktopPhoneFrameProps) {
  const { t } = useLanguage();
  const isMobile = useMobileViewport();
  const isSplitLayout = useSplitLayout();
  const scale = usePhoneScale(isSplitLayout);
  const stageRef = useRef<HTMLDivElement>(null);
  const phoneViewportRef = useRef<HTMLDivElement>(null);

  useGlobalPhoneScroll(stageRef, phoneViewportRef, !isMobile);

  if (isMobile) {
    return <>{children}</>;
  }

  const phoneFrame = (
    <div
      className="phone-scale-wrapper flex-shrink-0"
      style={{
        width: DEVICE_WIDTH,
        height: DEVICE_HEIGHT,
        transform: `scale(${scale})`,
      }}
    >
      <div
        className="phone-device animate-phone-enter"
        style={{
          width: DEVICE_WIDTH,
          height: DEVICE_HEIGHT,
        }}
      >
        <div className="phone-reflection pointer-events-none" aria-hidden="true" />
        <div className="phone-reflection-edge pointer-events-none" aria-hidden="true" />

        {/* Left side — action button, mute switch, volume */}
        <div className="phone-btn phone-btn-action pointer-events-none" aria-hidden="true" />
        <div className="phone-btn phone-btn-mute pointer-events-none" aria-hidden="true" />
        <div className="phone-btn phone-btn-volume-up pointer-events-none" aria-hidden="true" />
        <div className="phone-btn phone-btn-volume-down pointer-events-none" aria-hidden="true" />

        {/* Right side — power button */}
        <div className="phone-btn phone-btn-power pointer-events-none" aria-hidden="true" />

        <div className="phone-body">
          <div className="phone-bezel">
            <div
              className="phone-display"
              style={{
                width: DISPLAY_WIDTH,
                height: DISPLAY_HEIGHT,
              }}
            >
              <PhoneStatusBar />

              <div className="phone-dynamic-island pointer-events-none" aria-hidden="true">
                <div className="phone-camera-lens" />
              </div>

              <div className="phone-app-viewport" ref={phoneViewportRef}>
                {children}
              </div>

              <div className="phone-home-indicator pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={stageRef} className="fixed inset-0 z-[9999] flex bg-black overflow-hidden">
      {isSplitLayout && (
        <div className="desktop-health-panel flex flex-1 items-center justify-center px-10 xl:px-20">
          <div className="max-w-xl">
            <h2 className="desktop-dost-heading">
              <SehatDostHeading />
            </h2>
            <p className="text-base xl:text-lg leading-relaxed text-white/85">
              {t.desktop.paragraph}
            </p>
          </div>
        </div>
      )}

      <div
        className={`flex items-center justify-center ${
          isSplitLayout ? 'flex-shrink-0 w-[46%] pr-10 xl:pr-16' : 'flex-1'
        }`}
      >
        {phoneFrame}
      </div>
    </div>
  );
}
