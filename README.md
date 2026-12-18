# Survey Campaign Builder

A React + Vite web app to design a survey campaign from **Content** and **Styling** tabs, with a **live mobile preview** that updates instantly (no save button, no refresh).

**Live demo:** [https://survey-campaign-builder-blush.vercel.app/]
**GitHub:** [https://github.com/Nishu-kumari1801/survey_Campaign_Builder] 

## Tech Stack
- React 18 (JavaScript)
- Vite 5
- Plain CSS
- lottie-react (to play Lottie animations)
- Deployment: Vercel

## Setup Instructions
Requires Node.js 18 or higher.

```bash
git clone https://github.com/Nishu-kumari1801/survey-campaign-builder.git
cd survey-campaign-builder
npm install
npm run dev        # open http://localhost:5173
```

Other commands:
```bash
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Features

### Content tab
- **Introduction:** set the number of survey pages. Questions are created or removed automatically.
- **Question page:** title, subtitle, options (minimum 2, add and delete, unlimited), additional comments toggle, simple conditional logic ("if answer is X, go to Question N / Thank you page"), submit button text.
- **Thank You page (optional toggle):** upload PNG / JPG / JPEG / GIF / Lottie (.json), title, subtitle, CTA button text, redirect (URL / restart / close).

### Styling tab
- Appearance: background color, 4 corner radii, delay, backdrop color and opacity
- Question title and subtitle: color, font, size, weight, bold / italic / underline, alignment, margins
- Option list: radio, checkbox, filled and alternative layouts, height, bullet and option spacing, corner radius
- Selected option, unselected option and additional comment styles
- CTA button: full width toggle, colors, font, size, height, width, border, 4 corner radii, alignment, margins
- Cross button: enable / disable, 4 preset styles, custom icon upload, colors, size, margins
- Thank You page: title, subtitle, image and button styling

### Live mobile preview
- Shows dynamic questions and options, comment box, CTA button, cross button, thank you page, uploaded media and all styling changes
- Navigate between pages with the chips above the phone
- Logic rules work when you click through the survey
- "Replay delay" button to test the display delay

## How It Works
1. `App.jsx` keeps one `config` object (`content` + `style`) in state.
2. The Content and Styling tabs change it with `updateConfig(path, value)`.
3. `Preview` only reads the same `config`, so every change shows instantly.
4. Styling inputs are generated from the list in `data/stylingFields.js`, so adding a new control takes one line.

## Folder Structure
```
survey-campaign-builder/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                   app entry point
    ├── App.jsx                    state + page layout
    ├── index.css                  all styles
    ├── data/
    │   ├── defaultConfig.js       default questions and styles
    │   └── stylingFields.js       list of every styling control
    ├── utils/
    │   ├── updateState.js         setIn(): immutable nested update
    │   └── styleHelpers.js        settings -> CSS values
    └── components/
        ├── common/Fields.jsx      reusable inputs (toggle, color, number, select...)
        ├── content/               ContentTab, QuestionEditor, ThankYouEditor
        ├── styling/StylingTab.jsx
        └── preview/               Preview, QuestionPage, ThankYouPage,
                                   OptionItem, PreviewButton, CrossButton
```

## Deployment
Deployed on Vercel. Push the repo to GitHub, import it in Vercel (Framework: Vite, build command `npm run build`, output directory `dist`), and every push redeploys automatically.

**Live link:** [https://survey-campaign-builder-blush.vercel.app/]
