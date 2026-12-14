import { PrintTemplateButton } from '@/components/deepinfo/PrintTemplateButton';
import type { PrintableTemplate, PrintableTemplateField } from '@/lib/wissen/types';
import { SUBSTITUTION_TEMPLATE } from '@/config/wissen/substitution-template';

function FieldControl({ field }: { field: PrintableTemplateField }) {
  switch (field.kind) {
    case 'textarea':
      return <textarea id={field.id} name={field.id} rows={field.rows ?? 2} className="gqr-print-form__input" />;
    case 'checkboxes':
    case 'radio':
      return (
        <div className="gqr-print-form__options">
          {field.options.map((option, index) => (
            <label key={option} className="gqr-print-form__option">
              <input
                type={field.kind === 'radio' ? 'radio' : 'checkbox'}
                name={field.id}
                value={option}
                id={`${field.id}-${index}`}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      );
    default:
      return <input type={field.kind} id={field.id} name={field.id} className="gqr-print-form__input" />;
  }
}

function FieldRow({ field }: { field: PrintableTemplateField }) {
  const isGroup = field.kind === 'checkboxes' || field.kind === 'radio';
  const Wrapper = isGroup ? 'fieldset' : 'div';
  const Label = isGroup ? 'legend' : 'label';

  return (
    <Wrapper className="gqr-print-form__field">
      <Label className="gqr-print-form__label" {...(isGroup ? {} : { htmlFor: field.id })}>
        {field.label}
      </Label>
      {field.hint ? <p className="gqr-print-form__hint">{field.hint}</p> : null}
      <FieldControl field={field} />
    </Wrapper>
  );
}

/** Druckbare Browser-Vorlage (Formularfelder aus zentraler Config, Druck nur des Formulars). */
export function PrintableTemplateForm({ template }: { template: PrintableTemplate }) {
  return (
    <form id={template.id} className="gqr-print-form not-prose" aria-label={template.title}>
      <div className="gqr-print-form__header">
        <p className="gqr-print-form__title">{template.title}</p>
        <p className="gqr-print-form__intro">{template.intro}</p>
      </div>

      {template.sections.map((section) => (
        <section key={section.id} className="gqr-print-form__section" aria-labelledby={`${section.id}-title`}>
          <h3 id={`${section.id}-title`} className="gqr-print-form__section-title">
            {section.title}
          </h3>
          {section.fields.map((field) => (
            <FieldRow key={field.id} field={field} />
          ))}
        </section>
      ))}

      <p className="gqr-print-form__footnote">{template.footnote}</p>

      <div className="gqr-print-form__actions">
        <PrintTemplateButton targetId={template.id} />
        <button type="reset" className="gqr-print-form__reset">
          Felder leeren
        </button>
      </div>
    </form>
  );
}

/** MDX-Einbindung: <SubstitutionPruefungVorlage /> */
export function SubstitutionPruefungVorlage() {
  return <PrintableTemplateForm template={SUBSTITUTION_TEMPLATE} />;
}
