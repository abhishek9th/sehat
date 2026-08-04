import { useLanguage } from '../../i18n/LanguageContext';

export default function SiteHeader() {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-[#dff2e6] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-site items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-br from-green-mid to-green-deep shadow-card">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 21s-7.5-4.6-10-9.3C0.2 8.1 2 4 6 4c2.2 0 3.6 1.2 6 3.6C14.4 5.2 15.8 4 18 4c4 0 5.8 4.1 4 7.7C19.5 16.4 12 21 12 21z"
                fill="#fff"
              />
            </svg>
          </div>
          <div className="font-display text-[1.28rem] font-extrabold tracking-wide text-green-deep">
            SEHAT<span className="text-marigold">DOST</span>
          </div>
        </div>

        <div className="flex gap-0.5 rounded-full border border-[#d5eedd] bg-green-pale p-1">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`rounded-full px-4 py-2 text-[0.88rem] font-bold transition-all ${
              language === 'en'
                ? 'bg-green-deep text-white shadow-[0_4px_10px_-4px_rgba(21,93,63,0.5)]'
                : 'bg-transparent text-text-muted'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('hi')}
            className={`rounded-full px-4 py-2 text-[0.88rem] font-bold transition-all ${
              language === 'hi'
                ? 'bg-green-deep text-white shadow-[0_4px_10px_-4px_rgba(21,93,63,0.5)]'
                : 'bg-transparent text-text-muted'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>
    </header>
  );
}
