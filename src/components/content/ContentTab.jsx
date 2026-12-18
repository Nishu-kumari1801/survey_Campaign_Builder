import { newQuestion } from '../../data/defaultConfig.js';
import QuestionEditor from './QuestionEditor.jsx';
import ThankYouEditor from './ThankYouEditor.jsx';

// Content tab = Introduction + one editor per question + Thank You page
export default function ContentTab({ config, updateConfig }) {
  const { count, questions } = config.content;

  // When the number changes, cut extra questions or add new ones
  function changeQuestionCount(value) {
    const n = Math.max(1, Math.min(20, Number(value) || 1));
    const updated = questions.slice(0, n);
    while (updated.length < n) {
      updated.push(newQuestion(updated.length + 1));
    }
    updateConfig(['content'], { ...config.content, count: n, questions: updated });
  }

  return (
    <div className="stack">
      <details className="card" open>
        <summary>Introduction page</summary>
        <label className="field">
          <span>Number of survey pages</span>
          <input type="number" min="1" max="20" value={count} onChange={(e) => changeQuestionCount(e.target.value)} />
          <small>Each page is one question.</small>
        </label>
      </details>

      {questions.map((q, i) => (
        <QuestionEditor key={q.id} question={q} index={i} allQuestions={questions} updateConfig={updateConfig} />
      ))}

      <ThankYouEditor thankYou={config.content.thankYou} updateConfig={updateConfig} />
    </div>
  );
}
