import { SITE_URL } from '@/config/site-seo';
import {
  KFZ_WERKSTATT_BLOG_PATH,
  KFZ_WERKSTATT_BLOG_PRAXIS_BOX,
  KFZ_WERKSTATT_BLOG_SEO,
} from '@/config/seo/gemini-cro-2026-12-28';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const NAV_SCRIPT = `(function(){var o=document.getElementById('navOpenBtn'),c=document.getElementById('navCloseBtn'),m=document.getElementById('mobileMenu');function op(){document.body.classList.add('nav-open');m.setAttribute('aria-hidden','false');o.setAttribute('aria-expanded','true');c.focus();}function cl(){document.body.classList.remove('nav-open');m.setAttribute('aria-hidden','true');o.setAttribute('aria-expanded','false');o.focus();}o.addEventListener('click',op);c.addEventListener('click',cl);document.addEventListener('keydown',function(e){if(e.key==='Escape')cl();});m.querySelectorAll('.nav-link,.btn').forEach(function(el){el.addEventListener('click',cl);});})();`;

export function renderKfzWerkstattBlogHtml(): string {
  const canonical = `${SITE_URL}${KFZ_WERKSTATT_BLOG_PATH}`;
  const title = escapeHtml(KFZ_WERKSTATT_BLOG_SEO.title);
  const description = escapeHtml(KFZ_WERKSTATT_BLOG_SEO.description);
  const h1 = escapeHtml(KFZ_WERKSTATT_BLOG_SEO.h1);
  const solutionHref = escapeHtml(KFZ_WERKSTATT_BLOG_PRAXIS_BOX.solutionHref);
  const solutionLabel = escapeHtml(KFZ_WERKSTATT_BLOG_PRAXIS_BOX.solutionLabel);
  const liveDemoHref = escapeHtml(KFZ_WERKSTATT_BLOG_PRAXIS_BOX.liveDemoHref);
  const liveDemoLabel = escapeHtml(KFZ_WERKSTATT_BLOG_PRAXIS_BOX.liveDemoLabel);

  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="gqr-blog.css">
</head>
<body>
  <header class="site-header">
    <a class="logo" href="/" aria-label="Gefahrstoff-QR Startseite">Gefahrstoff-QR</a>
    <nav class="nav-desktop" aria-label="Hauptnavigation">
      <a class="nav-link" href="/#produkt">Produkt</a>
      <a class="nav-link" href="/#funktionen">Funktionen</a>
      <a class="nav-link" href="/#preise">Preise</a>
      <a class="nav-link" href="/#faq">FAQ</a>
      <a class="nav-link" href="/wissen/">Wissen</a>
      <a class="nav-link" href="https://app.gefahrstoff-qr.de/login">Login</a>
      <a class="btn btn-primary nav-cta" href="https://app.gefahrstoff-qr.de/register">Testzugang starten</a>
    </nav>
    <button id="navOpenBtn" class="nav-toggle" aria-expanded="false" aria-controls="mobileMenu" aria-label="Menü öffnen">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" fill="currentColor"/></svg>
    </button>
    <div class="nav-mobile" id="mobileMenu" role="dialog" aria-modal="true" aria-hidden="true">
      <div class="nav-mobile-inner">
        <button id="navCloseBtn" class="nav-close">&#x2715; Schließen</button>
        <nav class="mobile-links">
          <a class="nav-link" href="/#produkt">Produkt</a>
          <a class="nav-link" href="/#funktionen">Funktionen</a>
          <a class="nav-link" href="/#preise">Preise</a>
          <a class="nav-link" href="/#faq">FAQ</a>
          <a class="nav-link" href="/wissen/">Wissen</a>
          <a class="nav-link" href="https://app.gefahrstoff-qr.de/login">Login</a>
          <a class="btn btn-primary" href="https://app.gefahrstoff-qr.de/register">Testzugang starten</a>
        </nav>
      </div>
    </div>
  </header>

  <main>
    <div class="container">
      <div class="post-wrapper">
        <article class="post-article">
          <a class="post-back" href="/blog/">&#x2190; Zurück zum Blog</a>
          <span class="post-category-tag">Branchen</span>

          <h1 class="post-headline">${h1}</h1>

          <div class="post-meta">
            <span>Branchenthema</span>
            <span>&#183;</span>
            <span>Gefahrstoff-QR</span>
          </div>

          <div class="post-content">
            <p>In Kfz-Werkstätten liegen Bremsenreiniger, Altöl, Lacke und Klebstoffe oft über mehrere Lagerorte verteilt. &#167;&nbsp;6 GefStoffV verlangt ein nachvollziehbares Gefahrstoffverzeichnis. Wer Betrieb und SiFa auf den gleichen Stand bringen will, nutzt diesen Praxisguide und ergänzt bei Bedarf die passende Software-Lösung.</p>
            <p>Typische Lücken entstehen, wenn Zusatzprodukte nur im Regal stehen, SDB-Updates nicht ins Verzeichnis fließen oder Betriebsanweisungen getrennt von der Stoffliste liegen. Beides erschwert die Vorprüfung zur fachlichen Freigabe durch die SiFa bzw. den Arbeitgeber (&#167;&nbsp;14 GefStoffV).</p>
            <div class="post-cta-box post-cta-box--contrast" aria-label="Praxis und Demo">
              <p><a href="${solutionHref}">${solutionLabel}</a></p>
              <a class="btn btn-primary" href="${liveDemoHref}">${liveDemoLabel}</a>
            </div>
            <h2>Typische Fehler im Verzeichnis</h2>
            <ul>
              <li>Zusatzlieferungen und Ersatzprodukte fehlen in der Stoffliste</li>
              <li>Stand der Sicherheitsdatenblätter stimmt nicht mit dem Regal überein</li>
              <li>Betriebsanweisungen sind nicht dem jeweiligen Stoff zugeordnet</li>
              <li>Lagerorte und Mengen sind in Begehungen schwer nachzuweisen</li>
            </ul>
            <h2>Praxis statt Listenchaos</h2>
            <p>Gefahrstoff-QR liest SDB-PDFs KI-gestützt aus und liefert einen Entwurf für Verzeichnis und TRGS-555-Betriebsanweisung zur fachlichen Prüfung. Im Werkstattalltag können Sie diesen Entwurf mit freigegebenen Angaben abgleichen und bei neuen Lieferungen schrittweise ergänzen.</p>
            <p>Externe SiFas mit mehreren Mandanten prüfen Tarife und Kapazitäten unter <a href="/pricing?tab=sifa">Multi-Mandant-Zugang für externe SiFas</a>. Intern bleibt die Freigabe bei Ihrer Fachkraft.</p>
            <h2>Fazit</h2>
            <p>Ein tragfähiges Gefahrstoffverzeichnis in der Kfz-Werkstatt bildet alle Stoffe, aktuelle SDB-Versionen und Betriebsanweisungsbezüge ab. Wer von verstreuten Excel- und PDF-Fächern weg will, strukturiert Verzeichnis und Betriebsanweisungs-Entwürfe zentral. Vertiefung zur Umsetzung finden Sie in der <a href="${solutionHref}">Branchenlösung für Kfz-Werkstätten</a> sowie im <a href="/wissen/gefahrstoffverzeichnis-muster-kfz-werkstatt/">Muster-Leitfaden Kfz</a>.</p>
          </div>
        </article>

        <aside class="post-sidebar">
          <div class="sidebar-card sidebar-cta">
            <h3>Registrieren</h3>
            <p>Erste Stoffe anlegen und Entwürfe im eigenen Tempo prüfen.</p>
            <a class="btn btn-primary" href="https://app.gefahrstoff-qr.de/register">Zur App</a>
          </div>
          <div class="sidebar-card">
            <h3>Weiterlesen</h3>
            <p><a href="/blog/kfz-gefahrstoff-excel/">KFZ: Warum Excel nicht reicht</a></p>
            <p><a href="/wissen/gefahrstoffverzeichnis-muster-kfz-werkstatt/">Gefahrstoffverzeichnis Muster Kfz</a></p>
          </div>
        </aside>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <p class="logo">Gefahrstoff-QR</p>
        <p class="footer-tagline">Gefahrstoffverzeichnis nach Vorgaben von &#167;&nbsp;6 GefStoffV &amp; TRGS.</p>
      </div>
      <nav class="footer-links" aria-label="Footer-Navigation">
        <a href="/blog/">Blog</a><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="/agb">AGB</a>
      </nav>
      <p class="footer-copy">&#xa9; 2026 Gefahrstoff-QR &middot; Das Angebot richtet sich ausschlie&#223;lich an Unternehmen, Gewerbetreibende, Freiberufler und juristische Personen des &#246;ffentlichen Rechts im Sinne des &#167; 14 BGB.</p>
    </div>
  </footer>
  <script>
    ${NAV_SCRIPT}
  </script>
</body>
</html>
`;
}