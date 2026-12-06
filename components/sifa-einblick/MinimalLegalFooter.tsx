import type { FooterLink } from '@/config/sifa-einblick';

interface MinimalLegalFooterProps {
  links: readonly FooterLink[];
}

/** Footer nur mit rechtlichen Pflichtlinks. */
export function MinimalLegalFooter({ links }: MinimalLegalFooterProps) {
  return (
    <footer className="border-t border-white/[0.07] px-4 py-6">
      <nav aria-label="Rechtliche Links">
        <ul className="flex list-none flex-wrap items-center justify-center gap-x-6 gap-y-2 p-0">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="gqr-footer-link text-sm">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
