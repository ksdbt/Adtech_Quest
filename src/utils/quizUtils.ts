import { quizData, TOTAL_PER_QUIZ, LOCAL_USED_KEY } from '../data/quizData';

// Fisher-Yates shuffle
export function shuffleArray<T>(arr: T[]): void {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

// Build session indices for non-repeating questions
export function buildSessionIndices(): number[] {
    const all = quizData.map((_, i) => i);
    let used: number[] = [];

    try {
        const stored = localStorage.getItem(LOCAL_USED_KEY);
        used = stored ? JSON.parse(stored) : [];
        if (!Array.isArray(used)) used = [];
    } catch (e) {
        used = [];
    }

    // Available indices not used yet
    let available = all.filter(i => !used.includes(i));

    // If not enough available, reset used and make all available
    if (available.length < TOTAL_PER_QUIZ) {
        used = [];
        available = all.slice();
    }

    // Shuffle available
    shuffleArray(available);

    // Pick first N
    const pick = available.slice(0, Math.min(TOTAL_PER_QUIZ, available.length));

    // Update used and write back to localStorage
    const newUsed = used.concat(pick);
    const uniqueUsed = Array.from(new Set(newUsed));

    if (uniqueUsed.length >= all.length) {
        localStorage.setItem(LOCAL_USED_KEY, JSON.stringify([]));
    } else {
        localStorage.setItem(LOCAL_USED_KEY, JSON.stringify(uniqueUsed));
    }

    return pick;
}
