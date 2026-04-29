import React from 'react';

function ResultsScreen({ totalQuestions, onRestart }) {
  return (
    <div className="results-screen">
      <div className="results-emoji">🎉</div>

      <h1 className="results-title">أحسنتم!</h1>

      <p className="results-sub">
        شكراً لمشاركتكم في اختبار الذكاء الاصطناعي<br />
        نادي <strong>AI Labs</strong> يرحب بكم جميعاً في هذا الموسم الجديد
      </p>

      <div className="results-stats">
        <div className="stat-card">
          <div className="stat-num">{totalQuestions}</div>
          <div className="stat-label">سؤال مرّ عليكم</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">🤖</div>
          <div className="stat-label">عالم الذكاء الاصطناعي</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">2025</div>
          <div className="stat-label">موسم انطلاق النادي</div>
        </div>
      </div>

      <div className="join-banner">
        🚀 &nbsp; انضم إلى نادي AI Labs وابدأ رحلتك في الذكاء الاصطناعي معنا
      </div>

      <div className="results-btns">
        <button className="btn-ghost" onClick={onRestart}>
          🔄 &nbsp; إعادة الاختبار
        </button>
      </div>
    </div>
  );
}

export default ResultsScreen;
