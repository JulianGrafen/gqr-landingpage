# Spezifikation (Entwurf): TRGS-510-Check – PDF-Export per E-Mail mit Double-Opt-In

**Stand:** 2026-11-30 · **Scope:** Produktkonzept und Architektur-Skizze, kein Implementierungsauftrag.  
**Kontext:** Landing [`/trgs-510-zusammenlagerungs-check/`](../../app/trgs-510-zusammenlagerungs-check/page.tsx) (Next.js Static Export, GitHub Pages), App `app.gefahrstoff-qr.de` (Vercel, Repo `JulianGrafen/gefahrstoff-qr`, Supabase, Resend laut AVV-Hinweisen im Landing-Repo).

---

## 1. Ziel und Nutzerfluss

Nutzer wählen zwei **Lagerklassen (LGK)**; die Matrix-Prüfung läuft heute **nur im Browser** (`checkStorageCompatibility`, JSON-Matrix). Im Ergebnispanel (`Trgs510ResultPanel`) soll optional ein **PDF des Prüfergebnisses** per E-Mail folgen – **erst nach bestätigtem Double-Opt-In (DOI)**.

| Schritt | Ort | Aktion |
|--------|-----|--------|
| 1 | Landing | LGK 1 + 2 wählen, Ergebnis anzeigen |
| 2 | Landing | E-Mail + Pflicht-Einwilligung „PDF-Zustellung“ (+ ggf. getrennte optionale Marketing-Checkbox) absenden |
| 3 | App-API | Datensatz `pending`, Bestätigungs-Mail (Resend) mit tokenisierter Link-URL |
| 4 | App (HTTPS) | Nutzer klickt Link → DOI bestätigt → PDF erzeugen → Zustellung per Anhang oder zeitlich begrenzter Download-URL |
| 5 | Landing (optional) | Hinweis „Prüfen Sie Ihr Postfach“ ohne sofortigen PDF-Download im Browser |

**Abgrenzung zu bestehenden Funnels:** SDB-Preview nutzt `POST /api/public/mobile-lead` und teils **Sofort-PDF im Browser** (`BaDraftLeadMagnet` + `submitVorlageLead` ohne DOI). Vorlagen-Leads gehen optional an Google Apps Script. Für TRGS 510 ist **DOI vor Zustellung** das Kernmerkmal.

---

## 2. Datenfluss und Speicherung

```mermaid
sequenceDiagram
  participant B as Browser (Landing)
  participant A as App-API (Vercel)
  participant S as Supabase
  participant M as Resend

  B->>A: POST Export-Anfrage (E-Mail, Einwilligungsflags, Check-Payload)
  A->>S: Insert pending + Token-Hash, Consent-Zeitstempel
  A->>M: DOI-Bestätigungsmail
  M-->>B: Link zur App /confirm/…
  B->>A: GET/POST Confirm (Token)
  A->>S: Status confirmed, confirmed_at
  A->>A: PDF rendern (Server)
  A->>M: Mail mit PDF-Anhang oder Signed URL
```

**Check-Payload (keine Stoffnamen):** `first_lgk_id`, `second_lgk_id`, `matrix_code`, `status`, `severity`, Kurztext-IDs oder Text-Snapshots aus `Trgs510CheckResult`, `source_reference`, `page_path`, `session_id` (analog `funnel-events`), `submitted_at`, `user_agent` (gekürzt).

**Personenbezogen:** E-Mail, IP/Zeitpunkt nur soweit für DOI-Nachweis vertretbar (Entscheidung offen), Token-Hash, Einwilligungstext-Version, optional Marketing-Flag getrennt vom Export.

**Nicht vorgesehen:** Upload von SDBs, CAS-Nummern oder Produktbezeichnungen über diesen Flow.

**PDF:** Serverseitig in der App (Vorschlag: analog BA-PDF-Pipeline, aber nur Matrix-Ergebnis + TRGS-510-Regeltext + sichtbarer Disclaimer „keine Betriebsanweisung / keine fachliche Freigabe“). Kein TRGS-555-Wording im PDF-Titel.

**Löschfristen (Vorschlag zur Freigabe):** Unbestätigte Anfragen z. B. 7–14 Tage; bestätigte E-Mail + Consent-Metadaten z. B. 24–36 Monate oder bis Widerruf; PDF-Artefakte in Object Storage nur kurz (z. B. 24–72 h), wenn nicht nur als Mail-Anhang.

