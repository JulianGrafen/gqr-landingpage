import Link from 'next/link';
import { SdbLivePreviewDropzone } from '@/components/sdb-preview';
import { ManualVsGqrComparison } from '@/components/deepinfo/ManualVsGqrComparison';
import { LandingHeroWithMedia } from '@/components/seo-silo/LandingHeroWithMedia';
import { LandingPageWrapper } from '@/components/seo-silo/LandingPageWrapper';
import { LandingProseSection } from '@/components/seo-silo/LandingProseSection';
import { LandingSplitMediaSection } from '@/components/seo-silo/LandingSplitMediaSection';
import {
 GEFAHrstoff_APP_COMPARISON,
 GEFAHrstoff_APP_SILO_CONFIG,
 GEFAHrstoff_APP_TYPES,
} from '@/config/seo-silo/pages/gefahrstoff-app';
import { NOTFALL_QR_SCAN_DEMO } from '@/config/home-sections/notfall-qr-scan-demo';

export function GefahrstoffAppSiloPage() {
 return (
 <LandingPageWrapper
 config={GEFAHrstoff_APP_SILO_CONFIG}
 heroSlot={
 <LandingHeroWithMedia
 hero={GEFAHrstoff_APP_SILO_CONFIG.hero}
 imageVariant="portrait"
 image={{
 src: '/images/notfallansicht-ethanol-mobile.jpg',
 webpSrc: '/images/notfallansicht-ethanol-mobile.webp',
 alt: 'Notfallansicht für Ethanol nach dem QR-Scan: Signalwort, Piktogramm, Erste Hilfe, Tasten für Notruf und Giftnotruf',
 width: 590,
 height: 975,
 }}
 />
 }
 >
 <section className="gqr-container py-10 sm:py-14" aria-label="SDB Live-Vorschau">
 <SdbLivePreviewDropzone variant="next" className="mx-auto max-w-3xl" />
 </section>

 <LandingProseSection
 id={GEFAHrstoff_APP_TYPES.id}
 eyebrow={GEFAHrstoff_APP_TYPES.eyebrow}
 title={GEFAHrstoff_APP_TYPES.title}
 intro={GEFAHrstoff_APP_TYPES.intro}
 >
 {GEFAHrstoff_APP_TYPES.items.map((item) => (
 <p key={item.lead}>
 <strong>{item.lead}</strong> {item.text}
 </p>
 ))}
 <p>
 Für den Druck der QR-Codes am Umfüllgebinde gibt es die{' '}
 <Link href="/etikettensoftware-gefahrstoffe/" className="gqr-link">
 Software für Gefahrstoffkennzeichnung
 </Link>
 . Den gesamten Funktionsumfang der{' '}
 <Link href="/" className="gqr-link">
 Gefahrstoffmanagement Software
 </Link>{' '}
 zeigt die Startseite.
 </p>
 </LandingProseSection>

 <LandingSplitMediaSection
 id="qr-scan-demo"
 eyebrow="So läuft der Scan ab"
 title="Vom Gebinde zur Ersten Hilfe, ohne Umweg über das Büro"
 lead="Jemand bekommt einen Spritzer ins Auge. Wer daneben steht, scannt den Code am Kanister und liest, was zu tun ist."
 bullets={[
 'QR-Code an Kanister, Fass, Regal oder Werkstattwagen',
 'Erste-Hilfe-Maßnahmen aus Abschnitt 4 des Sicherheitsdatenblatts, ohne Login',
 'Die Ansicht zeigt immer den Stand, der im Verzeichnis hinterlegt ist',
 ]}
 media={{
 kind: 'video',
 src: NOTFALL_QR_SCAN_DEMO.mp4Src,
 title: NOTFALL_QR_SCAN_DEMO.title,
 alt: NOTFALL_QR_SCAN_DEMO.ariaLabel,
 width: NOTFALL_QR_SCAN_DEMO.width,
 height: NOTFALL_QR_SCAN_DEMO.height,
 }}
 mediaVariant="portrait"
 reverse
 cta={{
 label: 'Testzugang starten',
 href: 'https://app.gefahrstoff-qr.de/register',
 external: true,
 }}
 />

 <LandingProseSection
 id="zugang-am-arbeitsplatz"
 eyebrow="§ 14 GefStoffV und TRGS 555"
 title="Was beim Zugang am Arbeitsplatz gilt"
 intro="Die Gefahrstoffverordnung schreibt keine App vor. Sie verlangt, dass Beschäftigte an die Informationen kommen, die sie für ihre Arbeit brauchen."
 >
 <p>
 <strong>Betriebsanweisung:</strong> Sie muss schriftlich vorliegen, verständlich sein und den Beschäftigten zugänglich gemacht werden (§ 14 Absatz 1 GefStoffV). TRGS 555 nennt dafür eine geeignete Stelle an der Arbeitsstätte, möglichst in Arbeitsplatznähe. Ändern sich die Arbeitsbedingungen maßgeblich, muss sie aktualisiert werden.
 </p>
 <p>
 <strong>Sicherheitsdatenblatt:</strong> Beschäftigte brauchen Zugang zu den Datenblättern der Stoffe, mit denen sie arbeiten. Das ist in Papierform oder digital möglich (TRGS 555 Nummer 4). Erklären Sie in der Unterweisung, wie der Zugang funktioniert.
 </p>
 <p>
 <strong>Unterweisung:</strong> Sie bleibt mündlich, findet vor Aufnahme der Beschäftigung und danach mindestens jährlich statt und wird von den Unterwiesenen unterschrieben (§ 14 Absatz 2 GefStoffV). Der QR-Code ersetzt sie nicht.
 </p>
 </LandingProseSection>

 <div className="gqr-container py-14 lg:py-20">
 <ManualVsGqrComparison
 targetAudience={GEFAHrstoff_APP_COMPARISON.targetAudience}
 comparison={{
 leftColumnTitle: 'Ordner und Ausdruck',
 rightColumnTitle: 'Gefahrstoff-QR am Smartphone',
 rows: [...GEFAHrstoff_APP_COMPARISON.rows],
 }}
 />
 </div>

 <LandingProseSection
 id="einsatzszenarien"
 eyebrow="Aus der Praxis"
 title="Wo sich der QR-Code am Gebinde lohnt"
 variant="raised"
 >
 <p>
 <strong>Werkstatt:</strong> Bremsenreiniger, Kühlschmierstoff und Lack stehen direkt am Arbeitsplatz. Ausdrucke werden dort schnell ölig oder verschwinden. Ein Etikett am Gebinde bleibt, wo es gebraucht wird.
 </p>
 <p>
 <strong>Baustelle:</strong> Gebinde wandern zwischen Containern und Kolonnen. Der Code wandert mit. Prüfen Sie vorher, ob vor Ort Internetempfang besteht.
 </p>
 <p>
 <strong>Lager:</strong> Für die Frage, was neben wem stehen darf, reicht der Scan allein nicht. Dafür gibt es im Verzeichnis die Prüfung der Zusammenlagerung und auf der Website den{' '}
 <Link href="/trgs-510-zusammenlagerungs-check/" className="gqr-link">
 Check nach TRGS 510
 </Link>
 .
 </p>
 <p>
 Grundlage für alle QR-Codes ist das{' '}
 <Link href="/gefahrstoffkataster-software/" className="gqr-link">
 Gefahrstoffkataster
 </Link>
 . Wer noch keines hat, kann mit der{' '}
 <Link href="/gefahrstoffverzeichnis-excel-vorlage/" className="gqr-link">
 Excel-Vorlage
 </Link>{' '}
 anfangen und später umsteigen.
 </p>
 </LandingProseSection>
 </LandingPageWrapper>
 );
}