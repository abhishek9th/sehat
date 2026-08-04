import { useLanguage } from '../../i18n/LanguageContext';
import { tickerItems } from '../../data/landingContent';

export default function TipsTicker() {
  const { language } = useLanguage();
  const items = [...tickerItems, ...tickerItems];

  return (
    <div className="overflow-hidden whitespace-nowrap bg-green-deep py-2.5 text-white">
      <div className="inline-flex animate-ticker gap-[60px] will-change-transform">
        {items.map((item, index) => (
          <span
            key={`${item.en}-${index}`}
            className="inline-flex items-center gap-2 text-[0.86rem] font-semibold tracking-wide"
          >
            <span aria-hidden="true">🌿</span>
            {language === 'hi' ? item.hi : item.en}
          </span>
        ))}
      </div>
    </div>
  );
}
