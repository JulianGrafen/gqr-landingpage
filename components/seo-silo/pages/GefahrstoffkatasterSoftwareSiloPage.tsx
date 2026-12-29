import Link from 'next/link';
import { SdbLivePreviewDropzone } from '@/components/sdb-preview';
import { ManualVsGqrComparison } from '@/components/deepinfo/ManualVsGqrComparison';
import { LandingHeroWithMedia } from '@/components/seo-silo/LandingHeroWithMedia';
import { LandingPageWrapper } from '@/components/seo-silo/LandingPageWrapper';
import { LandingProseSection } from '@/components/seo-silo/LandingProseSection';
import { LandingProseSections } from '@/components/seo-silo/LandingProseSections';
import { LandingRoiSection } from '@/components/seo-silo/LandingRoiSection';
import {
 KATASTER_SOFTWARE_COMPARISON,
 KATASTER_SOFTWARE_SILO_CONFIG,
} from '@/config/seo-silo/pages/gefahrstoffkataster-software';
import { KATASTER_SOFTWARE_PROSE, KATASTER_SOFTWARE_ROI_COPY } from '@/config/seo-silo/pages/gefahrstoffkataster-software-prose';

export function GefahrstoffkatasterSoftwareSiloPage() {
 return (
 <LandingPageWrapper
 config={KATASTER_SOFTWARE_SILO_CONFIG}
 heroSlot={
 <LandingHeroWithMedia
 hero={KATASTER_SOFTWARE_SILO_CONFIG.hero}
 image={{
 src: '/images/app-screenshot-dashboard.png',
 alt: 'Gefahrstoffkataster Software: Dashboard mit Sicherheitsdatenblatt-Status, Filtern und Compliance-KPIs',
 width: 1024,
 height: 580,
 }}
 />
 }
 >
 <section className="gqr-container py-10 sm:py-14" aria-label="SDB Live-Vorschau">
 <SdbLivePreviewDropzone variant="next" className="mx-auto max-w-3xl" />
 </section>

 <LandingRoiSection {...KATASTER_SOFTWARE_ROI_COPY} />

 <LandingProseSections sections={KATASTER_SOFTWARE_PROSE} />

 <LandingProseSection
 id="weitere-bausteine"
 eyebrow="Weitere Bausteine"
 title="Vom Verzeichnis zum Etikett und zum QR-Scan"
 >
 <p>
 Aus demselben Datensatz drucken Sie Etiketten mit der{' '}
 <Link href="/etikettensoftware-gefahrstoffe/" className="gqr-link">
 Software für Gefahrstoffkennzeichnung
 </Link>
 . Beschäftigte öffnen die Stoffansicht am Gebinde mit der{' '}
 <Link href="/gefahrstoff-app/" className="gqr-link">
 Gefahrstoff App
 </Link>
 . Alle Bausteine der{' '}
 <Link href="/" className="gqr-link">
 Chemikalienkataster Software
 </Link>{' '}
 finden Sie auf der Startseite, die Auswahlkriterien im{' '}
 <Link href="/wissen/gefahrstoffmanagement-software/" className="gqr-link">
 Vergleich von Excel, EHS-System und Spezialsoftware
 </Link>
 .
 </p>
 </LandingProseSection>
 </LandingPageWrapper>
 );
}
