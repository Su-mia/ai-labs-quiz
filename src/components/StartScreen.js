import React from 'react';

function StartScreen({ onStart }) {
  return (
    <div className="start-screen">
      <div className="start-logo">🧠</div>

      <div className="start-badge">
        ✦ &nbsp; نادي AI Labs العلمي &nbsp; ✦
      </div>

      <h1 className="start-title">
        اختبار<br />الذكاء الاصطناعي
      </h1>

      <p className="start-sub">حفل الافتتاح الرسمي · الموسم 2025</p>

      <div className="start-chips">
        <div className="chip">
          <span className="chip-icon">❓</span>
          <span>10 أسئلة</span>
        </div>
        <div className="chip">
          <span className="chip-icon">🎯</span>
          <span>تفاعل مع الجمهور</span>
        </div>
        <div className="chip">
          <span className="chip-icon">💡</span>
          <span>حقائق ممتعة بعد كل سؤال</span>
        </div>
      </div>

      <button className="start-btn" onClick={onStart}>
        ابدأ الآن &nbsp;←
      </button>
    </div>
  );
}

export default StartScreen;
