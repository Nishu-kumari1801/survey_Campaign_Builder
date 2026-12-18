import { getFontStyle } from '../../utils/styleHelpers.js';

// One answer option. Looks different for radio / checkbox / filled / alternative
export default function OptionItem({ text, selected, style, onClick }) {
  const look = selected ? style.selected : style.unselected; // colors, border, font
  const list = style.options; // layout, height, spacing, radius
  const layout = list.layout;

  // small circle / square shown beside the text (not used in "filled" layout)
  const indicatorStyle = {
    width: 18, height: 18, flex: 'none',
    order: layout === 'alternative' ? 2 : 0, // alternative = indicator on the right
    borderRadius: layout === 'checkbox' ? 4 : '50%',
    border: `2px solid ${look.borderColor}`,
    background: selected ? look.borderColor : 'transparent',
    boxShadow: selected && layout !== 'checkbox' ? `inset 0 0 0 3px ${look.bg}` : 'none', // radio dot
    display: 'grid', placeItems: 'center', color: look.bg, fontSize: 11,
  };

  const rowStyle = {
    display: 'flex', alignItems: 'center', boxSizing: 'border-box', cursor: 'pointer',
    gap: list.bulletSpacing,
    minHeight: list.height,
    marginBottom: list.optionSpacing,
    padding: '0 14px',
    background: look.bg,
    border: `${look.borderWidth}px solid ${look.borderColor}`,
    borderRadius: list.radius,
  };

  return (
    <div onClick={onClick} role="button" style={rowStyle}>
      {layout !== 'filled' && (
        <span style={indicatorStyle}>{selected && layout === 'checkbox' ? '✓' : ''}</span>
      )}
      <span style={{ ...getFontStyle(look), color: look.color, textAlign: look.align, flex: 1 }}>
        {text || '\u00a0'}
      </span>
    </div>
  );
}
