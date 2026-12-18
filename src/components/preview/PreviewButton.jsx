import { getFontStyle, getMargin, getRadius } from '../../utils/styleHelpers.js';

// One button used for BOTH the CTA button and the Thank You button
export default function PreviewButton({ style, onClick, children }) {
  const alignMap = { left: 'flex-start', center: 'center', right: 'flex-end' };

  const buttonStyle = {
    ...getFontStyle(style),
    width: style.full ? '100%' : style.width,
    height: style.height,
    background: style.bg,
    color: style.color,
    border: `${style.borderWidth}px solid ${style.borderColor}`,
    borderRadius: getRadius(style),
    cursor: 'pointer',
  };

  return (
    <div style={{ display: 'flex', justifyContent: alignMap[style.align], margin: getMargin(style) }}>
      <button onClick={onClick} style={buttonStyle}>{children}</button>
    </div>
  );
}
