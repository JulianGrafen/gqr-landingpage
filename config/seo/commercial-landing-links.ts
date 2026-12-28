/**
 * Interne Links auf die kaufnahen Landingpages (Keyword-Eigentümer je Suchintention).
 * Einzige Quelle für Pfad und Ankertext. Konsumenten: Footer, Startseite (#fuer-sifas), Betriebsanweisungs-Seiten.
 */
export const COMMERCIAL_LANDING_LINKS = {
  katasterSoftware: { label: 'Gefahrstoffkataster Software', href: '/gefahrstoffkataster-software/' },
  gefahrstoffApp: { label: 'Gefahrstoff App', href: '/gefahrstoff-app/' },
  sifaSoftware: {
    label: 'Software für selbstständige SiFas',
    href: '/gefahrstoff-software-sicherheitsfachkraft-selbststaendig/',
  },
} as const;
