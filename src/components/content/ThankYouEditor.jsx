import { Toggle, Text, readFile } from '../common/Fields.jsx';

// Editor for the optional Thank You page
export default function ThankYouEditor({ thankYou, updateConfig }) {
  const change = (field, value) => updateConfig(['content', 'thankYou', field], value);

  // Upload: images are stored as base64, Lottie as parsed JSON
  function handleMediaUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!/\.(png|jpe?g|gif|json)$/i.test(file.name)) {
      alert('Supported: PNG, JPG, JPEG, GIF, Lottie (.json)');
      return;
    }
    const isLottie = /\.json$/i.test(file.name);
    readFile(file, (result) => {
      if (isLottie) {
        try {
          change('media', { type: 'lottie', name: file.name, data: JSON.parse(result) });
        } catch {
          alert('Invalid Lottie JSON file');
        }
      } else {
        change('media', { type: 'image', name: file.name, src: result });
      }
    });
  }

  return (
    <details className="card">
      <summary>Thank you page</summary>
      <div className="stack">
        <Toggle label="Enable thank you page" value={thankYou.enabled} onChange={(v) => change('enabled', v)} />

        {/* fields are shown only when the page is enabled */}
        {thankYou.enabled && (
          <>
            <div className="field">
              <span>Upload media (PNG, JPG, JPEG, GIF, Lottie)</span>
              <input type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={handleMediaUpload} />
              {thankYou.media && (
                <div className="row">
                  <small>{thankYou.media.name}</small>
                  <button className="link" onClick={() => change('media', null)}>Remove</button>
                </div>
              )}
            </div>
            <Text label="Title" value={thankYou.title} onChange={(e) => change('title', e.target.value)} />
            <Text label="Subtitle" value={thankYou.subtitle} onChange={(e) => change('subtitle', e.target.value)} />
            <Text label="CTA button text" value={thankYou.cta} onChange={(e) => change('cta', e.target.value)} />
            <label className="field">
              <span>Redirect</span>
              <select value={thankYou.redirect} onChange={(e) => change('redirect', e.target.value)}>
                <option value="close">Close survey</option>
                <option value="restart">Restart survey</option>
                <option value="url">URL</option>
              </select>
            </label>
            {thankYou.redirect === 'url' && (
              <Text label="Redirect URL" value={thankYou.url} onChange={(e) => change('url', e.target.value)} />
            )}
          </>
        )}
      </div>
    </details>
  );
}
