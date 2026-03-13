import { useState, useEffect } from 'react';
import { Copy, Download, Mic, CheckCheck, Sparkles, Type, Volume2, VolumeX } from 'lucide-react';
import { Teleprompter } from './Teleprompter';
import { ViralScoreMeter } from './ViralScoreMeter';
import { VoicePractice } from './VoicePractice';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
interface GeneratedScript {
  hook: string;
  hookVariations: {
    text: string;
    strategy: string;
    score: number;
  }[];
  mainScript: string;
  directorScript: string;
  visualIdeas: string[];
  pauseSuggestions: string[];
  musicSuggestion: string;
  emotionTone: string;
  emojiSuggestions: string[];
  wordCount: number;
  contentIdeas: string[];
  longParagraph: string;
}

interface ScriptOutputProps {
  script: GeneratedScript;
  onCopy: () => void;
  onDownload: () => void;
  copied: boolean;
  topic?: string;
  category?: string;
  emotion?: string;
  style?: string;
}

export function ScriptOutput({
  script: initialScript,
  onCopy,
  onDownload,
  copied,
  topic,
  category,
  emotion,
  style,
}: ScriptOutputProps) {
  const [showTeleprompter, setShowTeleprompter] = useState(false);
  const [selectedHookIndex, setSelectedHookIndex] = useState(0);
  const [isDirectorView, setIsDirectorView] = useState(false);
  const [customizedScript, setCustomizedScript] = useState(initialScript.mainScript);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isRewriting, setIsRewriting] = useState(false);
  const { isSpeaking, speak, stop: stopTTS } = useTextToSpeech();

  // Update customized script if initial script changes
  useEffect(() => {
    setCustomizedScript(initialScript.mainScript);
  }, [initialScript.mainScript]);

  const activeHook = initialScript.hookVariations[selectedHookIndex]?.text || initialScript.hook;

  // Merge the active hook into the script for display
  const displayScript = customizedScript.replace(initialScript.hook, activeHook);
  const displayDirectorScript = initialScript.directorScript.replace(initialScript.hook, activeHook);

  const applyRewrite = (idx: number, style: string) => {
    setIsRewriting(true);

    // Simulate API Call
    setTimeout(() => {
      const paragraphs = displayScript.split('\n\n');
      const currentText = paragraphs[idx];

      let newText = currentText;
      if (style === 'funnier') {
        newText = currentText + " 😂 (And yes, I actually said that!)";
      } else if (style === 'shorter') {
        const sentences = currentText.split('.');
        newText = sentences[0] + (sentences.length > 1 ? "." : "");
      } else if (style === 'aggressive') {
        newText = currentText.toUpperCase() + " LISTEN UP! 🔥";
      }

      paragraphs[idx] = newText;

      // We must recombine and update customizedScript while taking the activeHook out if it's there
      const newDisplayScript = paragraphs.join('\n\n');

      // Revert the activeHook replacement to save the generic script template
      const restoredScript = newDisplayScript.replace(activeHook, initialScript.hook);
      setCustomizedScript(restoredScript);

      setIsRewriting(false);
      setEditingIndex(null);
    }, 800);
  };

  // Calculate simple viral score based on available data
  const calculateScore = () => {
    let baseScore = 40; // Base score

    // Length optimization (sweet spot 100-180 words)
    if (initialScript.wordCount >= 100 && initialScript.wordCount <= 180) baseScore += 20;
    else if (initialScript.wordCount > 50 && initialScript.wordCount < 250) baseScore += 10;

    // Hook power
    if (initialScript.hook.includes('?')) baseScore += 10;
    if (initialScript.hook.length > 25) baseScore += 10;

    // Emotion impact
    if (emotion === 'goosebumps' || emotion === 'angry' || emotion === 'inspirational') baseScore += 15;
    else if (emotion) baseScore += 5;

    // Twist / Cinematic indicators
    if (initialScript.mainScript.toLowerCase().includes('twist') || initialScript.mainScript.toLowerCase().includes('secret')) baseScore += 5;

    return Math.min(99, baseScore); // Cap at 99
  };

  const viralScore = calculateScore();

  return (
    <div className="sticky top-24 space-y-4">
      {showTeleprompter && (
        <Teleprompter
          script={isDirectorView ? displayDirectorScript : displayScript}
          onClose={() => setShowTeleprompter(false)}
        />
      )}
      {/* Header Info */}
      {topic && (
        <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500 mb-1">Topic</p>
          <p className="text-sm font-semibold text-slate-900">{topic}</p>
          {(category || emotion || style) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {category && (
                <span className="px-2 py-1 rounded text-xs bg-purple-50 text-purple-600 border border-purple-100">
                  {category}
                </span>
              )}
              {emotion && (
                <span className="px-2 py-1 rounded text-xs bg-pink-50 text-pink-600 border border-pink-100">
                  {emotion}
                </span>
              )}
              {style && (
                <span className="px-2 py-1 rounded text-xs bg-blue-50 text-blue-600 border border-blue-100">
                  {style}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Main Script Container */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        {/* Action Buttons */}
        <div className="p-4 border-b border-slate-100 flex gap-2 bg-slate-50/50">
          <button
            onClick={onCopy}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition text-sm font-medium ${copied
              ? 'bg-green-50 text-green-600 border border-green-200'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
          >
            <Copy className="h-4 w-4" />
            {copied ? 'Copied!' : 'Copy All'}
          </button>

          <button
            onClick={onDownload}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition text-sm font-medium shadow-md shadow-slate-200"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
          {/* Viral Score Meter */}
          <ViralScoreMeter score={viralScore} />

          {/* Feature Toggles */}
          <div className="flex gap-2">
            <button
              onClick={() => setIsDirectorView(!isDirectorView)}
              className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border transition-all font-bold text-sm ${isDirectorView
                ? 'bg-purple-50 border-purple-200 text-purple-600 shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
            >
              <span className="text-lg">🎬</span>
              {isDirectorView ? 'Standard View' : "Director's Cut"}
            </button>
            <button
              onClick={() => setShowTeleprompter(true)}
              className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all group"
            >
              <Mic className="h-4 w-4 group-hover:scale-110 transition-transform" />
              Teleprompter
            </button>
          </div>

          {/* A/B Hook Tester */}
          {!isDirectorView && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚔️</span>
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-widest">
                    A/B Hook Split Test
                  </h3>
                </div>
                <span className="text-[10px] text-purple-600 font-bold bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
                  TAP TO SELECT
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {initialScript.hookVariations.slice(0, 2).map((variation, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedHookIndex(idx)}
                    className={`relative p-4 rounded-xl border-2 text-left transition-all ${selectedHookIndex === idx
                      ? 'bg-purple-50 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                      : 'bg-slate-50/50 border-slate-100 hover:border-slate-200'
                      }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${selectedHookIndex === idx ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-600'
                        }`}>
                        HOOK {idx === 0 ? 'A' : 'B'}
                      </span>
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] text-slate-500 font-medium">{variation.strategy}</span>
                        <span className={`text-xs font-bold ${variation.score > 90 ? 'text-green-600' : 'text-orange-600'}`}>
                          {variation.score}% Potential
                        </span>
                      </div>
                    </div>
                    <p className={`text-xs leading-relaxed ${selectedHookIndex === idx ? 'text-slate-900 font-medium' : 'text-slate-500 line-clamp-2'}`}>
                      "{variation.text}"
                    </p>
                    {selectedHookIndex === idx && (
                      <div className="absolute -top-2 -right-2 bg-purple-600 text-white p-1 rounded-full shadow-lg">
                        <CheckCheck className="h-3 w-3" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Viral Hook */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🔥</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Viral Hook
              </h3>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border border-purple-200 shadow-inner">
              <div className="flex justify-between items-start gap-4">
                <p className="text-slate-900 leading-relaxed italic flex-1 font-medium">"{initialScript.hook}"</p>
                <button
                  onClick={() => isSpeaking ? stopTTS() : speak(initialScript.hook, emotion)}
                  className={`p-2 rounded-lg transition-colors ${isSpeaking ? 'bg-purple-600 text-white' : 'bg-white border border-slate-200 text-slate-400 hover:text-purple-600 hover:border-purple-200'}`}
                  title={isSpeaking ? "Stop Listening" : "Listen to Hook"}
                >
                  {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Hook Variations */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🪝</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Hook Variations
              </h3>
            </div>
            <div className="grid gap-2">
              {initialScript.hookVariations.map((v, i) => (
                <div key={i} className="p-3 rounded-lg bg-white border border-slate-100 text-xs text-slate-500 italic shadow-sm">
                  Option {i + 1}: "{v.text}"
                </div>
              ))}
            </div>
          </div>

          {/* Visual Ideas */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">💡</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Visual Shoot Ideas
              </h3>
            </div>
            <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm">
              <ul className="space-y-2">
                {initialScript.visualIdeas.map((idea, idx) => (
                  <li key={idx} className="text-slate-700 text-sm flex gap-2">
                    <span className="text-purple-600">•</span>
                    {idea}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Script */}
          <div className={isDirectorView ? 'relative' : ''}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{isDirectorView ? '🎬' : '🪄'}</span>
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                  {isDirectorView ? "Director's Script" : 'Interactive AI Script'}
                </h3>
              </div>
              {isDirectorView && (
                <span className="text-[10px] font-mono text-purple-600">
                  COU-SCREENPLAY-FORMAT V1
                </span>
              )}
              <button
                onClick={() => isSpeaking ? stopTTS() : speak(isDirectorView ? displayDirectorScript : displayScript, emotion)}
                className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${isSpeaking
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-slate-500 hover:text-purple-600 border border-slate-200 hover:border-purple-200'
                  }`}
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="h-3 w-3" />
                    Stop AI Voice
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3 w-3" />
                    AI Narration
                  </>
                )}
              </button>
            </div>
            <div className={`p-6 rounded-2xl border transition-all duration-500 ${isDirectorView
              ? 'bg-slate-50 border-purple-500/20 font-mono shadow-inner'
              : 'bg-white border-slate-200 shadow-sm'
              }`}>
              {isDirectorView ? (
                <p className="leading-relaxed whitespace-pre-wrap text-slate-800 text-sm xl:px-12 text-center">
                  {displayDirectorScript}
                </p>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-purple-600 mb-2 flex items-center gap-1 font-medium">
                    <Sparkles className="h-3 w-3" /> Click any paragraph to rewrite it with AI Magic!
                  </p>
                  {displayScript.split('\n\n').map((paragraph, idx) => (
                    <div key={idx} className="relative group">
                      <p
                        onClick={() => setEditingIndex(idx)}
                        className={`leading-relaxed whitespace-pre-wrap text-slate-800 p-2 -mx-2 rounded-lg transition-all cursor-pointer ${editingIndex === idx ? 'bg-purple-50 border border-purple-200 shadow-sm' : 'hover:bg-slate-50'}`}
                      >
                        {paragraph}
                      </p>

                      {/* Magic Wand Menu */}
                      {editingIndex === idx && (
                        <div className="absolute top-full left-0 mt-2 z-20 bg-white border border-slate-200 rounded-xl shadow-2xl flex flex-col p-1.5 space-y-1 w-48 animate-in fade-in slide-in-from-top-2">
                          {isRewriting ? (
                            <div className="flex items-center justify-center py-4 text-purple-600 text-xs font-semibold gap-2">
                              <Sparkles className="h-4 w-4 animate-spin" /> Rewriting...
                            </div>
                          ) : (
                            <>
                              <button onClick={() => applyRewrite(idx, 'funnier')} className="text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 transition-colors">
                                <span className="text-lg">😂</span> Make it Funnier
                              </button>
                              <button onClick={() => applyRewrite(idx, 'shorter')} className="text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 transition-colors">
                                <span className="text-lg">✂️</span> Make it Shorter
                              </button>
                              <button onClick={() => applyRewrite(idx, 'aggressive')} className="text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 transition-colors">
                                <span className="text-lg">🔥</span> More Aggressive
                              </button>
                              <div className="h-px bg-slate-100 my-1" />
                              <button onClick={() => setEditingIndex(null)} className="text-center px-3 py-2 text-xs font-bold text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-lg transition-colors">Cancel</button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Pause Suggestions */}
          {initialScript.pauseSuggestions.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">⏸</span>
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                  Pause Suggestions
                </h3>
              </div>
              <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm">
                <ul className="space-y-2">
                  {initialScript.pauseSuggestions.map((pause, idx) => (
                    <li key={idx} className="text-slate-700 text-sm">
                      • {pause}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Music Suggestion */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🎵</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Background Music
              </h3>
            </div>
            <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm">
              <p className="text-slate-700">{initialScript.musicSuggestion}</p>
            </div>
          </div>

          {/* Emotion Tone */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🎭</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Emotion Tone Direction
              </h3>
            </div>
            <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm">
              <p className="text-slate-700">{initialScript.emotionTone}</p>
            </div>
          </div>

          {/* Emoji Suggestions */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">😊</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Emoji Suggestions
              </h3>
            </div>
            <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm flex flex-wrap gap-2">
              {initialScript.emojiSuggestions.map((emoji, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 rounded-lg bg-slate-50 text-slate-700 text-sm border border-slate-100"
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Content Brainstorming Ideas */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Content Ideas & Angles
              </h3>
            </div>
            <div className="grid gap-3">
              {initialScript.contentIdeas?.map((idea, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3 group hover:border-purple-300 hover:shadow-md transition-all">
                  <div className="mt-1 h-5 w-5 rounded-full bg-purple-100 flex items-center justify-center text-[10px] font-bold text-purple-600">
                    {idx + 1}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">{idea}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Long-form Content Paragraph */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Type className="h-5 w-5 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Detailed Content Paragraph
              </h3>
            </div>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200 shadow-xl">
              <p className="text-slate-800 text-base leading-loose italic">
                {initialScript.longParagraph}
              </p>
            </div>
          </div>

          {/* Word Count */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">📊</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Word Count
              </h3>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100">
              <p className="text-lg font-bold text-purple-700">
                {initialScript.wordCount} words
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Perfect for social media reels and short-form content
              </p>
            </div>
          </div>

          {/* Voice Practice Section */}
          <div className="pt-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">🎙️</span>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Practice Your Delivery
              </h3>
            </div>
            <VoicePractice />
          </div>
        </div>
      </div>
    </div>
  );
}
