import { useEffect, useState } from 'react';
import { animated, useSpring } from '@react-spring/web';

interface FloatingEmojiProps {
    emoji: string;
    trigger: boolean;
    onComplete?: () => void;
}

const FloatingEmoji = ({ emoji, trigger, onComplete }: FloatingEmojiProps) => {
    const [show, setShow] = useState(false);

    const springProps = useSpring({
        from: {
            opacity: 0,
            transform: 'translateY(0px) scale(0.5) rotate(0deg)'
        },
        to: show ? {
            opacity: 1,
            transform: 'translateY(-150px) scale(1.5) rotate(360deg)'
        } : {
            opacity: 0,
            transform: 'translateY(0px) scale(0.5) rotate(0deg)'
        },
        config: { tension: 200, friction: 20 },
        onRest: () => {
            if (show) {
                setTimeout(() => {
                    setShow(false);
                    onComplete?.();
                }, 500);
            }
        }
    });

    useEffect(() => {
        if (trigger) {
            setShow(true);
        }
    }, [trigger]);

    if (!show && !trigger) return null;

    return (
        <animated.div
            style={{
                ...springProps,
                position: 'fixed',
                left: '50%',
                top: '50%',
                fontSize: '4rem',
                zIndex: 9999,
                pointerEvents: 'none',
                marginLeft: '-2rem',
            }}
        >
            {emoji}
        </animated.div>
    );
};

interface EmojiReactionProps {
    type: 'correct' | 'wrong' | 'timeout' | 'streak';
    trigger: boolean;
}

export const EmojiReaction = ({ type, trigger }: EmojiReactionProps) => {
    const [currentEmoji, setCurrentEmoji] = useState('');
    const [key, setKey] = useState(0);

    const emojiMap = {
        correct: ['🎉', '⭐', '💯', '🏆', '✨', '🎊'],
        wrong: ['😅', '💪', '🤔', '📚', '💡'],
        timeout: ['⏱️', '💨', '⚡', '🏃'],
        streak: ['🔥', '🚀', '💥', '⚡', '👑']
    };

    useEffect(() => {
        if (trigger) {
            const emojis = emojiMap[type];
            const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
            setCurrentEmoji(randomEmoji);
            setKey(prev => prev + 1);
        }
    }, [trigger, type]);

    return (
        <FloatingEmoji
            key={key}
            emoji={currentEmoji}
            trigger={trigger}
        />
    );
};

export default FloatingEmoji;
