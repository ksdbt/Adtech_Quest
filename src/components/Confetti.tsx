import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiProps {
    trigger: boolean;
    type?: 'correct' | 'wrong' | 'complete' | 'streak';
}

const Confetti = ({ trigger, type = 'correct' }: ConfettiProps) => {
    useEffect(() => {
        if (!trigger) return;

        const colors = {
            correct: ['#10b981', '#3b82f6', '#ec4899', '#f59e0b'],
            wrong: ['#94a3b8', '#cbd5e1'],
            complete: ['#fbbf24', '#f59e0b', '#ec4899', '#8b5cf6'],
            streak: ['#ef4444', '#f97316', '#fbbf24']
        };

        const settings = {
            correct: {
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            },
            wrong: {
                particleCount: 30,
                spread: 40,
                origin: { y: 0.7 },
                gravity: 0.5
            },
            complete: {
                particleCount: 200,
                spread: 160,
                origin: { y: 0.5 },
                startVelocity: 45
            },
            streak: {
                particleCount: 150,
                spread: 90,
                origin: { y: 0.4 },
                startVelocity: 55,
                shapes: ['star' as const]
            }
        };

        const config = settings[type];

        confetti({
            ...config,
            colors: colors[type],
            scalar: type === 'complete' ? 1.2 : 1,
            ticks: type === 'complete' ? 300 : 200,
        });

        // Extra burst for complete
        if (type === 'complete') {
            setTimeout(() => {
                confetti({
                    particleCount: 100,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: colors[type]
                });
                confetti({
                    particleCount: 100,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: colors[type]
                });
            }, 200);
        }

        // Fireworks for streak
        if (type === 'streak') {
            const duration = 3000;
            const end = Date.now() + duration;

            const frame = () => {
                confetti({
                    particleCount: 2,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: colors[type]
                });
                confetti({
                    particleCount: 2,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: colors[type]
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            };
            frame();
        }
    }, [trigger, type]);

    return null;
};

export default Confetti;
