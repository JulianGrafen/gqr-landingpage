/**
 * Übernimmt die Preissektion und das Billing-Script von index.html auf Silo-Landings.
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, 'index.html');

const TARGETS = [
  {
    file: 'gefahrstoff-software-sicherheitsfachkraft-selbststaendig/index.html',
    headline: 'Skalieren Sie Ihre Compliance ohne Überraschungen',
    intro:
      'Vom Funktionstest bis zur Mandantenverwaltung für externe SiFas. Standard-Ansicht: Jahreszahlung zum reduzierten Monatspreis. Monatlich kündbar.',
  },
  {
    file: 'gefahrstoffmanagement-reinigungsfirma/index.html',
    headline: 'Skalieren Sie Ihre Compliance ohne Überraschungen',
    intro:
      'Transparente Festpreise für Reinigungsbetriebe: Testzugang ohne Kreditkarte, bezahlte Pakete ab 49&nbsp;&euro;/Monat bei Jahreszahlung (KMU Basis). Monatlich kündbar.',
  },
];

const homeHtml = fs.readFileSync(SOURCE, 'utf8');

const pricingSectionMatch = homeHtml.match(
  /\s*<!-- PRICING -->[\s\S]*?<!--\/AEO:PRICING_SECTION-->/,
);
if (!pricingSectionMatch) {
  console.error('Preissektion in index.html nicht gefunden.');
  process.exit(1);
}

let pricingSection = pricingSectionMatch[0];

const pricingScriptMatch = homeHtml.match(
  /<script src="\/scripts\/pricing-section\.js(?:\?v=\d+)?" defer><\/script>/,
);
if (!pricingScriptMatch) {
  console.error('scripts/pricing-section.js in index.html nicht gefunden.');
  process.exit(1);
}
const pricingScript = pricingScriptMatch[0];

const JSON_LD_PATTERN = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g;

/** Angebote aus genau dem SoftwareApplication-Block lesen, nie über dessen Ende hinaus. */
function readSoftwareOffers(pageHtml) {
  for (const [, , body] of pageHtml.matchAll(JSON_LD_PATTERN)) {
    const data = JSON.parse(body);
    if (data['@type'] === 'SoftwareApplication' && data.offers) return data.offers;
  }
  throw new Error('Angebote (SoftwareApplication) in index.html nicht gefunden.');
}

const softwareOffers = readSoftwareOffers(homeHtml);

function applyHeadlineOverrides(section, { headline, intro }) {
  let out = section;
  if (headline) {
    out = out.replace(
      /<h2 id="pricingHeadline"[^>]*>[\s\S]*?<\/h2>/,
      `<h2 id="pricingHeadline" class="text-2xl font-black text-[#f0f6ff] sm:text-3xl lg:text-4xl">${headline}</h2>`,
    );
  }
  if (intro) {
    out = out.replace(
      /<p class="mt-4 text-base(?: leading-relaxed)? text-\[#8fa4c0\]">[\s\S]*?<\/p>/,
      `<p class="mt-4 text-base leading-relaxed text-[#8fa4c0]">${intro}\n <br>\n <br><b>Der QR-Scan-Zugriff ist ab KMU Basis inklusive.</b></p>`,
    );
  }
  return out;
}

function replacePricingSection(pageHtml, section) {
  const patterns = [
    /\s*<!-- PRICING -->[\s\S]*?<!--\/AEO:PRICING_SECTION-->\s*/,
    /\s*<!--AEO:PRICING_SECTION-->[\s\S]*?<!--\/AEO:PRICING_SECTION-->\s*/,
    /\s*<!-- PRICING -->[\s\S]*?<\/section>\s*(?=\n\s*<!-- FAQ -->)/,
  ];
  for (const pattern of patterns) {
    if (pattern.test(pageHtml)) {
      return pageHtml.replace(pattern, `\n${section.trim()}\n\n`);
    }
  }
  throw new Error('Preissektion im Ziel nicht gefunden.');
}

function replacePricingScript(pageHtml, script) {
  const inlinePattern =
    /<script>\s*\(function \(\) \{\s*var[\s\S]*?billingRoot = document\.querySelector\('\[data-pricing-billing\]'\);[\s\S]*?\}\)\(\);\s*<\/script>/;
  const sectionPattern = /<script src="\/scripts\/pricing-section\.js(?:\?v=\d+)?" defer><\/script>/;
  const billingPattern = /<script src="\/scripts\/pricing-billing\.js(?:\?v=\d+)?" defer><\/script>/;
  if (inlinePattern.test(pageHtml)) {
    return pageHtml.replace(inlinePattern, script);
  }
  if (sectionPattern.test(pageHtml)) {
    return pageHtml.replace(sectionPattern, script);
  }
  if (billingPattern.test(pageHtml)) {
    return pageHtml.replace(billingPattern, script);
  }
  throw new Error('Pricing-Script im Ziel nicht gefunden.');
}

function replaceOffers(pageHtml) {
  return pageHtml.replace(JSON_LD_PATTERN, (block, open, body, close) => {
    const data = JSON.parse(body);
    if (data['@type'] !== 'SoftwareApplication') return block;
    const json = JSON.stringify({ ...data, offers: softwareOffers }, null, 1).replace(/</g, '\\u003c');
    return `${open}\n${json}\n ${close}`;
  });
}

function stripLegacyPricingFeatureScript(pageHtml) {
  return pageHtml.replace(/\s*<script src="\/scripts\/pricing-tier-features\.js" defer><\/script>/g, '');
}

/** Muss zu KMU Pro `yearlyTotalPriceEur` in config/pricing-plans.ts passen (Schlüsselfertig-Inklusivsoftware). */
const KMU_PRO_YEARLY_NET_EUR = 1188;

function patchTurnkeyStalePricingCopy(pageHtml) {
  return pageHtml
    .replace(
      /12 Monate Gefahrstoff-QR Professional inklusive: Voller Cloud-Zugang \(Wert: 2\.388 €\)/g,
      `12 Monate KMU Pro inklusive: Voller Cloud-Zugang (Listenpreis Jahresabo: ${KMU_PRO_YEARLY_NET_EUR.toLocaleString('de-DE')} € netto)`,
    )
    .replace(
      /12 Monate KMU Pro \(Wert 2\.388 €\)/g,
      `12 Monate KMU Pro (Listenpreis Jahresabo: ${KMU_PRO_YEARLY_NET_EUR.toLocaleString('de-DE')} € netto)`,
    );
}

for (const target of TARGETS) {
  const filePath = path.join(ROOT, target.file);
  if (!fs.existsSync(filePath)) {
    // Generierte Seiten (z. B. SiFa) entstehen erst in einem späteren Build-Schritt aus index.html.
    console.warn(`Übersprungen (noch nicht generiert): ${target.file}`);
    continue;
  }
  let html = fs.readFileSync(filePath, 'utf8');
  const section = applyHeadlineOverrides(pricingSection, target);
  html = replacePricingSection(html, section);
  html = replacePricingScript(html, pricingScript);
  html = stripLegacyPricingFeatureScript(html);
  html = replaceOffers(html);
  html = patchTurnkeyStalePricingCopy(html);
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`✓ ${target.file}`);
}
