import { useState, useEffect } from 'react';
import { Mic, Play, Download, Settings, Volume2, Sparkles, Wand2, Music } from 'lucide-react';
import { AudioWaveform } from '../components/AudioWaveform';

export function VoiceoverPage() {
    const [isProcessing, setIsProcessing] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [selectedVoice, setSelectedVoice] = useState('Deep & Cinematic');
    const [script, setScript] = useState('');
    const [audioGenerated, setAudioGenerated] = useState(false);

    const voices = [
        { name: 'Deep & Cinematic', desc: 'Perfect for movie trailers and mass scenes', icon: '🎬' },
        { name: 'Energetic Sports', desc: 'High-octane commentary style for sports lovers', icon: '🏏' },
        { name: 'Emotional Storyteller', desc: 'Soft and soulful for life and sad scripts', icon: '❤️' },
        { name: 'Casual Friend', desc: 'Natural Thanglish conversational tone', icon: '👋' }
    ];

    const handleGenerate = () => {
        setIsProcessing(true);
        setAudioGenerated(false);
        // Simulate AI generation
        setTimeout(() => {
            setIsProcessing(false);
            setAudioGenerated(true);
        }, 2500);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Controls */}
                <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
                    <div>
                        <h1 className="text-4xl font-extrabold text-white mb-2 flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl">
                                <Mic className="h-8 w-8 text-white" />
                            </div>
                            AI Voiceover Studio
                        </h1>
                        <p className="text-slate-400 text-lg">Convert your emotional scripts into studio-quality AI voices.</p>
                    </div>

                    {/* Script Input */}
                    <div className="space-y-4">
                        <label className="block text-sm font-semibold text-slate-200">
                            Your Script
                        </label>
                        <textarea
                            value={script}
                            onChange={(e) => setScript(e.target.value)}
                            placeholder="Paste your generated script here..."
                            className="w-full h-48 p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all resize-none text-lg"
                        />
                    </div>

                    {/* Voice Selection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {voices.map((voice) => (
                            <button
                                key={voice.name}
                                onClick={() => setSelectedVoice(voice.name)}
                                className={`p-4 rounded-xl border-2 text-left transition-all ${selectedVoice === voice.name
                                    ? 'border-purple-500 bg-purple-500/10'
                                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                                    }`}
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-2xl">{voice.icon}</span>
                                    <span className="font-bold text-white">{voice.name}</span>
                                </div>
                                <p className="text-xs text-slate-400">{voice.desc}</p>
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={!script || isProcessing}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-white font-bold text-lg shadow-xl shadow-purple-500/20 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3"
                    >
                        {isProcessing ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Processing Audio...
                            </>
                        ) : (
                            <>
                                <Wand2 className="h-5 w-5" />
                                Generate AI Voiceover
                            </>
                        )}
                    </button>
                </div>

                {/* Right: Studio Preview */}
                <div className="w-full lg:w-96 space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 delay-200">
                    <div className="rounded-3xl bg-slate-800/50 border border-slate-700 p-8 flex flex-col items-center text-center">
                        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-all ${isProcessing || isPlaying ? 'bg-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.5)] animate-pulse' : 'bg-slate-700'}`}>
                            <Volume2 className="h-10 w-10 text-white" />
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2">Studio Preview</h3>
                        <p className="text-sm text-slate-400 mb-8">
                            {audioGenerated ? 'Audio generated successfully!' : 'Select a voice and click generate to start.'}
                        </p>

                        {/* Waveform Visualization */}
                        <div className="w-full h-32 bg-slate-900 rounded-2xl border border-slate-700 flex items-center justify-center mb-8 relative overflow-hidden">
                            <AudioWaveform isRecording={isPlaying} isActive={audioGenerated || isProcessing} />
                            {isProcessing && (
                                <div className="absolute inset-0 bg-slate-900/80 flex flex-col items-center justify-center">
                                    <Sparkles className="h-6 w-6 text-purple-400 animate-bounce mb-2" />
                                    <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">Enhancing Audio</span>
                                </div>
                            )}
                        </div>

                        {/* Playback Controls */}
                        <div className="flex items-center gap-4 w-full">
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                disabled={!audioGenerated}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${audioGenerated ? 'bg-white text-slate-900 hover:bg-slate-200' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
                            >
                                <Play className={`h-4 w-4 ${isPlaying ? 'fill-current' : ''}`} />
                                {isPlaying ? 'Stop' : 'Play'}
                            </button>
                            <button
                                disabled={!audioGenerated}
                                className={`p-3 rounded-xl transition-all ${audioGenerated ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
                            >
                                <Download className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    {/* Features Card */}
                    <div className="rounded-3xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-purple-500/20 p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Music className="h-4 w-4 text-purple-400" />
                            <span className="text-sm font-bold text-white uppercase tracking-wider">Pro Features</span>
                        </div>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-slate-300">
                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                Background Music Integration
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-300">
                                <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                                4K Lossless Audio Export
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-300">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                Unlimited Generation
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
