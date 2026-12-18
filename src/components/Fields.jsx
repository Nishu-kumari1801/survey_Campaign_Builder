export const Toggle = ({ value, onChange, label }) => (
  <label className="toggle">
    {label && <span>{label}</span>}
    <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
    <i />
  </label>
);

export const Text = ({ label, ...p }) => (
  <label className="field"><span>{label}</span><input {...p} /></label>
);

export function readFile(file, done) {
  const r = new FileReader();
  r.onload = () => done(r.result);
  /\.json$/i.test(file.name) ? r.readAsText(file) : r.readAsDataURL(file);
}

export function Field({ f, value, onChange }) {
  const t = f.type;
  if (t === 'toggle') return <div className="field wide"><Toggle label={f.label} value={value} onChange={onChange} /></div>;
  let input;
  if (t === 'color')
    input = (
      <div className="color">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
        <code>{value}</code>
      </div>
    );
  else if (t === 'number')
    input = <input type="number" min={f.min} max={f.max} step={f.step || 1} value={value} onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))} />;
  else if (t === 'select')
    input = (
      <select value={value} onChange={(e) => onChange(typeof f.options[0] === 'number' ? Number(e.target.value) : e.target.value)}>
        {f.options.map((o) => <option key={o}>{o}</option>)}
      </select>
    );
  else if (t === 'fstyle')
    input = (
      <div className="seg">
        {[['bold', 'B'], ['italic', 'I'], ['underline', 'U']].map(([k, l]) => (
          <button key={k} className={value.includes(k) ? 'on' : ''} style={{ fontWeight: k === 'bold' ? 800 : 500, fontStyle: k === 'italic' ? 'italic' : 'normal', textDecoration: k === 'underline' ? 'underline' : 'none' }}
            onClick={() => onChange(value.includes(k) ? value.filter((v) => v !== k) : [...value, k])}>{l}</button>
        ))}
      </div>
    );
  else if (t === 'align')
    input = (
      <div className="seg">
        {['left', 'center', 'right'].map((a) => <button key={a} className={value === a ? 'on' : ''} onClick={() => onChange(a)}>{a[0].toUpperCase() + a.slice(1)}</button>)}
      </div>
    );
  else if (t === 'file')
    input = (
      <div className="upload">
        <input type="file" accept=".png,.jpg,.jpeg,.gif,.svg" onChange={(e) => e.target.files[0] && readFile(e.target.files[0], onChange)} />
        {value && <button className="link" onClick={() => onChange(null)}>Remove</button>}
      </div>
    );
  return <div className={'field' + (t === 'fstyle' || t === 'align' || t === 'file' ? ' wide' : '')}><span>{f.label}</span>{input}</div>;
}
