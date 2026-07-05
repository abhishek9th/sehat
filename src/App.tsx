import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import ChatPage from './pages/ChatPage';
import SehatDostHeading from './components/SehatDostHeading';
import LanguageSwitch from './components/LanguageSwitch';
import AppFooter from './components/AppFooter';
import { useLanguage } from './i18n/LanguageContext';
import { awarenessImages } from './i18n/awarenessContent';

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function FadeBlendImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="awareness-image-blend" aria-hidden={alt === ''}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

function Services() {
  const { t } = useLanguage();
  const { ref, inView } = useInView();

  return (
    <section id="services" className="py-6 bg-neutral-tint relative overflow-hidden">
      <div className="floating-shape w-48 h-48 -top-24 -right-24 opacity-20" />

      <div className="flex items-start justify-between px-4 mb-3">
        <img
          src="/device-corner-icon.png"
          alt="Sehat Dost"
          className="app-logo w-[54px] h-[54px] rounded-full object-cover pointer-events-none"
          aria-hidden="true"
        />
        <LanguageSwitch />
      </div>

      <div ref={ref} className="w-full px-4">
        <div className="relative -top-7">
          <div className={`text-center mb-8 ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
            <h1 className="text-xl font-bold leading-snug mb-3">
              <span className="block text-[1.84em] font-bold text-[#559653] mb-[2rem] translate-x-[10px]">
                <SehatDostHeading />
              </span>
              <span className="block text-[1.21em] text-[#457a44]">{t.hero.healthInfo}</span>
              <span className="block text-[1.1em] text-[#457a44]">{t.hero.tagline}</span>
            </h1>
            <p className="text-[1.05rem] text-black leading-relaxed mb-[5.25rem]">
              {t.hero.paragraph}
            </p>
          </div>

          <div className={`text-center mb-6 ${inView ? 'animate-slide-up' : 'opacity-0'}`}>
            <h2 className="text-xl font-bold text-[#457a44]">{t.services.heading}</h2>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {t.awarenessItems.map((item, index) => (
              <article
                key={item.title}
                className={`glass-card-solid overflow-hidden card-hover ${
                  inView ? 'animate-slide-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <FadeBlendImage src={awarenessImages[index]} alt={item.title} />

                <div className="px-4 pb-4 -mt-2">
                  <h3 className="text-base font-bold text-neutral-charcoal mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-medium leading-relaxed mb-3">
                    {item.intro}
                  </p>

                  <ul className="text-sm text-neutral-charcoal space-y-2 mb-3">
                    {item.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <span className="text-sage mt-1 flex-shrink-0">•</span>
                        <span className="leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-2.5 rounded-xl bg-sage-lighter/50 px-3 py-2.5">
                    <ShieldCheck
                      className="w-4 h-4 text-sage flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#457a44] mb-0.5">
                        {t.services.rememberLabel}
                      </p>
                      <p className="text-xs text-neutral-medium leading-relaxed">
                        {item.remember}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <AppFooter />
        </div>
      </div>
    </section>
  );
}

function FloatingNavButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="absolute bottom-5 right-4 z-50 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:bg-sage/90 hover:shadow-xl active:scale-95"
    >
      <ArrowRight className="w-5 h-5" />
    </button>
  );
}

function App() {
  const { t } = useLanguage();
  const [page, setPage] = useState<'services' | 'chat'>('services');

  if (page === 'chat') {
    return <ChatPage onBack={() => setPage('services')} />;
  }

  return (
    <div className="mobile-app-root relative flex h-dvh min-h-dvh flex-col overflow-hidden bg-neutral-tint">
      <main className="flex-1 overflow-y-auto overscroll-y-contain pb-20">
        <Services />
      </main>
      <FloatingNavButton onClick={() => setPage('chat')} label={t.chat.openChat} />
    </div>
  );
}

export default App;
