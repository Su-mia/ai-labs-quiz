import React, { useState } from 'react';
import './index.css';
import { quizData } from './quizData.js';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

function App() {
  const [screen, setScreen] = useState('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const startQuiz = () => {
    setCurrentQuestion(0);
    setRevealed(false);
    setScreen('quiz');
  };

  const revealAnswer = () => setRevealed(true);

  const nextQuestion = () => {
    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(q => q + 1);
      setRevealed(false);
    } else {
      setScreen('results');
    }
  };

  const restart = () => {
    setCurrentQuestion(0);
    setRevealed(false);
    setScreen('start');
  };

  return (
    <div className="app">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      {screen === 'start' && (
        <StartScreen onStart={startQuiz} />
      )}
      {screen === 'quiz' && (
        <QuizScreen
          key={currentQuestion}
          question={quizData[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={quizData.length}
          revealed={revealed}
          onReveal={revealAnswer}
          onNext={nextQuestion}
        />
      )}
      {screen === 'results' && (
        <ResultsScreen
          totalQuestions={quizData.length}
          onRestart={restart}
        />
      )}
    </div>
  );
}

export default App;
