import { Heart } from 'lucide-react';
import SehatDostHeading from './SehatDostHeading';
import { useLanguage } from '../i18n/LanguageContext';

export default function AppFooter() {
  const { t } = useLanguage();

  return (
    <footer className="mt-8 mb-2 px-1">
      <div className="rounded-2xl border border-sage/25 bg-gradient-to-b from-white to-sage-lighter/30 px-5 py-6 text-center shadow-soft">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-sage/20 bg-white shadow-sm">
          <img
            src="/device-corner-icon.png"
            alt=""
            aria-hidden="true"
            className="h-10 w-10 rounded-full object-cover"
          />
        </div>

        <p className="text-lg font-bold text-[#559653]">
          <SehatDostHeading />
        </p>
        <p className="mt-1 text-sm font-medium text-[#457a44]">{t.footer.tagline}</p>
        <p className="mt-2 text-xs leading-relaxed text-neutral-medium">{t.footer.mission}</p>

        <div className="my-4 h-px bg-sage-light/60" aria-hidden="true" />

        <p className="text-[11px] leading-relaxed text-neutral-medium">{t.footer.disclaimer}</p>

        <p className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-sage/10 px-3 py-1 text-[11px] font-semibold text-[#457a44]">
          <Heart className="h-3 w-3 fill-sage text-sage" aria-hidden="true" />
          {t.footer.freeForAll}
        </p>

        <p className="mt-4 text-[10px] text-neutral-medium/80">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
