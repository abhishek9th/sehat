import { useState } from 'react';
import { topics, type TopicItem, landingCopy } from '../../data/landingContent';
import { useLanguage } from '../../i18n/LanguageContext';
import Container from './Container';

function TopicIcon({ icon }: { icon: TopicItem['icon'] }) {
  const stroke = icon === 'diseases' || icon === 'vaccination' || icon === 'child' || icon === 'hygiene'
    ? '#ff8a3d'
    : '#1f8a56';

  switch (icon) {
    case 'symptoms':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 2v10.5a3.5 3.5 0 1 0 6 0V2" stroke={stroke} strokeWidth="2" fill="none" />
          <circle cx="12" cy="17.5" r="3.2" fill="#ff8a3d" />
        </svg>
      );
    case 'diseases':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="2" fill="none" />
          <path d="M8 12h8M12 8v8" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'medicines':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="10" width="18" height="6" rx="3" stroke={stroke} strokeWidth="2" fill="none" />
          <line x1="12" y1="10" x2="12" y2="16" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'vaccination':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v6M9 6h6" stroke={stroke} strokeWidth="2" />
          <path
            d="M6 10h12l-1.5 9a2 2 0 0 1-2 1.7h-5a2 2 0 0 1-2-1.7L6 10Z"
            stroke={stroke}
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );
    case 'pregnancy':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="7" r="3" stroke={stroke} strokeWidth="2" fill="none" />
          <path d="M6 21c0-4 3-6 6-6s6 2 6 6" stroke={stroke} strokeWidth="2" fill="none" />
        </svg>
      );
    case 'child':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" stroke={stroke} strokeWidth="2" fill="none" />
          <path d="M5 21c0-4.5 3-7 7-7s7 2.5 7 7" stroke={stroke} strokeWidth="2" fill="none" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z"
            stroke={stroke}
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );
    case 'hygiene':
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2c2 3-2 4-2 7a2 2 0 1 0 4 0" stroke={stroke} strokeWidth="2" fill="none" />
          <rect x="4" y="13" width="16" height="8" rx="3" stroke={stroke} strokeWidth="2" fill="none" />
        </svg>
      );
  }
}

function TopicCard({ topic }: { topic: TopicItem }) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const copy = landingCopy[language];

  return (
    <button
      type="button"
      onClick={() => setOpen((prev) => !prev)}
      className="flex flex-col gap-3 rounded-3xl border border-[#e3f3e9] bg-white p-5 text-left transition-all hover:-translate-y-1 hover:shadow-card"
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{ background: topic.color }}
      >
        <TopicIcon icon={topic.icon} />
      </div>
      <h3 className="font-display text-[1.05rem] font-bold text-text-dark">
        {language === 'hi' ? topic.hi_title : topic.en_title}
      </h3>
      <div className="text-[0.85rem] font-semibold text-green-mid">
        {language === 'hi' ? topic.en_title : topic.hi_title}
      </div>
      <p className="m-0 text-[0.88rem] text-text-muted">
        {language === 'hi' ? topic.hi_desc : topic.en_desc}
      </p>
      <div className="text-[0.78rem] font-bold text-marigold">{copy.learnMore}</div>
      {open && (
        <div className="mt-1.5 border-t border-dashed border-[#d5eedd] pt-3 text-[0.86rem] text-text-dark">
          {language === 'hi' ? topic.hi_detail : topic.en_detail}
        </div>
      )}
    </button>
  );
}

export default function TopicsSection() {
  const { language } = useLanguage();
  const copy = landingCopy[language];

  return (
    <section className="py-[70px]" id="topics">
      <Container>
        <div className="mx-auto mb-10 max-w-[680px] text-center">
          <h2 className="font-display text-[2rem] font-bold text-green-deep">{copy.topicsHeading}</h2>
          <p className="mt-2.5 text-text-muted">{copy.topicsSub}</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <TopicCard key={topic.en_title} topic={topic} />
          ))}
        </div>
      </Container>
    </section>
  );
}
