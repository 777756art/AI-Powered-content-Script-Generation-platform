import { useEffect, useState } from 'react';
import { Flame, TrendingUp } from 'lucide-react';

interface ViralScoreMeterProps {
    score: number;
}

export function ViralScoreMeter({ score }: ViralScoreMeterProps) {
    const [animatedScore, setAnimatedScore] = useState(0);

    useEffect(() => {
        // Reset and animate score
        setAnimatedScore(0);
        const duration = 1500; // ms
        const steps = 60;
        const stepTime = duration / steps;
        const increment = score / steps;

        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= score) {
                setAnimatedScore(score);
                clearInterval(timer);
            } else {
                setAnimatedScore(Math.floor(current));
            }
        }, stepTime);

        return () => clearInterval(timer);
    }, [score]);

    // Determine color based on score
    let colorClass = 'text-green-600';
    let gradientClass = 'from-green-50 to-emerald-50';
    let strokeClass = 'stroke-green-500';
    let message = 'Viral Masterpiece! 🔥';

    if (score < 50) {
        colorClass = 'text-orange-600';
        gradientClass = 'from-amber-50 to-orange-50';
        strokeClass = 'stroke-amber-500';
        message = 'Needs More Hook! 🤔';
    } else if (score < 80) {
        colorClass = 'text-purple-600';
        gradientClass = 'from-purple-50 to-pink-50';
        strokeClass = 'stroke-purple-500';
        message = 'High Potential! 🚀';
    }

    // Calculate SVG circle properties
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

    return (
        <div className={`p-4 rounded-xl border border-slate-200 bg-gradient-to-r ${gradientClass} flex items-center gap-6 shadow-sm`}>
            {/* Circular Progress */}
            <div className="relative w-24 h-24 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                    {/* Background circle */}
                    <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-slate-100"
                    />
                    {/* Foreground circle */}
                    <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className={`${strokeClass} transition-all duration-300 ease-out`}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-2xl font-bold ${colorClass}`}>
                        {animatedScore}
                    </span>
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                        Score
                    </span>
                </div>
            </div>

            {/* Info Section */}
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className={`h-5 w-5 ${colorClass}`} />
                    <h3 className="text-lg font-bold text-slate-900">Viral Potential</h3>
                </div>
                <p className="text-sm font-medium text-slate-700 mb-2">{message}</p>
                <ul className="space-y-1">
                    <li className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Flame className="h-3 w-3 text-red-500" />
                        Scores 85+ are proven to trend on Reels/Shorts
                    </li>
                    <li className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Flame className="h-3 w-3 text-red-500" />
                        High emotion & strong hooks increase virality
                    </li>
                </ul>
            </div>
        </div>
    );
}