**CORS:** Landing ruft nur `app.gefahrstoff-qr.de` auf (`credentials: 'omit'`, JSON), wie bei `submit-mobile-lead`.

Neuer öffentlicher Endpunkt (Arbeitsname): `POST /api/public/trgs510-pdf-export`, `GET /api/public/trgs510-pdf-export/confirm`.

---

## 3. DSGVO- und UWG-Prüfpunkte (offen, ohne Rechtsaussage)

- [ ] **Rechtsgrundlage** für E-Mail-Verarbeitung und DOI-Protokollierung: vorrangig Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) – juristisch gegenüber berechtigtem Interesse an Lead-Generierung abwägen.
- [ ] **Einwilligungstext** Export-Zustellung: zweckgebunden, verständlich, Link zur Datenschutzerklärung (`gefahrstoff-qr.de/datenschutz/`); Versionierung (`consent_text_version`).
- [ ] **DOI-Protokollierung:** Zeitpunkt Anfrage, Zeitpunkt Bestätigung, Textversion, technischer Kanal (Mail-Link), Token-Einmaligkeit.
- [ ] **Trennung § 7 UWG:** PDF-Export-Einwilligung **nicht** mit Werbe-Newsletter vermischen; optional separate unchecked Checkbox für „Praxistipps“ (wie bei Vorlagen-Formular derzeit pauschal im Fließtext – hier gezielt trennen?).
- [ ] **Widerruf:** Abmeldelink in jeder Folgemail; Auswirkung auf gespeicherte Consent-Daten klären.
- [ ] **Datenschutzerklärung:** Abschnitt Landing-Tools / öffentliche APIs und ggf. neue Tabelle in Supabase ergänzen (nicht in diesem Spec-PR).
- [ ] **Auftragsverarbeitung:** Resend (EU-Region laut interner AVV-Checkliste), Supabase EU, Vercel – AVV-Subprozessorliste und TOMs aktualisieren.
- [ ] **Datenminimierung:** Keine persistente Speicherung der LGK-Kombination über den Zweck hinaus, sofern nicht für Support/Statistik bewusst gewünscht.

---

## 4. Aufwand (Schätzung in Stunden)

| Baustein | h |
|----------|--:|
| Landing: Formular im Ergebnispanel, Validierung, API-Client, UX-Zustände | 6 |
| App-API: Anfrage, Token, Confirm, Fehlerfälle, Rate-Limit | 14 |
| DB-Migration: Tabelle + Indizes + RLS (nur Service-Role) | 5 |
| Mail-Templates: DOI + Zustellung (Resend, DE) | 5 |
| PDF: Layout, Disclaimer, Server-Render | 10 |
| Tests: API-Unit, Smoke E2E DOI-Pfad | 8 |
| **Summe** | **48** |

---

## 5. Offene Entscheidungen (Julian)

1. **PDF-Ort:** Nur per E-Mail nach DOI, oder zusätzlich Direktdownload im Browser vor DOI (wie BA-Entwurf) – dann schwächt das DOI-Argument.
2. **Marketing:** Separate Opt-in-Checkbox für „gelegentliche Tipps“ ja/nein; wenn nein, nur transaktionale Mails für Export.
3. **Endpoint:** Neuer Pfad `trgs510-pdf-export` vs. Erweiterung `mobile-lead` mit `type: 'trgs510'` (Trennung spricht für neuen Pfad).
4. **Aufbewahrung:** Fristen für `pending` / `confirmed` / Widerruf und ob LGK-Kombinationen aggregiert für Produktstatistik genutzt werden.
5. **Rate-Limiting:** Pro E-Mail, pro IP, Captcha/Turnstile auf Landing oder nur API-seitig.
6. **Bestätigungs-URL-Host:** Link auf `app.gefahrstoff-qr.de` (empfohlen) vs. Landing-Static-Seite mit Token-Weiterleitung.

---

*Referenz im Landing-Repo:* `config/app-endpoints.ts`, `lib/trgs510/trgs510Service.ts`, `components/trgs510/Trgs510ResultPanel.tsx`, `lib/sdb-preview/submit-mobile-lead.ts` (API-Muster ohne DOI).