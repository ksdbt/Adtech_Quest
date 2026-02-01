import { useState, useEffect } from 'react';
import { quizData, QUESTION_TIME } from '../data/quizData';
import Confetti from './Confetti';
import { EmojiReaction } from './FloatingEmoji';
import { soundPlayer } from './SoundEffects';
//import QuizMascot from './QuizMascot';
import StreakCounter from './StreakCounter';

interface QuizScreenProps {
    sessionIndices: number[];
    onFinish: (score: number, answers: (number | null)[]) => void;
}

const QuizScreen = ({ sessionIndices, onFinish }: QuizScreenProps) => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [answered, setAnswered] = useState(false);
    const [timeRemaining, setTimeRemaining] = useState(QUESTION_TIME);
    const [sessionAnswers, setSessionAnswers] = useState<(number | null)[]>(
        Array(sessionIndices.length).fill(null)
    );

    // Gamification states
    const [streak, setStreak] = useState(0);
    const [showConfetti, setShowConfetti] = useState(false);
    const [confettiType, setConfettiType] = useState<'correct' | 'wrong' | 'complete' | 'streak'>('correct');
    const [showEmoji, setShowEmoji] = useState(false);
    const [emojiType, setEmojiType] = useState<'correct' | 'wrong' | 'timeout' | 'streak'>('correct');
    // const [mascotMood, setMascotMood] = useState<'happy' | 'sad' | 'thinking' | 'excited' | 'panic' | 'celebrating'>('thinking');

    const total = sessionIndices.length;
    const questionIndex = sessionIndices[currentQuestion];
    const question = quizData[questionIndex];
    const progress = (currentQuestion / total) * 100;
    const accuracy = currentQuestion > 0 ? Math.round((score / currentQuestion) * 100) : 0;

    useEffect(() => {
        // Reset timer when question changes
        setTimeRemaining(QUESTION_TIME);
        // setMascotMood('thinking');
        const timer = setInterval(() => {
            setTimeRemaining((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    if (!answered) {
                        handleTimeout();
                    }
                    return 0;
                }
                // Show panic when time is running out
                if (prev <= 3 && prev > 1) {
                    // setMascotMood('panic');
                    soundPlayer.playTick();
                } else if (prev > 3 && prev <= 7) {
                    //setMascotMood('thinking');
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [currentQuestion, answered]);

    const handleTimeout = () => {
        if (answered) return;
        // Show timeout emoji and reset streak
        setStreak(0);
        setEmojiType('timeout');
        setShowEmoji(true);
        setTimeout(() => setShowEmoji(false), 1000);
        //setMascotMood('sad');
        // When timeout, just move to next question without showing answer
        handleNext();
    };

    const handleSelectAnswer = (index: number) => {
        if (answered) return;

        setSelectedAnswer(index);
        setAnswered(true);

        // Update session answers
        const newAnswers = [...sessionAnswers];
        newAnswers[currentQuestion] = index;
        setSessionAnswers(newAnswers);

        const isCorrect = index === question.correct;

        // Update score and streak if correct
        if (isCorrect) {
            setScore((prev) => prev + 1);
            setStreak((prev) => {
                const newStreak = prev + 1;
                // Trigger special effects for streak milestones
                if (newStreak >= 5) {
                    setConfettiType('streak');
                    setShowConfetti(true);
                    setTimeout(() => setShowConfetti(false), 100);
                    soundPlayer.playStreak();
                    //setMascotMood('celebrating');
                } else {
                    setConfettiType('correct');
                    setShowConfetti(true);
                    setTimeout(() => setShowConfetti(false), 100);
                    soundPlayer.playCorrect();
                    // setMascotMood('happy');
                }
                return newStreak;
            });
            setEmojiType(streak >= 4 ? 'streak' : 'correct');
            setShowEmoji(true);
            setTimeout(() => setShowEmoji(false), 1000);
        } else {
            // Wrong answer - reset streak
            setStreak(0);
            setConfettiType('wrong');
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 100);
            soundPlayer.playWrong();
            //setMascotMood('sad');
            setEmojiType('wrong');
            setShowEmoji(true);
            setTimeout(() => setShowEmoji(false), 1000);
        }

        // Auto-advance to next question after showing feedback
        setTimeout(() => {
            handleNext();
        }, 1500);
    };

    const handleNext = () => {
        if (currentQuestion + 1 < total) {
            setCurrentQuestion((prev) => prev + 1);
            setSelectedAnswer(null);
            setAnswered(false);
            // setMascotMood('thinking');
        } else {
            // Quiz complete!
            setConfettiType('complete');
            setShowConfetti(true);
            soundPlayer.playComplete();
            //setMascotMood('celebrating');
            onFinish(score + (selectedAnswer === question.correct ? 1 : 0), sessionAnswers);
        }
    };

    return (
        <div>
            {/* Gamification Components */}
            <Confetti trigger={showConfetti} type={confettiType} />
            <EmojiReaction type={emojiType} trigger={showEmoji} />
            <StreakCounter streak={streak} />

            <div className="header">
                <h1>AdTech Quest</h1>
            </div>

            <div className="stats-bar">
                <div className="stat">
                    <div className="stat-label">Question</div>
                    <div className="stat-value">{currentQuestion + 1}/{total}</div>
                </div>
                <div className="stat">
                    <div className="stat-label">Score</div>
                    <div className="stat-value">{score}</div>
                </div>
                <div className="stat">
                    <div className="stat-label">Accuracy</div>
                    <div className="stat-value">{accuracy}%</div>
                </div>
                <div className="stat">
                    <div className="stat-label">Time</div>
                    <div className="stat-value">{timeRemaining}s</div>
                </div>
            </div>

            <div className="progress-container">
                <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>

            <div className="question-card">
                <div className="question-number">Question {currentQuestion + 1}</div>
                <div className="question-text">{question.question}</div>

                <div className="options">
                    {question.options.map((option, index) => {
                        const letter = String.fromCharCode(65 + index);
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === question.correct;
                        const classes = ['option'];

                        if (isSelected) classes.push('selected');
                        if (answered) {
                            classes.push('disabled');
                            // Only show feedback if user actually selected an answer (not timeout)
                            if (selectedAnswer !== null) {
                                // Show correct answer in green
                                if (isCorrect) {
                                    classes.push('correct');
                                }
                                // Show selected wrong answer in red
                                if (isSelected && !isCorrect) {
                                    classes.push('incorrect');
                                }
                            }
                        }

                        return (
                            <div
                                key={index}
                                className={classes.join(' ')}
                                onClick={() => handleSelectAnswer(index)}
                            >
                                <div className="option-letter">{letter}</div>
                                <div className="option-text">{option}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default QuizScreen;
