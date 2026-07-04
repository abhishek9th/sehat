import { useState, useEffect, useRef } from 'react';
import {
  Stethoscope,
  Activity,
  Brain,
  Bone,
  Eye,
  Baby,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Info,
} from 'lucide-react';
import ChatPage from './pages/ChatPage';
import SehatDostHeading from './components/SehatDostHeading';
import LanguageSwitch from './components/LanguageSwitch';
import AppFooter from './components/AppFooter';
import { useLanguage } from './i18n/LanguageContext';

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

const serviceIcons = [
  <Activity className="w-7 h-7" />,
  <Brain className="w-7 h-7" />,
  <Bone className="w-7 h-7" />,
  <Eye className="w-7 h-7" />,
  <Baby className="w-7 h-7" />,
  <Stethoscope className="w-7 h-7" />,
];

const serviceColors = [
  'bg-red-50 text-red-500',
  'bg-purple-50 text-purple-500',
  'bg-blue-50 text-blue-500',
  'bg-cyan-50 text-cyan-500',
  'bg-pink-50 text-pink-500',
  'bg-green-50 text-green-500',
];

const serviceImages = [
  'https://images.pexels.com/photos/3846028/pexels-photo-3846028.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/7088534/pexels-photo-7088534.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/5473182/pexels-photo-5473182.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/5752287/pexels-photo-5752287.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/6849558/pexels-photo-6849558.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=800',
];

function Services() {
  const { t } = useLanguage();
  const { ref, inView } = useInView();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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

        <div className="grid grid-cols-1 gap-3">
          {t.serviceItems.map((service, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={index}
                className={`glass-card-solid p-4 card-hover ${
                  inView ? 'animate-slide-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${serviceColors[index]} rounded-xl flex items-center justify-center flex-shrink-0 [&>svg]:w-5 [&>svg]:h-5`}>
                    {serviceIcons[index]}
                  </div>
                  <h3 className="text-base font-bold text-neutral-charcoal">{service.title}</h3>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className="mt-3 inline-flex items-center gap-1 text-sm text-sage font-semibold hover:gap-2 transition-all"
                >
                  {isExpanded ? t.services.showLess : t.services.learnMore}
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 rotate-180 transition-transform" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-sage-light/50 animate-slide-up space-y-3">
                    <img
                      src={serviceImages[index]}
                      alt={service.title}
                      className="w-full h-36 object-cover rounded-xl"
                    />
                    <p className="text-sm text-neutral-medium leading-relaxed">{service.description}</p>
                    <p className="text-sm text-neutral-charcoal leading-relaxed">{service.details}</p>
                    <ul className="text-sm text-neutral-medium space-y-1.5">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-sage mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-sage-light/40">
                  <div className="flex gap-2.5 rounded-xl bg-sage-lighter/50 px-3 py-2.5">
                    <Info className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#457a44] mb-0.5">
                        {t.services.importantLabel}
                      </p>
                      <p className="text-xs text-neutral-medium leading-relaxed">
                        {service.importantInfo}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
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
