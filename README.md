# Simplified Survey Campaign Builder

A configurable survey builder with Content and Styling tabs and a live mobile preview that updates on every keystroke (no save or refresh).

**Live demo:** _add your Vercel/Netlify URL here_

## Tech stack
React 18 (JavaScript) · Vite 5 · plain CSS · lottie-react (Lottie playback)

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Features
- **Content:** number of survey pages (creates/removes questions), question title/subtitle, dynamic options (min 2, unlimited, delete), additional-comments toggle, mock conditional logic ("if answer is X, go to Question N / Thank you"), submit button text, optional Thank You page with PNG/JPG/JPEG/GIF/Lottie upload, title, subtitle, CTA text and redirect (URL / restart / close).
- **Styling:** appearance (colors, 4-corner radius, delay, backdrop), question title and subtitle, option list (radio / checkbox / filled / alternative layouts, height, spacing, radius), selected, unselected and comment styles, CTA button, cross button (4 presets, custom icon upload, colors, size, margins) and the full Thank You page styling.
- **Preview:** questions, options, comments, CTA, cross button, thank-you page, uploaded media, every style, working logic navigation, a delay "Replay" button.

## How it works (short)
1. `App.jsx` keeps one `config` object (`content` + `style`) in state.
2. `ContentTab` and `StylingTab` change it using `updateConfig(path, value)`.
3. `Preview` reads the same `config`, so every change shows instantly.
4. Styling inputs are generated from the list in `data/stylingFields.js`.

## Folder structure
```
src/
  App.jsx                      state + page layout
  data/
    defaultConfig.js           default questions and styles
    stylingFields.js           list of all styling controls
  utils/
    updateState.js             setIn() - immutable update helper
    styleHelpers.js            settings -> CSS helpers
  components/
    common/Fields.jsx          Toggle, Text, Field (color, number, select...)
    content/                   ContentTab, QuestionEditor, ThankYouEditor
    styling/StylingTab.jsx
    preview/                   Preview, QuestionPage, ThankYouPage,
                               OptionItem, PreviewButton, CrossButton
```
