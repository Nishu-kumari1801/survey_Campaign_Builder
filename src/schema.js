// Declarative description of every styling control. StylingTab renders this generically.
const F = (key, label, type, x = {}) => ({ key, label, type, ...x });
export const FONTS = ['Inter', 'Poppins', 'Arial', 'Georgia', 'Times New Roman', 'Verdana', 'Trebuchet MS', 'Courier New'];
const WEIGHTS = [300, 400, 500, 600, 700, 800];
const M = [F('mt', 'Margin top', 'number'), F('mb', 'Margin bottom', 'number'), F('ml', 'Margin left', 'number'), F('mr', 'Margin right', 'number')];
const R = [F('tl', 'Radius TL', 'number', { min: 0 }), F('tr', 'Radius TR', 'number', { min: 0 }), F('bl', 'Radius BL', 'number', { min: 0 }), F('br', 'Radius BR', 'number', { min: 0 })];
const font = [F('font', 'Font', 'select', { options: FONTS }), F('size', 'Font size', 'number', { min: 8, max: 60 })];
const weight = F('weight', 'Font weight', 'select', { options: WEIGHTS });
const style = F('style', 'Font style', 'fstyle');
const align = F('align', 'Alignment', 'align');
const text = [F('color', 'Color', 'color'), ...font, weight, style, align, ...M];
const box = [F('borderColor', 'Border color', 'color'), F('color', 'Text color', 'color'), F('bg', 'Background color', 'color'), F('borderWidth', 'Border width', 'number', { min: 0, max: 10 }), ...font, weight, style, align];
const btn = [
  F('full', 'Occupy full width', 'toggle'), F('borderColor', 'Border color', 'color'), F('color', 'Text color', 'color'), F('bg', 'Background', 'color'),
  ...font, style, F('height', 'Height', 'number', { min: 20 }), F('width', 'Width', 'number', { min: 40 }), F('borderWidth', 'Border width', 'number', { min: 0 }),
  ...R, align, ...M,
];

export const STYLE_SECTIONS = [
  { id: 'appearance', title: 'Appearance', fields: [F('bg', 'Background color', 'color'), ...R, F('delay', 'Delay (seconds)', 'number', { min: 0, step: 0.5 }), F('backdropColor', 'Backdrop color', 'color'), F('backdropOpacity', 'Backdrop opacity', 'number', { min: 0, max: 1, step: 0.05 })] },
  { id: 'title', title: 'Question title', fields: text },
  { id: 'subtitle', title: 'Subtitle', fields: text },
  { id: 'options', title: 'Option list', fields: [F('layout', 'Option layout', 'select', { options: ['radio', 'checkbox', 'filled', 'alternative'] }), F('height', 'Option height', 'number', { min: 24 }), F('bulletSpacing', 'Bullet spacing', 'number'), F('optionSpacing', 'Option spacing', 'number'), F('radius', 'Corner radius (all)', 'number', { min: 0 })] },
  { id: 'selected', title: 'Selected option', fields: box },
  { id: 'unselected', title: 'Unselected option', fields: box },
  { id: 'comment', title: 'Additional comment', fields: box },
  { id: 'cta', title: 'CTA button', fields: btn },
  { id: 'cross', title: 'Cross button', fields: [F('enabled', 'Enabled', 'toggle'), F('variant', 'Style', 'select', { options: ['circle', 'square', 'classic', 'thin'] }), F('icon', 'Custom icon', 'file'), F('color', 'Cross color', 'color'), F('fill', 'Fill color', 'color'), F('stroke', 'Stroke color', 'color'), F('size', 'Size', 'number', { min: 12 }), ...M] },
  { id: 'tyTitle', title: 'Thank you: title', fields: text },
  { id: 'tySubtitle', title: 'Thank you: subtitle', fields: text },
  { id: 'tyImage', title: 'Thank you: image', fields: [F('width', 'Width', 'number', { min: 10 }), F('height', 'Height', 'number', { min: 10 }), ...M] },
  { id: 'tyButton', title: 'Thank you: button', fields: btn },
];
