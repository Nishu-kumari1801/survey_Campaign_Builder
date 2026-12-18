// Small helpers that turn our style settings into CSS values.

// margin values -> "top right bottom left"
export const getMargin = (s) => `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px`;

// corner values -> "TL TR BR BL" (CSS order)
export const getRadius = (s) => `${s.tl}px ${s.tr}px ${s.br}px ${s.bl}px`;

// font related CSS (font, size, weight, bold / italic / underline)
export function getFontStyle(s) {
  return {
    fontFamily: `${s.font}, sans-serif`,
    fontSize: s.size,
    fontWeight: s.style.includes('bold') ? 700 : s.weight,
    fontStyle: s.style.includes('italic') ? 'italic' : 'normal',
    textDecoration: s.style.includes('underline') ? 'underline' : 'none',
  };
}

// full text CSS = font + color + alignment + margin
export function getTextStyle(s) {
  return { ...getFontStyle(s), color: s.color, textAlign: s.align, margin: getMargin(s) };
}
