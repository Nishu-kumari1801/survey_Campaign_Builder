import { STYLE_SECTIONS } from '../schema.js';
import { Field } from './Fields.jsx';

export default function StylingTab({ cfg, set }) {
  return (
    <div className="stack">
      {STYLE_SECTIONS.map((s, i) => (
        <details key={s.id} className="card" open={i === 0}>
          <summary>{s.title}</summary>
          <div className="grid">
            {s.fields.map((f) => (
              <Field key={f.key} f={f} value={cfg.style[s.id][f.key]} onChange={(v) => set(['style', s.id, f.key], v)} />
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
