import { PSEO_CONTAINER, PSEO_PROSE, PSEO_SECTION, PSEO_SECTION_MUTED } from '@/components/programmatic-seo';
import { FactComparisonTable } from '@/components/trust/FactComparisonTable';
import type { IndustrySolution } from '@/config/industry-solutions';

type Props = {
  data: IndustrySolution;
};

export function IndustryPseoSections({ data }: Props) {
  const pseo = data.pseo;
  if (!pseo) return null;

  return (
    <>
      <section
        className={PSEO_SECTION}
        aria-labelledby="products-table-heading"
      >
        <div className={`${PSEO_CONTAINER}`}>
          <div className={PSEO_PROSE}>
            <h2 id="products-table-heading" className="text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
              Typische Gefahrstoffe in Ihrem Betrieb
            </h2>
            <p className="mt-3 text-[#8fa4c0]">
              Beispiele aus der Praxis — ergänzen Sie alle Produkte, die Sie tatsächlich beziehen, lagern oder einsetzen.
            </p>
          </div>
          <div className="mt-8 min-w-0">
            <FactComparisonTable
              table={{
                caption: 'Typische Produkte, Gebinde, Gefahrenart und betriebliche Pflichten',
                columnLabels: ['Typisches Produkt', 'Typisches Gebinde', 'Gefahrenart in Worten', 'Konkrete Pflicht im Betrieb'],
                rows: pseo.typicalProducts.map((row) => ({
                  label: row.product,
                  values: [row.gebinde, row.hazardKind, row.workplaceDuty],
                })),
              }}
            />
          </div>
        </div>
      </section>

      <section className={`${PSEO_SECTION} bg-[#0f1e35]/30 text-left`} aria-labelledby="inspection-heading">
        <div className={`${PSEO_CONTAINER} ${PSEO_PROSE}`}>
          <h2 id="inspection-heading" className="text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
            Häufige Mängel bei Begehungen der {pseo.berufsgenossenschaft}
          </h2>
          <ol className="mt-6 list-decimal space-y-4 pl-5 text-sm leading-relaxed text-[#c8d4e6]">
            {pseo.inspectionDeficiencies.map((item) => (
              <li key={item.slice(0, 48)}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={PSEO_SECTION}
        aria-labelledby="excel-compare-heading"
      >
        <div className={PSEO_CONTAINER}>
          <div className={PSEO_PROSE}>
            <h2 id="excel-compare-heading" className="text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
              Excel-Ordner vs. Gefahrstoff-QR
            </h2>
          </div>
          <div className="mt-8 min-w-0">
            <FactComparisonTable
              table={{
                caption: 'Vergleich manueller Dokumentation und Gefahrstoff-QR',
                columnLabels: ['Thema', 'Excel-Ordner', 'Gefahrstoff-QR'],
                rows: pseo.excelComparison.map((row) => ({
                  label: row.topic,
                  values: [row.excelWorkflow, row.gqrWorkflow],
                })),
              }}
            />
          </div>
        </div>
      </section>

      <section className={`${PSEO_SECTION_MUTED} text-left`} aria-labelledby="industry-faq-heading">
        <div className={`${PSEO_CONTAINER} ${PSEO_PROSE}`}>
          <h2 id="industry-faq-heading" className="text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
            Fragen aus der Praxis
          </h2>
          <div className="mt-8 space-y-8">
            {pseo.faqItems.map((item) => (
              <article key={item.question}>
                <h3 className="text-base font-bold text-[#f0f6ff] sm:text-lg">{item.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8fa4c0]">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}