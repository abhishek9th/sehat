import type { SehatDostResponseData } from '../types/sehatDost';
import { useLanguage } from '../i18n/LanguageContext';

type AssistantResponseCardProps = {
  data: SehatDostResponseData;
};

function BulletList({ items, title }: { items: string[]; title: string }) {
  if (items.length === 0) return null;

  return (
    <div>
      <p className="font-semibold text-neutral-charcoal mb-1">{title}</p>
      <ul className="list-disc pl-4 space-y-0.5 text-neutral-charcoal">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function AssistantResponseCard({ data }: AssistantResponseCardProps) {
  const { t } = useLanguage();

  const severityKey = data.severity?.toLowerCase() ?? '';
  const severityLabel =
    t.assistant.severityLevels[severityKey] ??
    (data.severity ? data.severity.charAt(0).toUpperCase() + data.severity.slice(1) : '');

  return (
    <div className="space-y-3">
      {data.emergency && (
        <div className="rounded-xl border border-emergency/30 bg-red-50 px-3 py-2 text-sm text-emergency font-medium">
          {t.assistant.emergency}
        </div>
      )}

      {data.doctor_visit ? (
        <div className="rounded-xl border border-warning/30 bg-yellow-50 px-3 py-2 text-sm text-neutral-charcoal">
          {t.assistant.doctorRecommended}
        </div>
      ) : (
        !data.emergency && (
          <div className="rounded-xl border border-sage/30 bg-sage-lighter px-3 py-2 text-sm text-neutral-charcoal">
            {t.assistant.homeCareSufficient}
          </div>
        )
      )}

      <div>
        <p className="font-bold text-neutral-charcoal text-base">{data.title}</p>
        {severityLabel && (
          <p className="text-xs text-neutral-medium mt-0.5">
            {t.assistant.severity}: <span className="font-medium">{severityLabel}</span>
          </p>
        )}
      </div>

      {data.possible_conditions.length > 0 && (
        <div>
          <p className="font-semibold text-neutral-charcoal mb-1.5">{t.assistant.possibleConditions}</p>
          <div className="flex flex-wrap gap-1.5">
            {data.possible_conditions.map((condition) => (
              <span
                key={condition}
                className="inline-block px-2.5 py-1 rounded-full bg-sage-light text-xs font-medium text-neutral-charcoal"
              >
                {condition}
              </span>
            ))}
          </div>
        </div>
      )}

      <BulletList items={data.prevention} title={t.assistant.prevention} />
      <BulletList items={data.home_care} title={t.assistant.homeCare} />

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-neutral-tint px-2.5 py-2">
          <span className="text-neutral-medium">{t.assistant.doctorVisit}</span>
          <p className="font-semibold text-neutral-charcoal">
            {data.doctor_visit ? t.assistant.yes : t.assistant.no}
          </p>
        </div>
        <div className="rounded-lg bg-neutral-tint px-2.5 py-2">
          <span className="text-neutral-medium">{t.assistant.emergencyLabel}</span>
          <p className="font-semibold text-neutral-charcoal">
            {data.emergency ? t.assistant.yes : t.assistant.no}
          </p>
        </div>
      </div>

      {data.summary && (
        <p className="text-xs text-neutral-medium border-t border-sage-light/50 pt-2 leading-relaxed">
          {data.summary}
        </p>
      )}
    </div>
  );
}
