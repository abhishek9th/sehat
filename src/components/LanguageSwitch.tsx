import { Languages } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

type LanguageSwitchProps = {
  className?: string;
};

export default function LanguageSwitch({ className = '' }: LanguageSwitchProps) {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.language.switchLabel}
      className={`inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#457a44] shadow-sm backdrop-blur-sm transition-all hover:border-sage/50 hover:bg-sage-light/40 active:scale-95 ${className}`}
    >
      <Languages className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
    </button>
  );
}
