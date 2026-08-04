import { landingCopy } from '../../data/landingContent';
import { useLanguage } from '../../i18n/LanguageContext';
import Container from './Container';

type HeroProps = {
  onAsk: () => void;
};

function HeroIllustration() {
  return (
    <svg viewBox="0 0 480 420" xmlns="http://www.w3.org/2000/svg" className="w-full" aria-hidden="true">
      <circle cx="240" cy="210" r="190" fill="#eaf7ef" />
      <circle cx="380" cy="80" r="34" fill="#ffd37a" />
      <path d="M60 330 Q240 260 420 330 L420 380 Q240 340 60 380 Z" fill="#3fb475" />
      <rect x="150" y="150" width="180" height="130" rx="16" fill="#ffffff" stroke="#1f8a56" strokeWidth="4" />
      <rect x="228" y="170" width="24" height="90" fill="#ff8a3d" />
      <rect x="195" y="203" width="90" height="24" fill="#ff8a3d" />
      <circle cx="150" cy="290" r="34" fill="#155d3f" />
      <circle cx="150" cy="255" r="20" fill="#ffd37a" />
      <rect x="122" y="290" width="56" height="70" rx="18" fill="#1f8a56" />
      <circle cx="330" cy="300" r="30" fill="#155d3f" />
      <circle cx="330" cy="268" r="18" fill="#ffb877" />
      <rect x="304" y="300" width="52" height="64" rx="16" fill="#3fb475" />
      <path
        d="M330 60c0 24-40 40-40 70 0 22 18 40 40 40s40-18 40-40c0-30-40-46-40-70z"
        fill="#ff8a3d"
        opacity="0.85"
      />
    </svg>
  );
}

export default function Hero({ onAsk }: HeroProps) {
  const { language } = useLanguage();
  const copy = landingCopy[language];

  return (
    <section className="bg-[radial-gradient(circle_at_85%_15%,#eaf7ef_0%,#ffffff_55%)] pb-10 pt-16">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d5eedd] bg-green-pale px-3.5 py-1.5 text-[0.8rem] font-bold text-green-deep">
              <span className="text-marigold" aria-hidden="true">
                ●
              </span>
              {copy.eyebrow}
            </div>

            <h1 className="font-display text-[2.1rem] font-bold leading-[1.14] text-green-deep md:text-[2.7rem]">
              <span className="block">{copy.heroLine1}</span>
              <span className="mt-1.5 block text-[1.55rem] text-green-mid md:text-[1.9rem]">
                {copy.heroLine2}
              </span>
            </h1>

            <p className="mt-4 max-w-[520px] text-[1.08rem] text-text-muted">{copy.lead}</p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={onAsk}
                className="inline-flex items-center gap-2.5 rounded-[14px] bg-marigold px-6 py-3.5 text-[0.96rem] font-bold text-white shadow-marigold transition-transform hover:-translate-y-0.5"
              >
                {copy.askCta} 💬
              </button>
              <a
                href="#topics"
                className="inline-flex items-center gap-2.5 rounded-[14px] border-2 border-green-mid bg-white px-6 py-3.5 text-[0.96rem] font-bold text-green-deep transition-transform hover:-translate-y-0.5"
              >
                {copy.exploreCta}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <b className="block font-display text-2xl text-green-deep">8+</b>
                <span className="text-[0.8rem] text-text-muted">{copy.statTopics}</span>
              </div>
              <div>
                <b className="block font-display text-2xl text-green-deep">2</b>
                <span className="text-[0.8rem] text-text-muted">{copy.statLangs}</span>
              </div>
              <div>
                <b className="block font-display text-2xl text-green-deep">24×7</b>
                <span className="text-[0.8rem] text-text-muted">{copy.statSupport}</span>
              </div>
            </div>
          </div>

          <div>
            <HeroIllustration />
          </div>
        </div>
      </Container>
    </section>
  );
}
