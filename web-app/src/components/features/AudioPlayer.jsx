import { useState, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

export default function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioCtx, setAudioCtx] = useState(null);

    useEffect(() => {
        // Initialize AudioContext on user interaction
        const initAudio = () => {
            if (!audioCtx) {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                setAudioCtx(ctx);
            }
        };

        window.addEventListener('click', initAudio, { once: true });
        return () => window.removeEventListener('click', initAudio);
    }, [audioCtx]);

    const playChimes = () => {
        if (!audioCtx) return;

        // Resume context if suspended (browser autoplay policy)
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const now = audioCtx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 (C Major Chord)

        notes.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);

            // Envelope
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.1, now + 0.05 + i * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 2 + i * 0.1);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(now + i * 0.15);
            osc.stop(now + i * 0.15 + 2);
        });
    };

    const toggleMusic = () => {
        setIsPlaying(!isPlaying);
        // Simple toggle logic - in a real app, you'd loop a background track
        // Here we just play the chimes as a "Music On" feedback
        if (!isPlaying) {
            playChimes();
            // Optional: Set up an interval for ambient sounds
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-40">
            <button
                onClick={toggleMusic}
                className={`p-4 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 transform hover:scale-110 ${isPlaying
                        ? 'bg-indigo-600 text-white shadow-indigo-500/30'
                        : 'bg-white/80 text-gray-700 hover:bg-white'
                    }`}
                aria-label="Toggle music"
            >
                {isPlaying ? <Volume2 size={24} className="animate-pulse" /> : <VolumeX size={24} />}
            </button>
        </div>
    );
}
