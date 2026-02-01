import { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import CustomCursor from './components/CustomCursor';
import Background from './components/Background';
import './App.css';

export type Screen = 'start' | 'quiz' | 'results';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('start');
  const [score, setScore] = useState(0);
  const [sessionIndices, setSessionIndices] = useState<number[]>([]);
  const [sessionAnswers, setSessionAnswers] = useState<(number | null)[]>([]);

  useEffect(() => {
    // Create particles on mount
    createParticles();
  }, []);

  const createParticles = () => {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 15 + 's';
      particle.style.animationDuration = (15 + Math.random() * 10) + 's';
      document.body.appendChild(particle);
    }
  };

  const startQuiz = (indices: number[]) => {
    setSessionIndices(indices);
    setSessionAnswers(Array(indices.length).fill(null));
    setScore(0);
    setCurrentScreen('quiz');
  };

  const finishQuiz = (finalScore: number, answers: (number | null)[]) => {
    setScore(finalScore);
    setSessionAnswers(answers);
    setCurrentScreen('results');
  };

  const restartQuiz = () => {
    setScore(0);
    setSessionIndices([]);
    setSessionAnswers([]);
    setCurrentScreen('start');
  };

  return (
    <>
      <CustomCursor />
      <Background />
      <div className="container">
        {currentScreen === 'start' && (
          <StartScreen onStart={startQuiz} />
        )}
        {currentScreen === 'quiz' && (
          <QuizScreen
            sessionIndices={sessionIndices}
            onFinish={finishQuiz}
          />
        )}
        {currentScreen === 'results' && (
          <ResultsScreen
            score={score}
            sessionIndices={sessionIndices}
            sessionAnswers={sessionAnswers}
            onRestart={restartQuiz}
          />
        )}
      </div>
    </>
  );
}

export default App;
