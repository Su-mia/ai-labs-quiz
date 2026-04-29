import React from 'react';

const LETTERS = ['أ', 'ب', 'ج', 'د'];

function QuizScreen({ question, questionNumber, totalQuestions, revealed, onReveal, onNext }) {
  const getCardClass = (index) => {
    if (!revealed) return 'option-card';
    return index === question.correct ? 'option-card correct' : 'option-card wrong';
  };

  return (
    <div className="quiz-screen">
      {/* ── Top bar ── */}
      <div className="quiz-topbar">
        <div className="progress-dots">
          {Array.from({ length: totalQuestions }, (_, i) => (
            <div
              key={i}
              className={`dot ${
                i < questionNumber - 1 ? 'done' :
                i === questionNumber - 1 ? 'active' : ''
              }`}
            />
          ))}
        </div>
        <div className="q-label">
          السؤال <span>{questionNumber}</span> / {totalQuestions}
        </div>
      </div>

      {/* ── Question ── */}
      <div className="question-box">
        <p className="question-text">{question.question}</p>
      </div>

      {/* ── Options 2×2 ── */}
      <div className="options-grid">
        {question.options.map((option, index) => (
          <div key={index} className={getCardClass(index)}>
            <div className="option-letter">{LETTERS[index]}</div>
            <p className="option-text">{option}</p>
          </div>
        ))}
      </div>

      {/* ── Hint after reveal ── */}
      {revealed && question.hint && (
        <div className="hint-panel">
          <span className="hint-icon">🔬</span>
          <p className="hint-text">{question.hint}</p>
        </div>
      )}

      {/* ── Action button ── */}
      <div className="quiz-bottom">
        {!revealed ? (
          <button className="reveal-btn" onClick={onReveal}>
            🔍&nbsp; كشف الإجابة
          </button>
        ) : (
          <button className="next-btn" onClick={onNext}>
            {questionNumber === totalQuestions
              ? '🎉 إنهاء الاختبار'
              : 'السؤال التالي →'}
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizScreen;
