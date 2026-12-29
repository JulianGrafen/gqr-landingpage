import { APPROVAL_OWNER_EMPLOYER } from '@/config/compliance/assurance';
import { REGISTER_CTA_LABEL } from '@/config/register-cta';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IndustryPseoSections } from '@/components/loesungen/IndustryPseoSections';
import { IndustrySlugHero } from '@/components/loesungen/IndustrySlugHero';
import { SifaMandantenFunnelHero } from '@/components/loesungen/SifaMandantenFunnelHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { LegalSourcesSection } from '@/components/seo/LegalSourcesSection';
import { INDUSTRY_SOURCE_IDS } from '@/config/legal/legal-sources';
import { ComplianceAssuranceSection } from '@/components/compliance/ComplianceAssuranceSection';
import { RegulationStripSection } from '@/components/compliance/RegulationStrip';
import {
  PSEO_CONTAINER,
  PSEO_PAGE_MAIN,
  PSEO_PROSE,
  PSEO_SECTION,
  PSEO_SECTION_HERO,
  PSEO_SECTION_MUTED,
} from '@/components/programmatic-seo';
import { SdbTrustFeatureList } from '@/components/programmatic-seo/SdbTrustFeatureList';
import { SdbLivePreviewDropzone } from '@/components/sdb-preview';
import { LandingFaqSection } from '@/components/seo-silo/LandingFaqSection';
import {
  getIndustry,
  INDUSTRY_SLUGS,
  type IndustrySlug,
  type IndustrySolution,
} from '@/config/industry-solutions';
import { buildBreadcrumbSchema } from '@/lib/seo/build-breadcrumb-schema';
import { buildFaqPageSchema } from '@/lib/seo/build-faq-page-schema';
import { buildIndustryBreadcrumbs } from '@/lib/seo/build-industry-seo';
import { buildIndustrySeoMetaWithStriking } from '@/lib/seo/resolve-loesungen-striking-seo';
import { LoesungenStrikingVorteilProse } from '@/components/loesungen/LoesungenStrikingVorteilProse';
import { StrikingDistanceMidPageCta } from '@/components/marketing/StrikingDistanceMidPageCta';
import { getLoesungenStrikingOverride } from '@/lib/seo/loesungen-striking-overrides';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import type { JsonLdObject } from '@/lib/seo/serialize-json-ld';

type PageProps = {
  params: { slug: string };
};

/** Kfz-Werkstatt: vollständige statische Landingpage (scripts/generate-kfz-werkstatt-landing.tsx). */
const STATIC_INDUSTRY_LANDINGS: IndustrySlug[] = ['kfz-werkstatt'];

export function generateStaticParams(): { slug: IndustrySlug }[] {
  return INDUSTRY_SLUGS.filter((slug) => !STATIC_INDUSTRY_LANDINGS.includes(slug)).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const data = getIndustry(params.slug);
  if (!data) return { title: 'Seite nicht gefunden' };
  return buildMetadata(buildIndustrySeoMetaWithStriking(data));
}

function buildIndustrySchemas(data: IndustrySolution): JsonLdObject[] {
  const faqItems = data.faq?.length
    ? [...data.faq]
    : data.pseo?.faqItems?.length
      ? [...data.pseo.faqItems]
      : [];
  return [
    buildBreadcrumbSchema(buildIndustryBreadcrumbs(data)),
    ...(faqItems.length ? [buildFaqPageSchema(faqItems)] : []),
  ];
}

