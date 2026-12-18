import { uid } from '../../data/defaultConfig.js';
import { Toggle, Text } from '../common/Fields.jsx';

// Editor for ONE question: title, options, comments, logic, button text
export default function QuestionEditor({ question, index, allQuestions, updateConfig }) {
  const path = ['content', 'questions', index];

  // change one field of this question
  const change = (field, value) => updateConfig([...path, field], value);

  // ---- options ----
  function changeOption(id, text) {
    change('options', question.options.map((o) => (o.id === id ? { ...o, text } : o)));
  }
  function addOption() {
    const newOption = { id: uid(), text: `Option ${question.options.length + 1}` };
    change('options', [...question.options, newOption]);
  }
  function deleteOption(id) {
    change('options', question.options.filter((o) => o.id !== id));
    // also remove logic rules that used this option
    change('logic', question.logic.filter((r) => r.optionId !== id));
  }

  // ---- logic (mock conditions) ----
  function addCondition() {
    const rule = { id: uid(), optionId: question.options[0].id, goTo: 'thanks' };
    change('logic', [...question.logic, rule]);
  }
  function changeCondition(id, changes) {
    change('logic', question.logic.map((r) => (r.id === id ? { ...r, ...changes } : r)));
  }
  function deleteCondition(id) {
    change('logic', question.logic.filter((r) => r.id !== id));
  }

  return (
    <details className="card" open={index === 0}>
      <summary>Question {index + 1}</summary>
      <div className="stack">
        <Text label="Title" value={question.title} onChange={(e) => change('title', e.target.value)} />
        <Text label="Subtitle" value={question.subtitle} onChange={(e) => change('subtitle', e.target.value)} />

        <div className="field">
          <span>Options ({question.options.length})</span>
          {question.options.map((option, i) => (
            <div className="row" key={option.id}>
              <input value={option.text} placeholder={`Option ${i + 1}`} onChange={(e) => changeOption(option.id, e.target.value)} />
              {/* minimum 2 options, so delete is disabled at 2 */}
              <button className="icon" disabled={question.options.length <= 2} onClick={() => deleteOption(option.id)}>✕</button>
            </div>
          ))}
          <button className="ghost" onClick={addOption}>+ Add option</button>
        </div>

        <Toggle label="Additional comments" value={question.comments} onChange={(v) => change('comments', v)} />

        <div className="field">
          <span>Logic</span>
          {question.logic.map((rule) => (
            <div className="rule" key={rule.id}>
              <small>If answer is</small>
              <select value={rule.optionId} onChange={(e) => changeCondition(rule.id, { optionId: e.target.value })}>
                {question.options.map((o) => <option key={o.id} value={o.id}>{o.text || '(empty)'}</option>)}
              </select>
              <small>go to</small>
              <select value={rule.goTo} onChange={(e) => changeCondition(rule.id, { goTo: e.target.value })}>
                {allQuestions.map((q, i) => i !== index && <option key={i} value={i}>Question {i + 1}</option>)}
                <option value="thanks">Thank you page</option>
              </select>
              <button className="icon" onClick={() => deleteCondition(rule.id)}>✕</button>
            </div>
          ))}
          <button className="ghost" onClick={addCondition}>+ Add condition</button>
        </div>

        <Text label="Submit button text" value={question.submit} onChange={(e) => change('submit', e.target.value)} />
      </div>
    </details>
  );
}
