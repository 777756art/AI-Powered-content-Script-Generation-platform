import { useState } from 'react';
import { Teleprompter } from '../components/Teleprompter';
import { Tv, Sparkles, Wand2, History as HistoryIcon, PlayCircle } from 'lucide-react';

export function TeleprompterPage() {
    const [script, setScript] = useState('');
    const [showPrompter, setShowPrompter] = useState(false);

    const sampleScripts = [
        { title: 'Inspirational Movie Hook', text: 'Have you ever wondered what makes a hero? (Pause) It isn\'t the powers. It isn\'t the fame. It\'s the choice to stand up when everyone else stays down.' },
        { title: 'Cricket Commentary', text: 'Final ball of the innings! India needs 6 runs to win. The bowler runs in, the crowd is on its feet... (Pause) AND IT\'S OVER THE FENCE! WHAT A FINISH!' },
        { title: 'Reality Check Story', text: 'Life isn\'t about the destination. It\'s about the people we meet and the memories we create. Don\'t wait for the perfect moment.' }
    ];

    if (showPrompter) {
        return <Teleprompter script={script} onClose={() => setShowPrompter(false)} />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Setup */}
                <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
                    <div>
                        <h1 className="text-4xl font-extrabold text-white mb-2 flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl">
                                <Tv className="h-8 w-8 text-white" />
                            </div>
                            Pro Teleprompter
                        </h1>
                        <p className="text-slate-400 text-lg">Record like a pro with our integrated recording studio and prompter.</p>
                    </div>

                    {/* Script Input */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <label className="block text-sm font-semibold text-slate-200">
                                Script to Read
                            </label>
                            <span className="text-xs text-slate-500">Auto-saves as you type</span>
                        </div>
                        <textarea
                            value={script}
                            onChange={(e) => setScript(e.target.value)}
                            placeholder="Type or paste your script here..."
                            className="w-full h-64 p-6 rounded-2xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 transition-all resize-none text-xl leading-relaxed"
                        />
                    </div>

                    <button
                        onClick={() => setShowPrompter(true)}
                        disabled={!script}
                        className="w-full py-5 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold text-xl shadow-xl shadow-red-500/20 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3"
                    >
                        <PlayCircle className="h-6 w-6" />
                        Start Recording Session
                    </button>
                </div>

                {/* Right: Quick Tools */}
                <div className="w-full lg:w-96 space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 delay-200">
                    {/* Templates */}
                    <div className="rounded-3xl bg-slate-800/50 border border-slate-700 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <HistoryIcon className="h-5 w-5 text-red-500" />
                            <h3 className="text-lg font-bold text-white">Recent Scripts</h3>
                        </div>
                        <div className="space-y-3">
                            {sampleScripts.map((s, i) => (
                                <button
                                    key={i}
                                    onClick={() => setScript(s.text)}
                                    className="w-full p-4 rounded-xl bg-slate-900/50 border border-slate-700 text-left hover:border-red-500/50 hover:bg-slate-800 transition-all group"
                                >
                                    <span className="block text-sm font-bold text-slate-200 group-hover:text-red-400 mb-1">{s.title}</span>
                                    <p className="text-xs text-slate-500 line-clamp-1">{s.text}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Features Card */}
                    <div className="rounded-3xl bg-gradient-to-br from-red-500/10 to-pink-500/10 border border-red-500/20 p-8 text-center">
                        <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="h-8 w-8 text-red-400" />
                        </div>
                        <h4 className="text-white font-bold mb-2">Recording Enabled</h4>
                        <p className="text-xs text-slate-400 mb-6">Use your webcam and microphone to record while reading the prompter.</p>

                        <div className="flex flex-wrap gap-2 justify-center">
                            <span className="px-3 py-1 rounded-full bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700">Webcam Support</span>
                            <span className="px-3 py-1 rounded-full bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700">Audio Only Mode</span>
                            <span className="px-3 py-1 rounded-full bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700">Mirror Mode</span>
                            <span className="px-3 py-1 rounded-full bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700">HD Download</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
