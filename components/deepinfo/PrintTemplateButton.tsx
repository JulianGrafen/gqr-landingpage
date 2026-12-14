'use client';

/** Markiert das Formular als Druckziel; globals.css blendet beim Drucken alles andere aus. */
const PRINT_SCOPE_CLASS = 'gqr-print-scoped';
const PRINT_TARGET_CLASS = 'gqr-print-target';

type PrintTemplateButtonProps = {
  targetId: string;
  label?: string;
};

export function PrintTemplateButton({ targetId, label = 'Als PDF drucken' }: PrintTemplateButtonProps) {
  function printTarget() {
    const target = document.getElementById(targetId);
    if (!target) return;

    const root = document.documentElement;
    const cleanup = () => {
      root.classList.remove(PRINT_SCOPE_CLASS);
      target.classList.remove(PRINT_TARGET_CLASS);
      window.removeEventListener('afterprint', cleanup);
    };

    root.classList.add(PRINT_SCOPE_CLASS);
    target.classList.add(PRINT_TARGET_CLASS);
    window.addEventListener('afterprint', cleanup);
    window.print();
  }

  return (
    <button type="button" onClick={printTarget} className="gqr-cta-secondary gqr-cta-secondary--md">
      {label}
    </button>
  );
}
