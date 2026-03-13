import { useState } from 'react';
import { Wand2, Sparkles } from 'lucide-react';
import { generateScript } from '../services/scriptGenerator';
import { ScriptOutput } from '../components/ScriptOutput';
import { SocialMediaPost } from '../components/SocialMediaPost';

interface GeneratedScript {
  hook: string;
  hookVariations: string[];
  mainScript: string;
  visualIdeas: string[];
  pauseSuggestions: string[];
  musicSuggestion: string;
  emotionTone: string;
  emojiSuggestions: string[];
  wordCount: number;
}

export function GeneratorPage() {
  const [category, setCategory] = useState<string>('movie');
  const [emotion, setEmotion] = useState<string>('inspirational');
  const [style, setStyle] = useState<string>('reel-hook');
  const [audience, setAudience] = useState<string>('youth');
  const [language, setLanguage] = useState<string>('english');
  const [topic, setTopic] = useState<string>('');
  const [intensityLevel, setIntensityLevel] = useState<number>(7);
  const [makeMoreCinematic, setMakeMoreCinematic] = useState<boolean>(false);
  const [addGoosebumps, setAddGoosebumps] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [generatedScript, setGeneratedScript] = useState<GeneratedScript | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const categories = [
    { value: 'movie', label: '🎬 Movie' },
    { value: 'cricket', label: '🏏 Cricket' },
    { value: 'entertainment', label: '🎭 Entertainment' },
    { value: 'life', label: '❤️ Real-Life Story' },
    { value: 'motivation', label: '🔥 Motivation' },
  ];

  const emotions = [
    { value: 'sad', label: '😢 Sad' },
    { value: 'inspirational', label: '🌟 Inspirational' },
    { value: 'angry', label: '😤 Angry' },
    { value: 'funny', label: '😂 Funny' },
    { value: 'nostalgic', label: '🎞️ Nostalgic' },
    { value: 'goosebumps', label: '🤯 Goosebumps' },
  ];

  const styles = [
    { value: 'reel-hook', label: '🎯 Reel Hook' },
    { value: 'storytelling', label: '📖 Storytelling' },
    { value: 'dialogue', label: '💬 Dialogue' },
    { value: 'commentary', label: '🎙️ Commentary' },
    { value: 'voiceover', label: '🔊 Voice-over' },
  ];

  const audiences = [
    { value: 'youth', label: '👶 Youth (13-25)' },
    { value: 'family', label: '👨‍👩‍👧‍👦 Family' },
    { value: 'mass', label: '👥 Mass Audience' },
    { value: 'sports-fans', label: '⚽ Sports Fans' },
    { value: 'movie-lovers', label: '🍿 Movie Lovers' },
  ];

  const handleGenerateScript = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic');
      return;
    }

    setLoading(true);
    try {
      const script = await generateScript({
        category,
        emotion,
        style,
        audience,
        language,
        topic,
        intensityLevel,
        makeMoreCinematic,
        addGoosebumps,
      });

      setGeneratedScript(script);

      // Save to history
      const history = JSON.parse(localStorage.getItem('scriptHistory') || '[]');
      history.unshift({
        id: Date.now(),
        ...script,
        category,
        emotion,
        style,
        topic,
        createdAt: new Date().toLocaleString(),
      });
      localStorage.setItem('scriptHistory', JSON.stringify(history.slice(0, 50)));
    } catch (error) {
      alert('Failed to generate script. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyScript = () => {
    if (!generatedScript) return;

    const fullScript = `🔥 VIRAL HOOK:\n${generatedScript.hook}\n\n🎬 MAIN SCRIPT:\n${generatedScript.mainScript}\n\n🎵 MUSIC: ${generatedScript.musicSuggestion}\n\n🎭 TONE: ${generatedScript.emotionTone}\n\n📊 WORD COUNT: ${generatedScript.wordCount}`;

    navigator.clipboard.writeText(fullScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    if (!generatedScript) return;

    const content = `
EMOTION SCRIPT STUDIO - GENERATED SCRIPT
========================================

TOPIC: ${topic}
CATEGORY: ${category.toUpperCase()}
EMOTION: ${emotion.toUpperCase()}
STYLE: ${style.toUpperCase()}
GENERATED: ${new Date().toLocaleString()}

---

🔥 VIRAL HOOK:
${generatedScript.hook}

🎬 MAIN SCRIPT:
${generatedScript.mainScript}

⏸ PAUSE SUGGESTIONS:
${generatedScript.pauseSuggestions.join('\n')}

🎵 BACKGROUND MUSIC:
${generatedScript.musicSuggestion}

🎭 EMOTION TONE DIRECTION:
${generatedScript.emotionTone}

😊 EMOJI SUGGESTIONS:
${generatedScript.emojiSuggestions.join(', ')}

📊 WORD COUNT: ${generatedScript.wordCount}
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `script-${Date.now()}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">
              Script Generator
            </h2>

            {/* Category Selection */}
            <div className="space-y-3 mb-6">
              <label className="block text-sm font-semibold text-slate-200">
                Category
              </label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(cat.value)}
                    className={`p-3 rounded-lg transition text-sm font-medium ${category === cat.value
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Emotion Selection */}
            <div className="space-y-3 mb-6">
              <label className="block text-sm font-semibold text-slate-200">
                Emotion Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {emotions.map((emo) => (
                  <button
                    key={emo.value}
                    onClick={() => setEmotion(emo.value)}
                    className={`p-2 rounded-lg transition text-xs font-medium ${emotion === emo.value
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                  >
                    {emo.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Script Style */}
            <div className="space-y-3 mb-6">
              <label className="block text-sm font-semibold text-slate-200">
                Script Style
              </label>
              <div className="grid grid-cols-2 gap-3">
                {styles.map((sty) => (
                  <button
                    key={sty.value}
                    onClick={() => setStyle(sty.value)}
                    className={`p-3 rounded-lg transition text-sm font-medium ${style === sty.value
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                  >
                    {sty.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Audience Type */}
            <div className="space-y-3 mb-6">
              <label className="block text-sm font-semibold text-slate-200">
                Audience Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {audiences.map((aud) => (
                  <button
                    key={aud.value}
                    onClick={() => setAudience(aud.value)}
                    className={`p-3 rounded-lg transition text-sm font-medium ${audience === aud.value
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                  >
                    {aud.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Language Selection */}
            <div className="space-y-3 mb-6">
              <label className="block text-sm font-semibold text-slate-200">
                Language
              </label>
              <div className="flex gap-3">
                {['english', 'tamil', 'mixed'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`flex-1 p-2 rounded-lg transition text-sm font-medium ${language === lang
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                  >
                    {lang.charAt(0).toUpperCase() + lang.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Input */}
            <div className="space-y-3 mb-6">
              <label className="block text-sm font-semibold text-slate-200">
                Topic / Story Idea
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Describe your story, event, or idea in detail..."
                className="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition resize-none h-24"
              />
            </div>

            {/* Intensity Slider */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-200">
                  Emotion Intensity
                </label>
                <span className="text-lg font-bold text-purple-400">
                  {intensityLevel}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={intensityLevel}
                onChange={(e) => setIntensityLevel(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>

            {/* Toggle Options */}
            <div className="space-y-3 mb-8">
              <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-800 cursor-pointer hover:bg-slate-700 transition">
                <input
                  type="checkbox"
                  checked={makeMoreCinematic}
                  onChange={(e) => setMakeMoreCinematic(e.target.checked)}
                  className="w-4 h-4 rounded accent-purple-500 cursor-pointer"
                />
                <span className="text-sm font-medium text-slate-200">
                  Make It More Cinematic 🎬
                </span>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-800 cursor-pointer hover:bg-slate-700 transition">
                <input
                  type="checkbox"
                  checked={addGoosebumps}
                  onChange={(e) => setAddGoosebumps(e.target.checked)}
                  className="w-4 h-4 rounded accent-purple-500 cursor-pointer"
                />
                <span className="text-sm font-medium text-slate-200">
                  Add Goosebumps Ending 🤯
                </span>
              </label>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateScript}
              disabled={loading || !topic.trim()}
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/30 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="h-5 w-5" />
                  Generate Script 🔥
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div>
          {generatedScript ? (
            <ScriptOutput
              script={generatedScript}
              onCopy={handleCopyScript}
              onDownload={handleDownloadPDF}
              copied={copied}
            />
          ) : (
            <div className="sticky top-24 h-96 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-900/50 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 mb-4">
                  <Sparkles className="h-8 w-8 text-purple-400" />
                </div>
                <p className="text-slate-400">
                  Fill in the details and generate your first viral script! ✨
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Social Media Post Integration */}
      {generatedScript && (
        <div className="mt-12 pt-12 border-t border-slate-700">
          <SocialMediaPost
            params={{
              script: generatedScript.mainScript,
              hook: generatedScript.hook,
              topic: topic,
              category: category,
              emotion: emotion,
            }}
          />
        </div>
      )}
    </div>
  );
}
