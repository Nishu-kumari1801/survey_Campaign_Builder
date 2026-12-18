import { newQuestion, uid } from '../defaults.js';
import { Toggle, Text, readFile } from './Fields.jsx';

function Question({ q, i, qs, set }) {
  const P = ['content', 'questions', i];
  const up = (k, v) => set([...P, k], v);
  const setOpt = (id, text) => up('options', q.options.map((o) => (o.id === id ? { ...o, text } : o)));
  const delOpt = (id) => { up('options', q.options.filter((o) => o.id !== id)); up('logic', q.logic.filter((r) => r.optionId !== id)); };
  const setRule = (id, patch) => up('logic', q.logic.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  return (
    <details className="card" open={i === 0}>
      <summary>Question {i + 1}</summary>
      <div className="stack">
        <Text label="Title" value={q.title} onChange={(e) => up('title', e.target.value)} />
        <Text label="Subtitle" value={q.subtitle} onChange={(e) => up('subtitle', e.target.value)} />
        <div className="field"><span>Options ({q.options.length})</span>
          {q.options.map((o, k) => (
            <div className="row" key={o.id}>
              <input value={o.text} placeholder={`Option ${k + 1}`} onChange={(e) => setOpt(o.id, e.target.value)} />
              <button className="icon" disabled={q.options.length <= 2} title={q.options.length <= 2 ? 'Minimum 2 options' : 'Delete option'} onClick={() => delOpt(o.id)}>✕</button>
            </div>
          ))}
          <button className="ghost" onClick={() => up('options', [...q.options, { id: uid(), text: `Option ${q.options.length + 1}` }])}>+ Add option</button>
        </div>
        <Toggle label="Additional comments" value={q.comments} onChange={(v) => up('comments', v)} />
        <div className="field"><span>Logic</span>
          {q.logic.map((r) => (
            <div className="rule" key={r.id}>
              <small>If answer is</small>
              <select value={r.optionId} onChange={(e) => setRule(r.id, { optionId: e.target.value })}>{q.options.map((o) => <option key={o.id} value={o.id}>{o.text || '(empty)'}</option>)}</select>
              <small>go to</small>
              <select value={r.goTo} onChange={(e) => setRule(r.id, { goTo: e.target.value })}>
                {qs.map((x, k) => k !== i && <option key={k} value={k}>Question {k + 1}</option>)}
                <option value="thanks">Thank you page</option>
              </select>
              <button className="icon" onClick={() => up('logic', q.logic.filter((x) => x.id !== r.id))}>✕</button>
            </div>
          ))}
          <button className="ghost" onClick={() => up('logic', [...q.logic, { id: uid(), optionId: q.options[0].id, goTo: 'thanks' }])}>+ Add condition</button>
        </div>
        <Text label="Submit button text" value={q.submit} onChange={(e) => up('submit', e.target.value)} />
      </div>
    </details>
  );
}

export default function ContentTab({ cfg, set }) {
  const C = cfg.content, ty = C.thankYou, qs = C.questions;
  const setCount = (v) => {
    const n = Math.max(1, Math.min(20, Number(v) || 1));
    const next = qs.slice(0, n);
    while (next.length < n) next.push(newQuestion(next.length + 1));
    set(['content'], { ...C, count: n, questions: next });
  };
  const T = (k, v) => set(['content', 'thankYou', k], v);
  const onMedia = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (!/\.(png|jpe?g|gif|json)$/i.test(f.name)) return alert('Supported: PNG, JPG, JPEG, GIF, Lottie (.json)');
    readFile(f, (res) => {
      if (/\.json$/i.test(f.name)) { try { T('media', { type: 'lottie', name: f.name, data: JSON.parse(res) }); } catch { alert('Invalid Lottie JSON file'); } }
      else T('media', { type: 'image', name: f.name, src: res });
    });
  };
  return (
    <div className="stack">
      <details className="card" open>
        <summary>Introduction page</summary>
        <label className="field"><span>Number of survey pages</span>
          <input type="number" min="1" max="20" value={C.count} onChange={(e) => setCount(e.target.value)} />
          <small>Each page is one question. Questions are added or removed as you change this.</small>
        </label>
      </details>
      {qs.map((q, i) => <Question key={q.id} q={q} i={i} qs={qs} set={set} />)}
      <details className="card">
        <summary>Thank you page</summary>
        <div className="stack">
          <Toggle label="Enable thank you page" value={ty.enabled} onChange={(v) => T('enabled', v)} />
          {ty.enabled && <>
            <div className="field"><span>Upload media (PNG, JPG, JPEG, GIF, Lottie)</span>
              <input type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={onMedia} />
              {ty.media && <div className="row"><small>{ty.media.name}</small><button className="link" onClick={() => T('media', null)}>Remove</button></div>}
            </div>
            <Text label="Title" value={ty.title} onChange={(e) => T('title', e.target.value)} />
            <Text label="Subtitle" value={ty.subtitle} onChange={(e) => T('subtitle', e.target.value)} />
            <Text label="CTA button text" value={ty.cta} onChange={(e) => T('cta', e.target.value)} />
            <label className="field"><span>Redirect</span>
              <select value={ty.redirect} onChange={(e) => T('redirect', e.target.value)}>
                <option value="close">Close survey</option><option value="restart">Restart survey</option><option value="url">URL</option>
              </select>
            </label>
            {ty.redirect === 'url' && <Text label="Redirect URL" value={ty.url} onChange={(e) => T('url', e.target.value)} />}
          </>}
        </div>
      </details>
    </div>
  );
}
