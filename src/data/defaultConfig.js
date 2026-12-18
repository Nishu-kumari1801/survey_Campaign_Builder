export const uid = () => Math.random().toString(36).slice(2, 8);
export const newQuestion = (n) => ({
  id: uid(), title: `Question ${n}`, subtitle: 'Choose the option that fits best',
  options: [{ id: uid(), text: 'Option 1' }, { id: uid(), text: 'Option 2' }],
  comments: false, logic: [], submit: 'Submit',
});
// Reusable default style presets (each one returns a style object)
const textStyle = (o) => ({ color: '#111111', font: 'Inter', size: 16, weight: 600, style: [], align: 'left', mt: 0, mb: 8, ml: 0, mr: 0, ...o });
const optionStyle = (o) => ({ borderColor: '#d4d4d8', color: '#111111', bg: '#ffffff', borderWidth: 1, font: 'Inter', size: 14, weight: 500, style: [], align: 'left', ...o });
const buttonStyle = (o) => ({ full: true, borderColor: '#e4202c', color: '#ffffff', bg: '#e4202c', font: 'Inter', size: 15, style: [], height: 44, width: 200, borderWidth: 1, tl: 10, tr: 10, bl: 10, br: 10, align: 'center', mt: 12, mb: 0, ml: 0, mr: 0, ...o });

const sample = (title, subtitle, opts) => ({
  id: uid(), title, subtitle, options: opts.map((text) => ({ id: uid(), text })), comments: false, logic: [], submit: 'Next',
});

export const getInitialConfig = () => ({
  content: {
    count: 2,
    questions: [
      { ...sample('How did you hear about us?', 'Pick the option that fits best', ['Social media', 'Friend or family', 'Search engine', 'Advertisement']), comments: true },
      { ...sample('How likely are you to recommend us?', 'Tell us how your experience was', ['Very likely', 'Likely', 'Not sure', 'Unlikely']), submit: 'Submit' },
    ],
    thankYou: { enabled: true, media: null, title: 'Thank you!', subtitle: 'Your feedback has been recorded.', cta: 'Done', redirect: 'close', url: 'https://appversal.com' },
  },
  style: {
    appearance: { bg: '#ffffff', tl: 0, tr: 0, bl: 0, br: 0, delay: 0, backdropColor: '#000000', backdropOpacity: 0.5 },
    title: textStyle({ size: 20, weight: 700 }),
    subtitle: textStyle({ size: 14, weight: 400, color: '#52525b', mb: 14 }),
    options: { layout: 'radio', height: 46, bulletSpacing: 10, optionSpacing: 8, radius: 10 },
    selected: optionStyle({ borderColor: '#e4202c', bg: '#fef2f2', color: '#e4202c', borderWidth: 2, weight: 600 }),
    unselected: optionStyle(),
    comment: optionStyle({ borderColor: '#d4d4d8' }),
    cta: buttonStyle(),
    cross: { enabled: true, variant: 'circle', icon: null, color: '#111111', fill: '#f4f4f5', stroke: '#e4e4e7', size: 28, mt: 12, mb: 0, ml: 0, mr: 12 },
    tyTitle: textStyle({ align: 'center', size: 22, weight: 700 }),
    tySubtitle: textStyle({ align: 'center', size: 14, weight: 400, color: '#52525b' }),
    tyImage: { width: 140, height: 140, mt: 24, mb: 16, ml: 0, mr: 0 },
    tyButton: buttonStyle({ width: 180 }),
  },
});
