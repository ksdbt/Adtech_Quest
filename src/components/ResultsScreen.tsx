import { quizData } from '../data/quizData';

interface ResultsScreenProps {
    score: number;
    sessionIndices: number[];
    sessionAnswers: (number | null)[];
    onRestart: () => void;
}

const ResultsScreen = ({ score, sessionIndices, sessionAnswers, onRestart }: ResultsScreenProps) => {
    const total = sessionIndices.length;
    const percentage = Math.round((score / total) * 100);

    let message = '';
    if (percentage === 100) {
        message = '🏆 Perfect Score! You are an AdTech Master!';
    } else if (percentage >= 80) {
        message = '🌟 Excellent! You have strong AdTech knowledge!';
    } else if (percentage >= 60) {
        message = '👍 Good job! Keep learning about AdTech!';
    } else if (percentage >= 40) {
        message = '📚 Not bad! Time to dive deeper into AdTech!';
    } else {
        message = '💪 Keep going! Practice makes perfect!';
    }

    return (
        <div className="results">
            <div className="results-title">Quest Complete!</div>
            <div className="results-score">{score}/{total}</div>
            <div className="results-message">{message}</div>

            <div className="results-stats">
                <div className="result-stat">
                    <div className="result-stat-value">{score}</div>
                    <div className="result-stat-label">Correct Answers</div>
                </div>
                <div className="result-stat">
                    <div className="result-stat-value">{percentage}%</div>
                    <div className="result-stat-label">Accuracy</div>
                </div>
                <div className="result-stat">
                    <div className="result-stat-value">{total}</div>
                    <div className="result-stat-label">Total Questions</div>
                </div>
            </div>

            {/* Review Section */}
            <div className="review-container">
                {sessionIndices.map((qIdx, i) => {
                    const q = quizData[qIdx];
                    const userAnswer = sessionAnswers[i];

                    return (
                        <div key={i} className="review-item">
                            <div className="question-text" style={{ marginBottom: '12px' }}>
                                {i + 1}. {q.question}
                            </div>

                            <div className="review-options">
                                {q.options.map((optText, j) => {
                                    const letter = String.fromCharCode(65 + j);
                                    const isCorrect = j === q.correct;
                                    const isUserAnswer = j === userAnswer;

                                    let className = 'review-option';
                                    if (isCorrect) className += ' correct';
                                    else if (isUserAnswer && !isCorrect) className += ' incorrect';

                                    return (
                                        <div key={j} className={className}>
                                            <div className="option-letter">{letter}</div>
                                            <div className="option-text">{optText}</div>
                                            <div className="review-tag">
                                                {isCorrect && 'Correct'}
                                                {isUserAnswer && !isCorrect && 'Your answer'}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="explanation">
                                <strong>Explanation:</strong> {q.explanation}
                            </div>
                        </div>
                    );
                })}
            </div>

            <button className="btn" onClick={onRestart}>
                <span>🔄 Restart Quest</span>
            </button>
        </div>
    );
};

export default ResultsScreen;