export default function IndustryPage({ params }: PageProps) {
  const data = getIndustry(params.slug);
  if (!data) notFound();

  const funnelDropzoneFirst = data.sifaFunnelDropzoneFirst === true && data.showSdbPreview;
  const strikingOverride = getLoesungenStrikingOverride(data.slug);

  return (
    <main className={PSEO_PAGE_MAIN}>
      <JsonLd data={buildIndustrySchemas(data)} />
      {funnelDropzoneFirst ? (
        <SifaMandantenFunnelHero data={data} />
      ) : (
        <section className={`${PSEO_SECTION_HERO} lg:py-24`} aria-labelledby="industry-hero-title">
          <div className={`${PSEO_CONTAINER} ${PSEO_PROSE}`}>
            <IndustrySlugHero data={data} />
          </div>
          {data.showSdbPreview ? (
            <div className={`${PSEO_CONTAINER} ${PSEO_PROSE} mt-12`}>
              <SdbLivePreviewDropzone variant="next" />
              <SdbTrustFeatureList />
            </div>
          ) : null}
        </section>
      )}

      <RegulationStripSection />

      <IndustryPseoSections data={data} />

      {strikingOverride?.midPageCta ? (
        <StrikingDistanceMidPageCta copy={strikingOverride.midPageCta} variant="wissen" />
      ) : null}

      <section
        className={PSEO_SECTION}
        aria-labelledby="stoffe-heading"
      >
        <div className={PSEO_CONTAINER}>
          <h2 id="stoffe-heading" className="text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
            Häufige Gefahrstoffe in Ihrer Branche
          </h2>
          <p className="mt-3 text-[#8fa4c0]">
            Beispiele aus der Praxis — ergänzen Sie im Betrieb alle Stoffe, die Sie tatsächlich einsetzen, lagern oder
            abgeben.
          </p>
          <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2" role="list">
            {data.typischeStoffe.map((stoff) => (
              <li
                key={stoff}
                className="flex gap-3 rounded-xl border border-white/[0.08] bg-[#0f1e35]/60 px-4 py-3 text-sm font-medium text-[#c8d4e6]"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-300" aria-hidden />
                <span>{stoff}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={PSEO_SECTION_MUTED} aria-labelledby="vorteil-heading">
        <div className={PSEO_CONTAINER}>
          <div className={PSEO_PROSE}>
          <h2 id="vorteil-heading" className="text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
            Wie Gefahrstoff-QR Ihr {data.brancheGenitiv} erleichtert
          </h2>
          <p className="mt-6 text-lg font-semibold leading-relaxed text-[#f0f6ff]">{data.spezifischerVorteil}</p>
          <p className="mt-6 leading-relaxed text-[#8fa4c0]">{data.handwerkAbsatz}</p>
          {strikingOverride?.vorteilProse ? (
            <LoesungenStrikingVorteilProse paragraphs={strikingOverride.vorteilProse} />
          ) : data.slug === 'geruestbau' ? (
            <p className="mt-6 text-sm leading-relaxed text-[#8fa4c0]">
              Verzeichnis und Betriebsanweisungen starten Sie mit dem{' '}
              <Link href="/" className="font-semibold text-teal-300 underline underline-offset-2">
                Livetest auf der Startseite
              </Link>
              , Lagerkonflikte prüfen Sie im{' '}
              <Link
                href="/trgs-510-zusammenlagerungs-check/"
                className="font-semibold text-teal-300 underline underline-offset-2"
              >
                TRGS-510-Zusammenlagerungs-Check
              </Link>
              . Mobil auf der Baustelle hilft die{' '}
              <Link
                href="/wissen/gefahrstoffkataster-erstellen/"
                className="font-semibold text-teal-300 underline underline-offset-2"
              >
                Schrittfolge Gefahrstoffkataster erstellen
              </Link>
              .
            </p>
          ) : null}
          <p className="mt-6 text-sm leading-relaxed text-[#8fa4c0]">
            Gefahrstoff-QR unterstützt Sie bei einem{' '}
            <strong className="font-semibold text-[#c8d4e6]">Gefahrstoffverzeichnis nach §&nbsp;6 GefStoffV</strong> und
            bei <strong className="font-semibold text-[#c8d4e6]">Betriebsanweisungen</strong>, die Sie fachlich prüfen
            und freigeben. KI extrahiert strukturierte Angaben aus dem Sicherheitsdatenblatt — Sie behalten die
            Verantwortung für Bewertung und Dokumentation.
          </p>
          </div>
        </div>
      </section>

      <ComplianceAssuranceSection approvalOwner={APPROVAL_OWNER_EMPLOYER} />

      <section className="border-t border-white/[0.07] bg-[#0f1e35] px-4 py-16 sm:px-6 lg:px-8" aria-label="Handlungsaufruf">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[#f0f6ff] sm:text-3xl">
            Gefahrstoffverzeichnis und Betriebsanweisungen ohne Excel-Chaos
          </h2>
          <p className="mt-4 text-[#8fa4c0]">
            Legen Sie mit Ihren echten Sicherheitsdatenblättern los — unverbindlich testen, ohne Kreditkarte.
          </p>
          <Link href="https://app.gefahrstoff-qr.de/register" className="gqr-cta-primary gqr-cta-primary--lg mt-8">
            {REGISTER_CTA_LABEL}
          </Link>
          <p className="mt-4 text-sm text-[#8fa4c0]">
            Fragen?{' '}
            <a
              href="mailto:info@gefahrstoff-qr.de"
              className="font-semibold text-teal-300 underline-offset-2 hover:underline"
            >
              info@gefahrstoff-qr.de
            </a>
          </p>
        </div>
      </section>
      {data.faq?.length ? <LandingFaqSection faq={[...data.faq]} id="industry-faq" /> : null}
      <LegalSourcesSection sourceIds={INDUSTRY_SOURCE_IDS} />
    </main>
  );
}