import { useEffect, useRef } from 'react';

interface AudioWaveformProps {
    isRecording: boolean;
    isActive: boolean;
    color?: string;
}

export function AudioWaveform({ isRecording, isActive, color = '#a855f7' }: AudioWaveformProps) {
    const barsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        if (!isActive || !isRecording) return;

        let animationFrameId: number;

        const animate = () => {
            barsRef.current.forEach((bar) => {
                if (bar) {
                    const height = Math.random() * 100;
                    bar.style.height = `${Math.max(10, height)}%`;
                }
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isActive, isRecording]);

    return (
        <div className="flex items-center justify-center gap-1 h-12 px-4 w-full">
            {[...Array(12)].map((_, i) => (
                <div
                    key={i}
                    ref={el => { if (el) barsRef.current[i] = el; }}
                    className="w-1 rounded-full transition-all duration-75"
                    style={{
                        height: '20%',
                        backgroundColor: color,
                        opacity: isActive ? 1 : 0.3
                    }}
                />
            ))}
        </div>
    );
}
