import { useEffect, useState } from 'react';
import './QuizMascot.css';

interface QuizMascotProps {
    mood: 'happy' | 'sad' | 'thinking' | 'excited' | 'panic' | 'celebrating';
}

const QuizMascot = ({ mood }: QuizMascotProps) => {
    const [bounce, setBounce] = useState(false);

    useEffect(() => {
        if (mood === 'happy' || mood === 'celebrating' || mood === 'excited') {
            setBounce(true);
            const timer = setTimeout(() => setBounce(false), 1000);
            return () => clearTimeout(timer);
        }
    }, [mood]);

    const expressions = {
        happy: { emoji: '😊', message: 'Great job! 🎉' },
        sad: { emoji: '😔', message: 'Keep trying! 💪' },
        thinking: { emoji: '🤔', message: 'Think wisely...' },
        excited: { emoji: '🤩', message: "Let's go! 🚀" },
        panic: { emoji: '😰', message: 'Hurry up! ⏰' },
        celebrating: { emoji: '🎉', message: 'Amazing! 🏆' }
    };

    const expression = expressions[mood];

    return (
        <div className={`quiz-mascot ${bounce ? 'bounce' : ''} ${mood}`}>
            {/* Mascot body */}
            <div className="mascot-container">
                {/* Special effects */}
                {mood === 'celebrating' && (
                    <>
                        <div className="sparkle sparkle-1">✨</div>
                        <div className="sparkle sparkle-2">⭐</div>
                        <div className="sparkle sparkle-3">💫</div>
                    </>
                )}
                {mood === 'sad' && <div className="rain-cloud">☁️💧</div>}
                {mood === 'thinking' && <div className="thought-bubble">💭</div>}
                {mood === 'panic' && (
                    <>
                        <div className="sweat">💦</div>
                        <div className="sweat sweat-2">💦</div>
                    </>
                )}

                {/* Mascot character */}
                <div className="mascot-body">
                    <div className="mascot-face">
                        <div className="mascot-emoji">{expression.emoji}</div>
                    </div>
                    <div className="mascot-message">
                        {expression.message}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizMascot;
