import { useEffect } from 'react';

// Simple sound effects using Web Audio API
class SoundPlayer {

    constructor() {
        // Sounds disabled
    }

    setEnabled(_enabled: boolean) {
    }

    playCorrect() { }
    playWrong() { }
    playTick() { }
    playStreak() { }
    playComplete() { }
}

export const soundPlayer = new SoundPlayer();

interface SoundEffectsProps {
    enabled?: boolean;
}

const SoundEffects = ({ enabled = true }: SoundEffectsProps) => {
    useEffect(() => {
        soundPlayer.setEnabled(enabled);
    }, [enabled]);

    return null;
};

export default SoundEffects;
