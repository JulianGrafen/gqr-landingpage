import { APPROVAL_OWNER_EMPLOYER } from '@/config/compliance/assurance';
import Link from 'next/link';
import { StrikingDistanceMidPageCta } from '@/components/marketing/StrikingDistanceMidPageCta';
import { ManualVsGqrComparison } from '@/components/deepinfo/ManualVsGqrComparison';
import { LandingHeroWithMedia } from '@/components/seo-silo/LandingHeroWithMedia';
import { LandingPageWrapper } from '@/components/seo-silo/LandingPageWrapper';
import { LandingProseSection } from '@/components/seo-silo/LandingProseSection';
import { LandingProseSections } from '@/components/seo-silo/LandingProseSections';
import { CLP_TRANSITION_SECTION } from '@/config/compliance/clp-transition';
import { LandingStepsSection } from '@/components/seo-silo/LandingStepsSection';
import {
 KATASTER_ERSTELLEN_COMPARISON,
 KATASTER_ERSTELLEN_SILO_CONFIG,
 KATASTER_ERSTELLEN_STEPS,
} from '@/config/seo-silo/pages/gefahrstoffkataster-erstellen';
import { KATASTER_ERSTELLEN_STRIKING } from '@/config/seo/striking-distance-2026-11-30';

export function GefahrstoffkatasterErstellenSiloPage() {
 return (
 <LandingPageWrapper
 config={KATASTER_ERSTELLEN_SILO_CONFIG}
 approvalOwner={APPROVAL_OWNER_EMPLOYER}
 heroSlot={
 <LandingHeroWithMedia
 hero={KATASTER_ERSTELLEN_SILO_CONFIG.hero}
 image={{
 src: '/images/aktivitätsprotokoll.jpeg',
 alt: 'Aktivitäten-Protokoll in Gefahrstoff-QR: Nachweise mit Revisionsverlauf beim Gefahrstoffkataster erstellen',
 width: 1180,
 height: 665,
 }}
 />
 }
 >
 <LandingStepsSection
 id="schritte"
 title="6 Schritte zum Gefahrstoffkataster — nach TRGS und GefStoffV"
 subline="Die typische Vorgehensweise, die Auditoren und die Berufsgenossenschaft erwarten — unabhängig davon, ob Sie manuell starten oder den Prozess digitalisieren."
 steps={KATASTER_ERSTELLEN_STEPS}
 />

 <LandingProseSection
 id="interne-verlinkung-kataster"
 eyebrow="Praxis"
 title="Verzeichnis, Lagerung und Software im Zusammenspiel"
 intro="Die Schrittfolge lebt von Querverweisen: Verzeichnis, TRGS 510 und Betriebsanweisungen sollten aus einer Datenbasis kommen."
 >
 <p>
 Den Einstieg mit eigenem Sicherheitsdatenblatt testen Sie über den{' '}
 <Link href="/#live-demo" className="gqr-link">
 Livetest auf der Startseite
 </Link>
 . Lagerkonflikte prüfen Sie mit dem{' '}
 <Link href="/trgs-510-zusammenlagerungs-check/" className="gqr-link">
 TRGS-510-Zusammenlagerungs-Check
 </Link>
 . Für Werkstätten bündelt die{' '}
 <Link href="/loesungen/kfz-werkstatt/" className="gqr-link">
 Kfz-Werkstatt-Lösung
 </Link>{' '}
 Verzeichnis und Betriebsanweisungen.
 </p>
 </LandingProseSection>

 <StrikingDistanceMidPageCta copy={KATASTER_ERSTELLEN_STRIKING.midPageCta} variant="wissen" />

 <LandingProseSection
 id="rechtliche-anatomie"
 eyebrow="Gesetzliches Fundament & Betreiberverantwortung"
 title="Die rechtliche Anatomie des Gefahrstoffverzeichnisses: Mehr als nur eine Bestandsliste"
 intro="Das Gefahrstoffverzeichnis ist die Datengrundlage für Gefährdungsbeurteilung, Betriebsanweisung und Unterweisung."
 >
 <p>
 Die Erstellung eines Gefahrstoffkatasters leitet sich direkt aus dem Arbeitsschutzgesetz (ArbSchG) und spezifisch aus <strong>§ 6 der Gefahrstoffverordnung (GefStoffV)</strong> ab. Der Gesetzgeber fordert hier die sogenannte "Informationsermittlung und Gefährdungsbeurteilung". Bevor ein Mitarbeiter auch nur in die Nähe eines potenziell gefährlichen Stoffes kommt, muss der Arbeitgeber Art, Ausmaß und Dauer der Exposition ermitteln. Das Gefahrstoffverzeichnis ist der zwingende erste Schritt dieser Kette. Ohne ein aktuelles, nachvollziehbares Verzeichnis fehlt der Gefährdungsbeurteilung nach <strong>TRGS 400</strong> eine vollständige Datenbasis.
 </p>
 <p>
 Auditoren der Berufsgenossenschaften (BG) und der Gewerbeaufsicht prüfen heute nicht mehr nur das Vorhandensein eines Aktenordners. Sie prüfen die <strong>Kausalität und Nachweisführung mit Revisionsverlauf</strong>. Ein rechtskonformes Verzeichnis muss zwingend folgende Parameter abbilden: Die Bezeichnung des Stoffes, die Einstufung (Gefahrenklassen, H- und P-Sätze nach CLP-Verordnung), die im Betrieb verwendeten Mengenbereiche, die spezifischen Arbeitsbereiche, in denen der Stoff genutzt wird, sowie den direkten Verweis auf das entsprechende, aktuelle Sicherheitsdatenblatt .
 </p>
 <p>
 Auch ältere Stände können wichtig werden: Bei einem Arbeitsunfall oder dem Verdacht auf eine Berufskrankheit kann die Frage aufkommen, <strong>welchen Stoffen jemand vor Jahren ausgesetzt war</strong>. Eine überschriebene Excel-Zeile beantwortet das nicht. Bewahren Sie deshalb frühere Versionen von Verzeichnis und Sicherheitsdatenblättern auf.
 </p>
 </LandingProseSection>

 <LandingProseSections sections={[CLP_TRANSITION_SECTION]} />

 <LandingProseSection
 id="fehler"
 eyebrow="Haftungsrisiken & Prozessfehler"
 title="Warum manuell erstellte Kataster bei Audits scheitern"
 intro="Ein Gefahrstoffverzeichnis ist kein starres Dokument, sondern ein lebender Compliance-Prozess. Die meisten Projekte scheitern nicht an mangelnder Fachkenntnis der SiFa, sondern an Werkzeugen, die nicht skalieren."
 >
 <p>
 <strong>1. Das Excel-Paradoxon (Fehlende Nachweisführung mit Revisionsverlauf):</strong>
 Eine Excel-Tabelle ist schnell angelegt, führt ohne eigene Versionierung aber keine Historie. Wird die Zeile nach einem neuen Sicherheitsdatenblatt überschrieben, ist der frühere Stand verloren. Später lässt sich dann kaum noch zeigen, welche Einstufung zu einem bestimmten Zeitpunkt hinterlegt war.
 </p>
 <p>
 <strong>2. Trennung von Verzeichnis und Gefährdungsbeurteilung (TRGS 400):</strong>
 Ein extrem häufiger Audit-Befund ist die isolierte Pflege von Dokumenten. Das Gefahrstoffverzeichnis listet die Stoffe zwar penibel auf, aber die eigentliche Gefährdungsbeurteilung (GB) liegt als totes, veraltetes Word-Dokument auf einem Netzlaufwerk. Nach TRGS 400 bedingt jede signifikante Änderung an der Einstufung oder der verwendeten Menge zwingend eine Neuüberprüfung der GB. Manuelle Systeme können diese kausale Kette nicht automatisiert triggern. Die Dokumente laufen zwangsläufig asynchron – die SiFa verliert den Überblick über den Revisionsstatus.
 </p>
 <p>
 <strong>3. Die Unterweisungs-Lücke (§ 14 GefStoffV & TRGS 555):</strong>
 Eine Betriebsanweisung zu schreiben, ist lediglich der erste Schritt. Die nachweisliche, arbeitsplatzbezogene Unterweisung der Belegschaft ist der entscheidende zweite Schritt. Wenn H- und P-Sätze aufgrund eines neuen Sicherheitsdatenblätter angepasst werden, muss das Team zwingend nachgeschult werden. Ohne ein System, das solche Änderungen im Kataster protokolliert und die Verantwortlichen proaktiv alarmiert, arbeiten Mitarbeiter am Band schnell nach veralteten und potenziell gefährlichen Schutzmaßnahmen weiter.
 </p>
 <p>
 <strong>4. Blindflug bei Substitutionspflichten (TRGS 600):</strong>
 Das STOP-Prinzip (Substitution, Technische, Organisatorische, Persönliche Schutzmaßnahmen) ist gesetzlich zwingend. An erster Stelle steht immer der Versuch, einen gefährlichen Stoff durch einen weniger gefährlichen zu ersetzen. Besonders bei krebserzeugenden, keimzellmutagenen oder reproduktionstoxischen Stoffen (CMR-Stoffe) verlangt die Behörde eine harte Dokumentation Ihrer Substitutionsversuche. In einem manuellen Kataster gehen diese hochkritischen Stoffe in der Masse der Einträge oft unter.
 </p>
 </LandingProseSection>

 <LandingProseSection
 id="trgs-510-zusammenlagerung"
 eyebrow="Lagerlogistik & TRGS 510"
 title="Die unsichtbare Gefahr im Gefahrstofflager: Zusammenlagerungsverbote"
 variant="raised"
 intro="Das Gefahrstoffkataster endet nicht bei der Erfassung der Piktogramme. Es ist die zwingende Datengrundlage für die sichere Lagerung nach TRGS 510. Wer hier Fehler macht, riskiert fatale chemische Reaktionen."
 >
 <p>
 Die <strong>Technische Regel für Gefahrstoffe 510 (Lagerung von Gefahrstoffen in ortsbeweglichen Behältern)</strong> ist eines der komplexesten Regelwerke im betrieblichen Alltag. Sobald bestimmte Mengenschwellen überschritten werden, greifen strenge Zusammenlagerungsregeln. Das Ziel ist es, zu verhindern, dass bei Leckagen oder Bränden Stoffe miteinander reagieren, die toxische Gase entwickeln oder Explosionen verursachen können.
 </p>
 <p>
 Ein Beispiel aus der Praxis: Säuren und Laugen tragen oft dieselbe Lagerklasse (8B, nicht brennbare ätzende Stoffe), können beim Vermischen aber heftig reagieren. Die Lagerklasse allein reicht hier nicht aus, prüfen Sie zusätzlich Abschnitt 7 und 10 im Sicherheitsdatenblatt und trennen Sie die Auffangwannen. Auch entzündbare Flüssigkeiten (Lagerklasse 3) und oxidierende Stoffe (Lagerklasse 5.1) brauchen besondere Aufmerksamkeit, weil Oxidationsmittel einen Brand verstärken können.
 </p>
 <p>
 <strong>Die Grenze der manuellen Überwachung:</strong> Eine Sicherheitsfachkraft kann die Zusammenlagerungstabelle der TRGS 510 (die Matrix mit den grünen, gelben und roten Kreuzen) für zehn Stoffe manuell im Kopf oder auf Papier prüfen. Bei 150 oder 500 Stoffen, die über verschiedene Werkstätten, Baustellen und Hauptlager verteilt sind, bricht dieses System zusammen. Ein strukturiertes Gefahrstoffkataster muss daher zwingend den Lagerort (Halle, Regal, Wanne) mit der Einstufung verknüpfen. Nur eine systemgestützte Software kann hier im Hintergrund die Konflikte der Lagerklassen (LGK) in Echtzeit berechnen und bei einer Fehlzuordnung sofort Alarm schlagen.
 </p>
 </LandingProseSection>

 <div className="gqr-container py-14 lg:py-20">
 <ManualVsGqrComparison
 targetAudience={KATASTER_ERSTELLEN_COMPARISON.targetAudience}
 comparison={{
 leftColumnTitle: 'Manuelle Kataster-Pflege (Excel / Word / Papier)',
 rightColumnTitle: 'Systemgestützte Compliance (Gefahrstoff-QR)',
 rows: [...KATASTER_ERSTELLEN_COMPARISON.rows],
 }}
 />
 </div>

 <LandingProseSection
 id="ressourcen-und-realitaetscheck"
 eyebrow="Ressourcenplanung & Realitätscheck"
 title="Vorlagen, Software und externe Berater — Was ist wirtschaftlich rational?"
 intro="Arbeitsschutz kostet Geld. Mangelnder Arbeitsschutz kostet die Existenz. Die Entscheidung, wie ein Betrieb sein Kataster aufbaut, muss eine kühle, betriebswirtschaftliche Kalkulation sein."
 >
 <h3>1. Der Einstieg: Excel-Vorlage</h3>
 <p>
 Wir müssen realistisch bleiben: Wenn Ihr Handwerksbetrieb oder Büro weniger als 15 bis 20 ungefährliche Routine-Stoffe (z. B. Standard-Bodenreiniger, handelsübliche Schmiermittel ohne CMR-Eigenschaften) führt, ist ein massives Software-Rollout betriebswirtschaftlich nicht zu rechtfertigen. Nutzen Sie unsere{' '}
 <Link href="/gefahrstoffverzeichnis-excel-vorlage/" className="gqr-link">
 strukturierte Excel-Vorlage
 </Link>{' '}
 für die Erstaufnahme. Sie zwingt Sie in die richtige Struktur. <strong>Der faktische Nachteil:</strong> Sie tragen die volle, persönliche Verantwortung für die händische Nachverfolgung jedes einzelnen Sicherheitsdatenblatt-Updates. Excel warnt Sie nicht, wenn Fristen verstreichen.
 </p>

 <h3>2. Der Skalierer: Gefahrstoffkataster Software</h3>
 <p>
 Sobald Sie die Schwelle zu komplexeren Zusammenlagerungen (TRGS 510) überschreiten, krebserzeugende Stoffe einsetzen oder mehrere Standorte verwalten, mutieren manuelle Word-Templates zu einem massiven Kostenfresser. Rechnen Sie den Stundensatz Ihrer SiFa dagegen. Eine spezialisierte{' '}
 <Link href="/gefahrstoffkataster-software/" className="gqr-link">
 Gefahrstoffkataster Software
 </Link>{' '}
 automatisiert den Sicherheitsdatenblatt-Import via KI, generiert Betriebsanweisungen auf Knopfdruck und sichert Audits ab. <strong>Der Realitätscheck:</strong> Software ist kein magischer Problemlöser. Die initiale Überführung historisch gewachsener, unstrukturierter Ordner in das System erfordert einmalig konzentrierte Zeit und eiserne Disziplin. Der Return on Investment (massive Zeitersparnis und planbare Zeitersparnis und bessere Nachweise) setzt nicht an Tag eins ein, sondern erst nach dem initialen Setup und der ersten Sicherheitsdatenblatt-Aktualisierungswelle.
 </p>

 <h3>3. Die letzte Meile: Die Ad-hoc Information am Einsatzort</h3>
 <p>
 Das juristisch perfekteste Kataster auf dem Server der Geschäftsführung nützt dem Ersthelfer in der Produktionshalle absolut nichts. Für Werkstätten, Logistikzentren und Baustellen löst die{' '}
 <Link href="/gefahrstoff-app/" className="gqr-link">
 Gefahrstoff App
 </Link>{' '}
 das fundamentale Problem der Ad-hoc-Informationsbeschaffung. Tritt eine ätzende Flüssigkeit aus, scannen die Mitarbeiter den QR-Code direkt am betroffenen Gebinde und erhalten auf dem Smartphone direkt die lebensrettenden Erste-Hilfe-Maßnahmen (P-Sätze). Keine Suche nach Ordnern, kein Login-Zwang im Notfall.
 </p>

 <h3>4. Outtasking: Die externe Erstellung des Katasters</h3>
 <p>
 Fehlen intern die personellen Kapazitäten komplett oder liegt das Thema seit Jahren brach, können Sie initial das{' '}
 <Link href="/wissen/gefahrstoffkataster-erstellen-lassen/" className="gqr-link">
 Kataster von externen Dienstleistern erstellen lassen
 </Link>
 . <strong>Die harte Wahrheit hierbei:</strong> Dies verlagert die operative Arbeitslast kurzfristig, entbindet die Geschäftsführung aber langfristig nicht von der gesetzlichen Betreiberverantwortung. Der Berater geht wieder – das Risiko bleibt im Betrieb. Daher muss ein solches Outsourcing immer mit der Implementierung eines Systems einhergehen, das Sie befähigt, das Kataster danach selbst effizient am Leben zu halten.
 </p>
 </LandingProseSection>
 </LandingPageWrapper>
 );
}