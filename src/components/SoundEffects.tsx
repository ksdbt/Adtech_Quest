import { useEffect } from 'react';

// Simple sound effects using Web Audio API
class SoundPlayer {
    private enabled: boolean = false;

    constructor() {
        // Sounds disabled
    }

    setEnabled(enabled: boolean) {
        this.enabled = false;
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
