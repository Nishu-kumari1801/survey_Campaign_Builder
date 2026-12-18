// Every styling control is described here as data.
// StylingTab loops over this list, so we do not write each input by hand.
const field = (key, label, type, x = {}) => ({ key, label, type, ...x });
export const FONTS = ['Inter', 'Poppins', 'Arial', 'Georgia', 'Times New Roman', 'Verdana', 'Trebuchet MS', 'Courier New'];
const WEIGHTS = [300, 400, 500, 600, 700, 800];
const MARGIN_FIELDS = [field('mt', 'Margin top', 'number'), field('mb', 'Margin bottom', 'number'), field('ml', 'Margin left', 'number'), field('mr', 'Margin right', 'number')];
const RADIUS_FIELDS = [field('tl', 'Radius TL', 'number', { min: 0 }), field('tr', 'Radius TR', 'number', { min: 0 }), field('bl', 'Radius BL', 'number', { min: 0 }), field('br', 'Radius BR', 'number', { min: 0 })];
const font = [field('font', 'Font', 'select', { options: FONTS }), field('size', 'Font size', 'number', { min: 8, max: 60 })];
const weight = field('weight', 'Font weight', 'select', { options: WEIGHTS });
const style = field('style', 'Font style', 'fstyle');
const align = field('align', 'Alignment', 'align');
const text = [field('color', 'Color', 'color'), ...font, weight, style, align, ...MARGIN_FIELDS];
const box = [field('borderColor', 'Border color', 'color'), field('color', 'Text color', 'color'), field('bg', 'Background color', 'color'), field('borderWidth', 'Border width', 'number', { min: 0, max: 10 }), ...font, weight, style, align];
const btn = [
  field('full', 'Occupy full width', 'toggle'), field('borderColor', 'Border color', 'color'), field('color', 'Text color', 'color'), field('bg', 'Background', 'color'),
  ...font, style, field('height', 'Height', 'number', { min: 20 }), field('width', 'Width', 'number', { min: 40 }), field('borderWidth', 'Border width', 'number', { min: 0 }),
  ...RADIUS_FIELDS, align, ...MARGIN_FIELDS,
];

export const STYLE_SECTIONS = [
  { id: 'appearance', title: 'Appearance', fields: [field('bg', 'Background color', 'color'), ...RADIUS_FIELDS, field('delay', 'Delay (seconds)', 'number', { min: 0, step: 0.5 }), field('backdropColor', 'Backdrop color', 'color'), field('backdropOpacity', 'Backdrop opacity', 'number', { min: 0, max: 1, step: 0.05 })] },
  { id: 'title', title: 'Question title', fields: text },
  { id: 'subtitle', title: 'Subtitle', fields: text },
  { id: 'options', title: 'Option list', fields: [field('layout', 'Option layout', 'select', { options: ['radio', 'checkbox', 'filled', 'alternative'] }), field('height', 'Option height', 'number', { min: 24 }), field('bulletSpacing', 'Bullet spacing', 'number'), field('optionSpacing', 'Option spacing', 'number'), field('radius', 'Corner radius (all)', 'number', { min: 0 })] },
  { id: 'selected', title: 'Selected option', fields: box },
  { id: 'unselected', title: 'Unselected option', fields: box },
  { id: 'comment', title: 'Additional comment', fields: box },
  { id: 'cta', title: 'CTA button', fields: btn },
  { id: 'cross', title: 'Cross button', fields: [field('enabled', 'Enabled', 'toggle'), field('variant', 'Style', 'select', { options: ['circle', 'square', 'classic', 'thin'] }), field('icon', 'Custom icon', 'file'), field('color', 'Cross color', 'color'), field('fill', 'Fill color', 'color'), field('stroke', 'Stroke color', 'color'), field('size', 'Size', 'number', { min: 12 }), ...MARGIN_FIELDS] },
  { id: 'tyTitle', title: 'Thank you: title', fields: text },
  { id: 'tySubtitle', title: 'Thank you: subtitle', fields: text },
  { id: 'tyImage', title: 'Thank you: image', fields: [field('width', 'Width', 'number', { min: 10 }), field('height', 'Height', 'number', { min: 10 }), ...MARGIN_FIELDS] },
  { id: 'tyButton', title: 'Thank you: button', fields: btn },
];
