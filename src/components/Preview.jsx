import { useState } from 'react';
import Lottie from 'lottie-react';

const mg = (s) => `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px`;
const rad = (s) => `${s.tl}px ${s.tr}px ${s.br}px ${s.bl}px`;
const fs = (s) => ({
  fontFamily: `${s.font}, sans-serif`, fontSize: s.size, fontWeight: s.style.includes('bold') ? 700 : s.weight ?? 600,
  fontStyle: s.style.includes('italic') ? 'italic' : 'normal', textDecoration: s.style.includes('underline') ? 'underline' : 'none',
});
const tx = (s) => ({ ...fs(s), color: s.color, textAlign: s.align, margin: mg(s) });

function Cross({ s, onClick }) {
  if (!s.enabled) return null;
  const filled = s.variant === 'circle' || s.variant === 'square';
  return (
    <button aria-label="Close" onClick={onClick} style={{
      position: 'absolute', top: 0, right: 0, margin: mg(s), width: s.size, height: s.size, display: 'grid', placeItems: 'center', padding: 0, cursor: 'pointer', zIndex: 2,
      background: filled ? s.fill : 'none', border: filled ? `1px solid ${s.stroke}` : 0, borderRadius: s.variant === 'circle' ? '50%' : s.variant === 'square' ? 6 : 0,
    }}>
      {s.icon ? <img src={s.icon} alt="" style={{ width: '60%', height: '60%', objectFit: 'contain' }} /> : (
        <svg width={s.size * 0.5} height={s.size * 0.5} viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9" stroke={s.color} strokeWidth={s.variant === 'thin' ? 0.6 : 1.5} strokeLinecap="round" /></svg>
      )}
    </button>
  );
}

function Btn({ s, onClick, children }) {
  return (
    <div style={{ display: 'flex', justifyContent: { left: 'flex-start', center: 'center', right: 'flex-end' }[s.align], margin: mg(s) }}>
      <button onClick={onClick} style={{ ...fs(s), fontWeight: s.style.includes('bold') ? 800 : 600, width: s.full ? '100%' : s.width, height: s.height, background: s.bg, color: s.color, border: `${s.borderWidth}px solid ${s.borderColor}`, borderRadius: rad(s), cursor: 'pointer' }}>{children}</button>
    </div>
  );
}

function Opt({ text, sel, S, onClick }) {
  const c = sel ? S.selected : S.unselected, o = S.options, L = o.layout;
  const dot = L !== 'filled' && (
    <span style={{ width: 18, height: 18, flex: 'none', order: L === 'alternative' ? 2 : 0, borderRadius: L === 'checkbox' ? 4 : '50%', border: `2px solid ${c.borderColor}`, background: sel ? c.borderColor : 'transparent', boxShadow: sel && L !== 'checkbox' ? `inset 0 0 0 3px ${c.bg}` : 'none', display: 'grid', placeItems: 'center', color: c.bg, fontSize: 11, lineHeight: 1 }}>{sel && L === 'checkbox' ? '✓' : ''}</span>
  );
  return (
    <div onClick={onClick} role="button" style={{ display: 'flex', alignItems: 'center', gap: o.bulletSpacing, minHeight: o.height, marginBottom: o.optionSpacing, padding: '0 14px', cursor: 'pointer', background: c.bg, border: `${c.borderWidth}px solid ${c.borderColor}`, borderRadius: o.radius, boxSizing: 'border-box' }}>
      {dot}<span style={{ ...fs(c), color: c.color, textAlign: c.align, flex: 1 }}>{text || '\u00a0'}</span>
    </div>
  );
}

export default function Preview({ cfg }) {
  const { questions: qs, thankYou: ty } = cfg.content, S = cfg.style, A = S.appearance;
  const [page, setPage] = useState(0);
  const [sel, setSel] = useState({}), [cm, setCm] = useState({});
  const [shown, setShown] = useState(true);
  const onTy = page === 'thanks' && ty.enabled;
  const idx = page === 'thanks' ? 0 : Math.min(page, qs.length - 1), q = qs[idx];
  const restart = () => { setSel({}); setCm({}); setPage(0); };
  const replay = () => { setShown(false); setTimeout(() => setShown(true), A.delay * 1000 + 60); };
  const toggle = (o) => setSel((s) => {
    const cur = s[q.id] || [];
    return { ...s, [q.id]: S.options.layout === 'checkbox' ? (cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o]) : [o] };
  });
  const submit = () => {
    const first = (sel[q.id] || [])[0];
    const rule = q.logic.find((r) => r.optionId === first);
    const next = rule ? rule.goTo : idx + 1 < qs.length ? idx + 1 : 'thanks';
    if (next === 'thanks') ty.enabled ? setPage('thanks') : restart(); else setPage(Number(next));
  };
  const tyAct = () => {
    if (ty.redirect === 'url') window.open(ty.url, '_blank', 'noopener');
    restart();
  };
  const m = ty.media, I = S.tyImage;
  return (
    <div className="preview">
      <div className="chips">
        {qs.map((x, i) => <button key={x.id} className={!onTy && idx === i ? 'on' : ''} onClick={() => setPage(i)}>Q{i + 1}</button>)}
        {ty.enabled && <button className={onTy ? 'on' : ''} onClick={() => setPage('thanks')}>Thank you</button>}
        <button className="link" onClick={replay}>Replay delay ({A.delay}s)</button>
      </div>
      <div className="phone">
        <div className="notch" />
        <div className="screen">
          <div className="fake"><b /><i /><i /><i style={{ width: '60%' }} /><u /></div>
          <div style={{ position: 'absolute', inset: 0, background: A.backdropColor, opacity: shown ? A.backdropOpacity : 0, transition: 'opacity .3s' }} />
          <div className="sheet" style={{ background: A.bg, borderRadius: rad(A), transform: shown ? 'none' : 'translateY(105%)' }}>
            <Cross s={S.cross} onClick={restart} />
            {onTy ? (
              <div>
                {m && (
                  <div style={{ display: 'flex', justifyContent: 'center', margin: mg(I) }}>
                    {m.type === 'lottie' ? <div style={{ width: I.width, height: I.height }}><Lottie animationData={m.data} loop /></div>
                      : <img src={m.src} alt="" style={{ width: I.width, height: I.height, objectFit: 'contain', maxWidth: '100%' }} />}
                  </div>
                )}
                <div style={tx(S.tyTitle)}>{ty.title}</div>
                <div style={tx(S.tySubtitle)}>{ty.subtitle}</div>
                <Btn s={S.tyButton} onClick={tyAct}>{ty.cta}</Btn>
              </div>
            ) : (
              <div>
                <div style={tx(S.title)}>{q.title}</div>
                <div style={tx(S.subtitle)}>{q.subtitle}</div>
                {q.options.map((o) => <Opt key={o.id} text={o.text} S={S} sel={(sel[q.id] || []).includes(o.id)} onClick={() => toggle(o.id)} />)}
                {q.comments && (
                  <textarea placeholder="Additional comments" rows={3} value={cm[q.id] || ''} onChange={(e) => setCm({ ...cm, [q.id]: e.target.value })}
                    style={{ ...fs(S.comment), color: S.comment.color, textAlign: S.comment.align, background: S.comment.bg, border: `${S.comment.borderWidth}px solid ${S.comment.borderColor}`, borderRadius: S.options.radius, width: '100%', boxSizing: 'border-box', padding: 10, resize: 'none', marginTop: 4 }} />
                )}
                <Btn s={S.cta} onClick={submit}>{q.submit}</Btn>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
