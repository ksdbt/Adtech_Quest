import { buildSessionIndices } from '../utils/quizUtils';

interface StartScreenProps {
    onStart: (indices: number[]) => void;
}

const StartScreen = ({ onStart }: StartScreenProps) => {
    const handleStart = () => {
        const indices = buildSessionIndices();
        onStart(indices);
    };

    return (
        <div className="start-screen">
            <div className="header">
                <h1>AdTech Quest</h1>
                <p className="subtitle">Journey Through the Programmatic Universe</p>
            </div>

            <div className="start-description">
                Welcome to an immersive journey through the AdTech ecosystem! Test your knowledge of advertising technology, from DSPs and SSPs to attribution models and data management. Are you ready to become an AdTech master?
            </div>

            <div className="start-features">
                <div className="feature">
                    <div className="feature-icon">🎯</div>
                    <div className="feature-title">10 Challenging Questions</div>
                    <div className="feature-text">Dive deep into AdTech concepts from the comprehensive AdTech Book</div>
                </div>
                <div className="feature">
                    <div className="feature-icon">⚡</div>
                    <div className="feature-title">Interactive Experience</div>
                    <div className="feature-text">Engaging animations and smooth transitions throughout your journey</div>
                </div>
                <div className="feature">
                    <div className="feature-icon">📊</div>
                    <div className="feature-title">Learn as You Go</div>
                    <div className="feature-text">Detailed explanations for every question to enhance your knowledge</div>
                </div>
            </div>

            <button className="btn" onClick={handleStart}>
                <span>🚀 Begin Quest</span>
            </button>
        </div>
    );
};

export default StartScreen;
