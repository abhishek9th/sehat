import { galleryItems, landingCopy } from '../../data/landingContent';
import { useLanguage } from '../../i18n/LanguageContext';
import Container from './Container';

function HandwashArt() {
  return (
    <svg viewBox="0 0 400 220" width="100%" aria-hidden="true">
      <rect width="400" height="220" fill="#eaf7ef" />
      <circle cx="90" cy="110" r="55" fill="#3fb475" />
      <circle cx="90" cy="95" r="4" fill="#155d3f" />
      <path d="M55 150 q35 40 70 0" stroke="#155d3f" strokeWidth="5" fill="none" />
      <path d="M170 60 c40 0 60 30 60 70 c0 45 -35 70 -80 70" stroke="#ff8a3d" strokeWidth="8" fill="none" />
      <circle cx="255" cy="70" r="10" fill="#ff8a3d" />
      <path d="M230 150 c10 20 40 30 60 15" stroke="#1f8a56" strokeWidth="6" fill="none" />
      <g transform="translate(300,130)">
        <circle r="30" fill="#ffd37a" />
        <path d="M-14 -4 h28 M0 -18 v28" stroke="#155d3f" strokeWidth="6" />
      </g>
    </svg>
  );
}

function VaccineArt() {
  return (
    <svg viewBox="0 0 400 220" width="100%" aria-hidden="true">
      <rect width="400" height="220" fill="#eaf7ef" />
      <line x1="40" y1="180" x2="360" y2="180" stroke="#155d3f" strokeWidth="3" />
      <rect x="60" y="120" width="30" height="60" fill="#3fb475" />
      <rect x="130" y="90" width="30" height="90" fill="#1f8a56" />
      <rect x="200" y="60" width="30" height="120" fill="#ff8a3d" />
      <rect x="270" y="100" width="30" height="80" fill="#3fb475" />
      <text x="60" y="200" fontSize="12" fill="#4d6459" fontFamily="sans-serif">
        0-1yr
      </text>
      <text x="120" y="200" fontSize="12" fill="#4d6459" fontFamily="sans-serif">
        1-2yr
      </text>
      <text x="195" y="200" fontSize="12" fill="#4d6459" fontFamily="sans-serif">
        2-5yr
      </text>
      <text x="265" y="200" fontSize="12" fill="#4d6459" fontFamily="sans-serif">
        Booster
      </text>
    </svg>
  );
}

function DietArt() {
  return (
    <svg viewBox="0 0 400 220" width="100%" aria-hidden="true">
      <rect width="400" height="220" fill="#eaf7ef" />
      <circle cx="200" cy="115" r="80" fill="#ffffff" stroke="#1f8a56" strokeWidth="4" />
      <path d="M200 115 L200 35 A80 80 0 0 1 269 155 Z" fill="#ff8a3d" />
      <path d="M200 115 L269 155 A80 80 0 0 1 131 155 Z" fill="#3fb475" />
      <path d="M200 115 L131 155 A80 80 0 0 1 200 35 Z" fill="#ffd37a" />
    </svg>
  );
}

const arts = {
  handwash: HandwashArt,
  vaccine: VaccineArt,
  diet: DietArt,
};

export default function GallerySection() {
  const { language } = useLanguage();
  const copy = landingCopy[language];

  return (
    <section className="bg-green-paler py-[70px]">
      <Container>
        <div className="mx-auto mb-10 max-w-[680px] text-center">
          <h2 className="font-display text-[2rem] font-bold text-green-deep">{copy.galleryHeading}</h2>
          <p className="mt-2.5 text-text-muted">{copy.gallerySub}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {galleryItems.map((item) => {
            const Art = arts[item.kind];
            return (
              <article
                key={item.en_title}
                className="overflow-hidden rounded-3xl border border-[#e3f3e9] bg-white shadow-card"
              >
                <figure className="m-0 bg-green-pale">
                  <Art />
                  <figcaption className="px-[18px] py-4">
                    <h3 className="font-display text-base font-bold text-green-deep">
                      {language === 'hi' ? item.hi_title : item.en_title}
                    </h3>
                    <p className="mt-1.5 text-[0.85rem] text-text-muted">
                      {language === 'hi' ? item.hi_desc : item.en_desc}
                    </p>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
