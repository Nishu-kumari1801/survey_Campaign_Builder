import { useState } from 'react';
import QuestionPage from './QuestionPage.jsx';
import ThankYouPage from './ThankYouPage.jsx';
import CrossButton from './CrossButton.jsx';
import { getRadius } from '../../utils/styleHelpers.js';

// Live mobile preview. It only READS the config, so it updates instantly.
export default function Preview({ config }) {
  const { questions, thankYou } = config.content;
  const style = config.style;
  const appearance = style.appearance;

  // ----- state used only inside the preview -----
  const [page, setPage] = useState(0);        // question number, or 'thanks'
  const [answers, setAnswers] = useState({}); // { questionId: [selected option ids] }
  const [comments, setComments] = useState({}); // { questionId: 'text' }
  const [visible, setVisible] = useState(true); // used for the delay animation

  const showThankYou = page === 'thanks' && thankYou.enabled;
  // Math.min keeps us safe if a question was removed while viewing it
  const index = page === 'thanks' ? 0 : Math.min(page, questions.length - 1);
  const question = questions[index];

  function restart() {
    setAnswers({});
    setComments({});
    setPage(0);
  }

  // Hide the card, then show it again after the configured delay
  function replayDelay() {
    setVisible(false);
    setTimeout(() => setVisible(true), appearance.delay * 1000 + 60);
  }

  // Checkbox layout allows many answers, other layouts allow one
  function handleOptionClick(optionId) {
    const current = answers[question.id] || [];
    let updated;
    if (style.options.layout === 'checkbox') {
      updated = current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId];
    } else {
      updated = [optionId];
    }
    setAnswers({ ...answers, [question.id]: updated });
  }

  // Decide the next page: logic rule first, otherwise the next question
  function handleSubmit() {
    const firstSelected = (answers[question.id] || [])[0];
    const rule = question.logic.find((r) => r.optionId === firstSelected);

    let next;
    if (rule) next = rule.goTo;
    else if (index + 1 < questions.length) next = index + 1;
    else next = 'thanks';

    if (next === 'thanks') {
      if (thankYou.enabled) setPage('thanks');
      else restart();
    } else {
      setPage(Number(next));
    }
  }

  function handleThankYouClick() {
    if (thankYou.redirect === 'url') window.open(thankYou.url, '_blank', 'noopener');
    restart();
  }

  return (
    <div className="preview">
      {/* page switcher so we can look at any page while styling */}
      <div className="chips">
        {questions.map((q, i) => (
          <button key={q.id} className={!showThankYou && index === i ? 'on' : ''} onClick={() => setPage(i)}>Q{i + 1}</button>
        ))}
        {thankYou.enabled && (
          <button className={showThankYou ? 'on' : ''} onClick={() => setPage('thanks')}>Thank you</button>
        )}
        <button className="link" onClick={replayDelay}>Replay delay ({appearance.delay}s)</button>
      </div>

      <div className="phone">
        <div className="notch" />
        <div className="screen">
          {/* fake app screen behind the survey */}
          <div className="fake"><b /><i /><i /><i style={{ width: '60%' }} /><u /></div>

          {/* backdrop */}
          <div style={{ position: 'absolute', inset: 0, background: appearance.backdropColor, opacity: visible ? appearance.backdropOpacity : 0, transition: 'opacity .3s' }} />

          {/* survey card */}
          <div className="sheet" style={{ background: appearance.bg, borderRadius: getRadius(appearance), transform: visible ? 'none' : 'translateY(105%)' }}>
            <CrossButton style={style.cross} onClick={restart} />

            {showThankYou ? (
              <ThankYouPage thankYou={thankYou} style={style} onButtonClick={handleThankYouClick} />
            ) : (
              <QuestionPage
                question={question}
                style={style}
                selectedIds={answers[question.id] || []}
                comment={comments[question.id] || ''}
                onOptionClick={handleOptionClick}
                onCommentChange={(text) => setComments({ ...comments, [question.id]: text })}
                onSubmit={handleSubmit}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
