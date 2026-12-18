import { STYLE_SECTIONS } from '../../data/stylingFields.js';
import { Field } from '../common/Fields.jsx';

// Styling tab: one collapsible card per section, one input per field.
export default function StylingTab({ config, updateConfig }) {
  return (
    <div className="stack">
      {STYLE_SECTIONS.map((section, i) => (
        <details key={section.id} className="card" open={i === 0}>
          <summary>{section.title}</summary>
          <div className="grid">
            {section.fields.map((field) => (
              <Field
                key={field.key}
                f={field}
                value={config.style[section.id][field.key]}
                onChange={(newValue) => updateConfig(['style', section.id, field.key], newValue)}
              />
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
