import { landingCopy } from '../../data/landingContent';
import { useLanguage } from '../../i18n/LanguageContext';
import Container from './Container';

export default function SiteFooter() {
  const { language } = useLanguage();
  const copy = landingCopy[language];

  return (
    <footer className="mt-10 bg-green-deep px-0 pb-6 pt-10 text-[#eafaf1]">
      <Container>
        <div className="flex flex-wrap justify-between gap-6">
          <div>
            <div className="font-display text-[1.15rem] font-extrabold text-white">SEHATDOST</div>
            <p className="mt-2.5 max-w-[600px] text-[0.8rem] opacity-80">{copy.footerDisclaimer}</p>
          </div>
        </div>
        <div className="mt-6 border-t border-white/15 pt-4 text-center text-[0.78rem] opacity-75">
          {copy.footerBottom}
        </div>
      </Container>
    </footer>
  );
}
