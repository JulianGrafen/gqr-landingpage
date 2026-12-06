# SiFa-Einblick: Video-Start-Zähler

## Was gezählt wird

| Event | Auslöser |
| --- | --- |
| `sifa_video_play` | Erstes Abspielen des Videos pro Seitenaufruf (Tab) auf `/sifa-einblick/` |

Pausieren und erneut Play im **selben** Tab löst kein zweites Event aus (`hasTrackedPlay` im Player). Ein **neuer** Seitenaufruf (Reload, neuer Tab) kann erneut zählen.

Übermittelt werden nur: Event-Name, anonyme Session-ID (`sessionStorage`, kein Cookie), Gerätetyp (`mobile`/`desktop`), Seitenpfad, Zeitstempel und optional `meta.position_seconds` sowie `meta.is_internal` bei Team-Tests. Keine IP, keine Third-Party-Tracker.

Technischer Versand: `POST https://app.gefahrstoff-qr.de/api/public/funnel-events` (siehe `lib/analytics/funnel.ts`).

## Interne Tests (nicht in externen KPIs)

Interne Aufrufe werden serverseitig mit `is_internal = true` gespeichert:

1. **Einmalig:** `/sifa-einblick/?internal=1` öffnen (setzt `localStorage` Schlüssel `gqr_internal`).
2. **Lokal:** `localhost` / `127.0.0.1`
3. **Preview:** `*.github.io`, `*.vercel.app`
4. **Build:** `NEXT_PUBLIC_GQR_MARK_INTERNAL=true`

## Zahlen auslesen (App-Repo `JulianGrafen/gefahrstoff-qr`)

Nach Merge des Backend-PRs und Anwenden der Migration `164_landing_funnel_events.sql`:

```bash
cd gefahrstoff-qr
NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... pnpm run report:sifa-video-plays
```

Alternativ im Supabase SQL Editor:

```sql
SELECT * FROM landing_sifa_video_play_stats;
SELECT * FROM landing_sifa_video_play_24h;
```

Die öffentliche SiFa-Seite zeigt die Zahl **nicht** an.

## Datenschutz

Die Landingpage nutzt weiterhin kein Web-Analytics mit Cookies. Session-ID und optional `gqr_internal` in `localStorage`/`sessionStorage` dienen nur der anonymen Event-Zuordnung bzw. interner Tests. Prüfen, ob die Datenschutzerklärung einen kurzen Hinweis auf diese technisch notwendige Speicherung braucht (kein Tracking-Drittanbieter).