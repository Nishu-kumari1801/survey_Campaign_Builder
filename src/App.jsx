import { useState } from 'react';
import { getInitialConfig } from './data/defaultConfig.js';
import { setIn } from './utils/updateState.js';
import ContentTab from './components/content/ContentTab.jsx';
import StylingTab from './components/styling/StylingTab.jsx';
import Preview from './components/preview/Preview.jsx';

// App holds the ONE config object: { content, style }.
// The editor tabs change it, the preview reads it, so the preview is always live.
export default function App() {
  const [config, setConfig] = useState(getInitialConfig);
  const [activeTab, setActiveTab] = useState('content');

  // children call this with a path and a new value
  function updateConfig(path, value) {
    setConfig((prev) => setIn(prev, path, value));
  }

  return (
    <div className="app">
      <header>
        <div className="logo">
          <svg width="26" height="26" viewBox="0 0 26 26">
            <circle cx="13" cy="13" r="11.5" fill="#fff" stroke="#111" strokeWidth="2" />
            <path d="M7 7l12 12M19 7L7 19" stroke="#111" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          <b>App<span>Versal</span></b>
        </div>
        <h1>Survey campaign builder</h1>
        <button className="ghost" onClick={() => setConfig(getInitialConfig())}>Reset</button>
      </header>

      <main>
        <section className="panel">
          <nav className="tabs">
            <button className={activeTab === 'content' ? 'on' : ''} onClick={() => setActiveTab('content')}>Content</button>
            <button className={activeTab === 'styling' ? 'on' : ''} onClick={() => setActiveTab('styling')}>Styling</button>
          </nav>
          <div className="scroll">
            {activeTab === 'content'
              ? <ContentTab config={config} updateConfig={updateConfig} />
              : <StylingTab config={config} updateConfig={updateConfig} />}
          </div>
        </section>

        <section className="stage">
          <Preview config={config} />
        </section>
      </main>
    </div>
  );
}
