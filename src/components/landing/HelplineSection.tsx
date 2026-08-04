import { helplineNumbers, landingCopy } from '../../data/landingContent';
import { useLanguage } from '../../i18n/LanguageContext';
import Container from './Container';

export default function HelplineSection() {
  const { language } = useLanguage();
  const copy = landingCopy[language];

  return (
    <section className="py-[70px]">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-4xl bg-gradient-to-br from-green-deep to-green-mid px-10 py-9 text-white">
          <div>
            <h3 className="font-display text-[1.3rem] font-bold">{copy.helplineHeading}</h3>
            <p className="mt-1.5 text-[0.9rem] opacity-90">{copy.helplineSub}</p>
          </div>
          <div className="flex flex-wrap gap-[22px]">
            {helplineNumbers.map((item) => (
              <div key={item.number}>
                <b className="block font-display text-[1.4rem] text-marigold-light">{item.number}</b>
                <span className="block text-[0.78rem] opacity-85">
                  {language === 'hi' ? item.hi : item.en}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
