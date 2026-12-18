import { getMargin } from '../../utils/styleHelpers.js';

// The close (X) button shown at the top right of the survey
export default function CrossButton({ style, onClick }) {
  if (!style.enabled) return null; // disabled in Styling tab

  // circle and square styles have a filled background, others do not
  const hasBackground = style.variant === 'circle' || style.variant === 'square';
  const borderRadius = style.variant === 'circle' ? '50%' : style.variant === 'square' ? 6 : 0;

  const buttonStyle = {
    position: 'absolute', top: 0, right: 0, zIndex: 2,
    margin: getMargin(style),
    width: style.size, height: style.size,
    display: 'grid', placeItems: 'center', padding: 0, cursor: 'pointer',
    background: hasBackground ? style.fill : 'none',
    border: hasBackground ? `1px solid ${style.stroke}` : 0,
    borderRadius,
  };

  return (
    <button aria-label="Close" onClick={onClick} style={buttonStyle}>
      {style.icon ? (
        <img src={style.icon} alt="" style={{ width: '60%', height: '60%', objectFit: 'contain' }} />
      ) : (
        <svg width={style.size * 0.5} height={style.size * 0.5} viewBox="0 0 10 10">
          <path d="M1 1l8 8M9 1L1 9" stroke={style.color} strokeWidth={style.variant === 'thin' ? 0.6 : 1.5} strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
