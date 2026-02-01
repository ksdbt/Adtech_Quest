import './StreakCounter.css';

interface StreakCounterProps {
    streak: number;
}

const StreakCounter = ({ streak }: StreakCounterProps) => {
    if (streak < 2) return null;

    const getStreakLevel = () => {
        if (streak >= 10) return { level: 'legendary', emoji: '👑', color: '#8b5cf6' };
        if (streak >= 7) return { level: 'insane', emoji: '🔥🔥🔥', color: '#ef4444' };
        if (streak >= 5) return { level: 'hot', emoji: '🔥🔥', color: '#f97316' };
        if (streak >= 3) return { level: 'warming', emoji: '🔥', color: '#fbbf24' };
        return { level: 'started', emoji: '⚡', color: '#3b82f6' };
    };

    const { level, emoji, color } = getStreakLevel();

    const getMessage = () => {
        if (streak >= 10) return "LEGENDARY!";
        if (streak >= 7) return "UNSTOPPABLE!";
        if (streak >= 5) return "ON FIRE!";
        if (streak >= 3) return "HEATING UP!";
        return "NICE STREAK!";
    };

    return (
        <div className="streak-counter-container">
            <div className={`streak-counter streak-${level}`} style={{ borderColor: color }}>
                <div className="streak-emoji">{emoji}</div>
                <div className="streak-info">
                    <div className="streak-number" style={{ color }}>
                        {streak}
                    </div>
                    <div className="streak-label">Streak</div>
                </div>
                <div className="streak-message" style={{ color }}>
                    {getMessage()}
                </div>
            </div>
            {streak >= 5 && (
                <div className="streak-particles">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className={`particle particle-${i + 1}`} style={{ color }}>
                            {emoji.charAt(0)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StreakCounter;
