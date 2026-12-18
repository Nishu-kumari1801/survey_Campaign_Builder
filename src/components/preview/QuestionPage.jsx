import OptionItem from './OptionItem.jsx';
import PreviewButton from './PreviewButton.jsx';
import { getFontStyle, getTextStyle } from '../../utils/styleHelpers.js';

// What the user sees for one question: title, subtitle, options, comment box, button
export default function QuestionPage({ question, style, selectedIds, comment, onOptionClick, onCommentChange, onSubmit }) {
  const c = style.comment;

  return (
    <div>
      <div style={getTextStyle(style.title)}>{question.title}</div>
      <div style={getTextStyle(style.subtitle)}>{question.subtitle}</div>

      {question.options.map((option) => (
        <OptionItem
          key={option.id}
          text={option.text}
          style={style}
          selected={selectedIds.includes(option.id)}
          onClick={() => onOptionClick(option.id)}
        />
      ))}

      {/* comment box only when the toggle is ON */}
      {question.comments && (
        <textarea
          placeholder="Additional comments"
          rows={3}
          value={comment}
          onChange={(e) => onCommentChange(e.target.value)}
          style={{
            ...getFontStyle(c), color: c.color, textAlign: c.align, background: c.bg,
            border: `${c.borderWidth}px solid ${c.borderColor}`, borderRadius: style.options.radius,
            width: '100%', boxSizing: 'border-box', padding: 10, resize: 'none', marginTop: 4,
          }}
        />
      )}

      <PreviewButton style={style.cta} onClick={onSubmit}>{question.submit}</PreviewButton>
    </div>
  );
}
