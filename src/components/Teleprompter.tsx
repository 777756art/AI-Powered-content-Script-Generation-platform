import { useState, useEffect, useRef } from 'react';
import { Play, Pause, X, FlipHorizontal, Video, VideoOff, Download, Circle, Mic, MicOff } from 'lucide-react';
import { AudioWaveform } from './AudioWaveform';

interface TeleprompterProps {
    script: string;
    onClose: () => void;
}

export function Teleprompter({ script, onClose }: TeleprompterProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1.5);
    const [fontSize, setFontSize] = useState(64);
    const [mirrored, setMirrored] = useState(false);
    const [countdown, setCountdown] = useState<number | null>(null);

    // Webcam & Recording states
    const [isWebcamActive, setIsWebcamActive] = useState(false);
    const [isAudioOnly, setIsAudioOnly] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
    const [recordingType, setRecordingType] = useState<'video' | 'audio'>('video');

    const contentRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    // Handle start countdown
    const handlePlayPause = () => {
        if (isPlaying) {
            setIsPlaying(false);
            setCountdown(null);
        } else {
            setCountdown(3);
        }
    };

    // Countdown logic
    useEffect(() => {
        if (countdown === null) return;

        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setIsPlaying(true);
            setCountdown(null);
        }
    }, [countdown]);

    // Auto-scroll loop
    useEffect(() => {
        if (!isPlaying || !contentRef.current) return;

        let animationFrameId: number;
        let lastTime = performance.now();

        const scroll = (time: number) => {
            const delta = time - lastTime;
            lastTime = time;

            if (contentRef.current) {
                // Pixel scroll per frame based on speed setting
                contentRef.current.scrollTop += (speed * delta) / 16;
            }

            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isPlaying, speed]);

    // Prevent background scrolling while modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
            // Cleanup webcam on close
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const toggleWebcam = async () => {
        if (isWebcamActive) {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
                streamRef.current = null;
            }
            setIsWebcamActive(false);
            setIsRecording(false);
        } else {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: isAudioOnly ? false : { facingMode: 'user' },
                    audio: true
                });
                streamRef.current = stream;
                if (videoRef.current && !isAudioOnly) {
                    videoRef.current.srcObject = stream;
                }
                setIsWebcamActive(true);
                setRecordingType(isAudioOnly ? 'audio' : 'video');
            } catch (err) {
                console.error("Error accessing webcam:", err);
                alert("Could not access webcam/microphone. Please ensure permissions are granted.");
            }
        }
    };

    const toggleRecording = () => {
        if (!isWebcamActive || !streamRef.current) return;

        if (isRecording) {
            mediaRecorderRef.current?.stop();
            setIsRecording(false);
        } else {
            chunksRef.current = [];
            const mediaRecorder = new MediaRecorder(streamRef.current);

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorder.onstop = () => {
                const mimeType = recordingType === 'video' ? 'video/webm' : 'audio/webm';
                const blob = new Blob(chunksRef.current, { type: mimeType });
                const url = URL.createObjectURL(blob);
                setRecordedUrl(url);
            };

            mediaRecorderRef.current = mediaRecorder;
            mediaRecorder.start();
            setIsRecording(true);

            // Auto start prompter when recording starts
            if (!isPlaying && countdown === null) {
                setCountdown(3);
            }
        }
    };

    const downloadRecording = () => {
        if (!recordedUrl) return;
        const a = document.createElement('a');
        a.href = recordedUrl;
        const ext = recordingType === 'video' ? 'webm' : 'webm'; // both webm for simpler implementation
        a.download = `emotion-script-${recordingType}-take-${Date.now()}.${ext}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
            {/* Video Background */}
            {isWebcamActive && (
                <>
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className={`absolute inset-0 w-full h-full object-cover z-0 ${mirrored ? '-scale-x-100' : ''}`}
                    />
                    <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none" />
                </>
            )}

            {/* Top Control Bar */}
            <div className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 sm:px-6 z-10 opacity-60 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 overflow-x-auto no-scrollbar w-full sm:w-auto pb-1 sm:pb-0">
                    <button
                        onClick={handlePlayPause}
                        className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-500 transition shrink-0"
                    >
                        {isPlaying || countdown !== null ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-1" />}
                    </button>

                    <div className="hidden lg:flex items-center gap-3 shrink-0">
                        <span className="text-slate-400 text-sm font-medium">Speed</span>
                        <input
                            type="range"
                            min="0.5"
                            max="4"
                            step="0.1"
                            value={speed}
                            onChange={(e) => setSpeed(parseFloat(e.target.value))}
                            className="w-24 lg:w-32 accent-purple-500"
                        />
                    </div>

                    <div className="hidden lg:flex items-center gap-3 shrink-0">
                        <span className="text-slate-400 text-sm font-medium">Size</span>
                        <input
                            type="range"
                            min="32"
                            max="120"
                            step="4"
                            value={fontSize}
                            onChange={(e) => setFontSize(parseInt(e.target.value))}
                            className="w-24 lg:w-32 accent-purple-500"
                        />
                    </div>

                    <div className="h-6 w-px bg-slate-700 mx-1 sm:mx-2 hidden lg:block shrink-0" />

                    <button
                        onClick={toggleWebcam}
                        className={`p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition shrink-0 ${isWebcamActive ? 'bg-purple-500/20 text-purple-400' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                    >
                        {isAudioOnly ? (
                            isWebcamActive ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />
                        ) : (
                            isWebcamActive ? <VideoOff className="h-4 w-4" /> : <Video className="h-4 w-4" />
                        )}
                        <span className="hidden sm:inline">
                            {isWebcamActive ? `Disable ${isAudioOnly ? 'Mic' : 'Camera'}` : `${isAudioOnly ? 'Audio' : 'Webcam'} Studio`}
                        </span>
                    </button>

                    {!isWebcamActive && (
                        <button
                            onClick={() => setIsAudioOnly(!isAudioOnly)}
                            className={`p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition shrink-0 ${isAudioOnly ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                            {isAudioOnly ? <Video className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                            <span className="hidden sm:inline">Switch to {isAudioOnly ? 'Video' : 'Audio'}</span>
                        </button>
                    )}

                    {isWebcamActive && (
                        <button
                            onClick={toggleRecording}
                            className={`p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition shrink-0 ${isRecording ? 'bg-red-500/20 text-red-500 animate-pulse' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                            <Circle className={`h-4 w-4 ${isRecording ? 'fill-current' : ''}`} />
                            <span className="hidden sm:inline">{isRecording ? 'Recording...' : 'Record'}</span>
                        </button>
                    )}

                    {recordedUrl && !isRecording && (
                        <button
                            onClick={downloadRecording}
                            className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:text-green-300 hover:bg-green-500/30 transition flex items-center gap-2 text-sm font-medium shrink-0"
                        >
                            <Download className="h-4 w-4" />
                            <span className="hidden sm:inline">Save {recordingType === 'video' ? 'Video' : 'Audio'}</span>
                        </button>
                    )}

                    <div className="h-6 w-px bg-slate-700 mx-1 sm:mx-2 hidden sm:block shrink-0" />

                    <button
                        onClick={() => setMirrored(!mirrored)}
                        className={`p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition shrink-0 ${mirrored ? 'bg-purple-500/20 text-purple-400' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                    >
                        <FlipHorizontal className="h-4 w-4" />
                        <span className="hidden lg:inline">Mirror</span>
                    </button>
                </div>

                <button
                    onClick={onClose}
                    className="p-2 ml-4 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-red-500/20 hover:text-red-400 transition shrink-0"
                >
                    <X className="h-6 w-6" />
                </button>
            </div>

            {/* Main scrolling content area */}
            <div
                ref={contentRef}
                className="flex-1 overflow-y-auto w-full flex justify-center py-[40vh] relative no-scrollbar z-10"
                style={{ scrollBehavior: 'auto' }}
            >
                {/* Red reading line */}
                <div className="fixed top-1/2 left-0 w-full h-[2px] bg-red-500/50 z-20 pointer-events-none drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                <div className="fixed top-1/2 left-8 w-4 h-4 -mt-2 border-t-8 border-b-8 border-l-[12px] border-t-transparent border-b-transparent border-l-red-500 z-20" />
                <div className="fixed top-1/2 right-8 w-4 h-4 -mt-2 border-t-8 border-b-8 border-r-[12px] border-t-transparent border-b-transparent border-r-red-500 z-20" />

                {isWebcamActive && (
                    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-64 z-30">
                        <AudioWaveform isRecording={isRecording} isActive={isWebcamActive} />
                    </div>
                )}

                <div className="max-w-4xl w-full px-8 relative">
                    {countdown !== null && (
                        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
                            <span className="text-[200px] font-black text-purple-500 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)] animate-pulse">
                                {countdown}
                            </span>
                        </div>
                    )}

                    <pre
                        className={`text-center font-bold whitespace-pre-wrap leading-relaxed transition-all ${mirrored ? '-scale-x-100' : ''} ${isWebcamActive ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : 'text-white'}`}
                        style={{ fontSize }}
                    >
                        {script}
                    </pre>
                </div>
            </div>

            <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </div>
    );
}
