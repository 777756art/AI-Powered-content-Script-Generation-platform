import { Play, Square, Trash2, Download, Mic, Pause } from 'lucide-react';
import { useAudioRecorder } from '../hooks/useAudioRecorder';
import { AudioWaveform } from './AudioWaveform';

export function VoicePractice() {
    const {
        isRecording,
        isPaused,
        recordingTime,
        audioUrl,
        startRecording,
        stopRecording,
        pauseRecording,
        resumeRecording,
        clearRecording
    } = useAudioRecorder();

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const downloadAudio = () => {
        if (!audioUrl) return;
        const a = document.createElement('a');
        a.href = audioUrl;
        a.download = `voice-practice-${Date.now()}.webm`;
        a.click();
    };

    return (
        <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${isRecording ? 'bg-red-50 text-red-600 animate-pulse border border-red-100' : 'bg-purple-50 text-purple-600 border border-purple-100'}`}>
                        <Mic className="h-4 w-4" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-slate-900">Voice Practice</h4>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">Record & Rehearse</p>
                    </div>
                </div>
                {isRecording && (
                    <div className="text-sm font-mono font-bold text-red-600">
                        {formatTime(recordingTime)}
                    </div>
                )}
            </div>

            <AudioWaveform isRecording={isRecording} isActive={isRecording || !!audioUrl} />

            <div className="flex items-center justify-center gap-3">
                {!audioUrl ? (
                    <>
                        <button
                            onClick={isRecording ? stopRecording : startRecording}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${isRecording
                                ? 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-200'
                                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-200'
                                }`}
                        >
                            {isRecording ? (
                                <>
                                    <Square className="h-4 w-4 fill-current" />
                                    Stop
                                </>
                            ) : (
                                <>
                                    <Mic className="h-4 w-4" />
                                    Record
                                </>
                            )}
                        </button>
                        {isRecording && (
                            <button
                                onClick={isPaused ? resumeRecording : pauseRecording}
                                className="p-2.5 rounded-xl bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
                            >
                                {isPaused ? <Play className="h-5 w-5 fill-current" /> : <Pause className="h-5 w-5 fill-current" />}
                            </button>
                        )}
                    </>
                ) : (
                    <div className="flex items-center gap-2 w-full">
                        <audio src={audioUrl} controls className="h-10 flex-1 accent-purple-600" />
                        <button
                            onClick={downloadAudio}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 text-green-600 hover:bg-slate-50 transition-colors"
                            title="Download"
                        >
                            <Download className="h-5 w-5" />
                        </button>
                        <button
                            onClick={clearRecording}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 text-red-600 hover:bg-slate-50 transition-colors"
                            title="Delete"
                        >
                            <Trash2 className="h-5 w-5" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
