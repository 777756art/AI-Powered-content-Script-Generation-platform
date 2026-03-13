import { useState, useCallback, useRef, useEffect } from 'react';

export function useTextToSpeech() {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [supported, setSupported] = useState(false);
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

    useEffect(() => {
        if ('speechSynthesis' in window) {
            setSupported(true);
        }
    }, []);

    const speak = useCallback((text: string, emotion: string = 'neutral') => {
        if (!supported) return;

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utteranceRef.current = utterance;

        // Dynamic voice settings based on emotion
        // Emotions in the app: sad, inspirational, angry, funny, nostalgic, goosebumps
        switch (emotion.toLowerCase()) {
            case 'sad':
                utterance.rate = 0.8;
                utterance.pitch = 0.8;
                break;
            case 'angry':
                utterance.rate = 1.2;
                utterance.pitch = 0.7;
                break;
            case 'funny':
                utterance.rate = 1.1;
                utterance.pitch = 1.2;
                break;
            case 'inspirational':
                utterance.rate = 0.95;
                utterance.pitch = 1.05;
                break;
            case 'goosebumps':
                utterance.rate = 0.9;
                utterance.pitch = 0.9;
                break;
            case 'nostalgic':
                utterance.rate = 0.85;
                utterance.pitch = 0.95;
                break;
            default:
                utterance.rate = 1.0;
                utterance.pitch = 1.0;
        }

        // Try to find a better voice if available
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Premium'));
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
            setIsSpeaking(false);
            setIsPaused(false);
        };
        utterance.onerror = () => {
            setIsSpeaking(false);
            setIsPaused(false);
        };

        window.speechSynthesis.speak(utterance);
    }, [supported]);

    const stop = useCallback(() => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        setIsPaused(false);
    }, []);

    const pause = useCallback(() => {
        window.speechSynthesis.pause();
        setIsPaused(true);
    }, []);

    const resume = useCallback(() => {
        window.speechSynthesis.resume();
        setIsPaused(false);
    }, []);

    return {
        supported,
        isSpeaking,
        isPaused,
        speak,
        stop,
        pause,
        resume
    };
}
