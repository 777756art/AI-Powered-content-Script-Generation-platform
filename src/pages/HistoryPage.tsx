import { useState, useEffect } from 'react';
import { Trash2, Search } from 'lucide-react';
import { ScriptOutput } from '../components/ScriptOutput';

interface HistoryScript {
  id: number;
  hook: string;
  mainScript: string;
  pauseSuggestions: string[];
  musicSuggestion: string;
  emotionTone: string;
  emojiSuggestions: string[];
  wordCount: number;
  category: string;
  emotion: string;
  style: string;
  topic: string;
  createdAt: string;
}

export function HistoryPage() {
  const [history, setHistory] = useState<HistoryScript[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<HistoryScript[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedScript, setSelectedScript] = useState<HistoryScript | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('scriptHistory') || '[]');
    setHistory(savedHistory);
    setFilteredHistory(savedHistory);
  }, []);

  useEffect(() => {
    let filtered = history;

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((script) => script.category === categoryFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (script) =>
          script.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
          script.hook.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredHistory(filtered);
  }, [searchTerm, categoryFilter, history]);

  const handleDelete = (id: number) => {
    if (confirm('Delete this script?')) {
      const updated = history.filter((script) => script.id !== id);
      setHistory(updated);
      setFilteredHistory(updated);
      localStorage.setItem('scriptHistory', JSON.stringify(updated));
      if (selectedScript?.id === id) setSelectedScript(null);
    }
  };

  const handleCopyScript = () => {
    if (!selectedScript) return;

    const fullScript = `🔥 VIRAL HOOK:\n${selectedScript.hook}\n\n🎬 MAIN SCRIPT:\n${selectedScript.mainScript}\n\n🎵 MUSIC: ${selectedScript.musicSuggestion}\n\n🎭 TONE: ${selectedScript.emotionTone}\n\n📊 WORD COUNT: ${selectedScript.wordCount}`;

    navigator.clipboard.writeText(fullScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    if (!selectedScript) return;

    const content = `
EMOTION SCRIPT STUDIO - GENERATED SCRIPT
========================================

TOPIC: ${selectedScript.topic}
CATEGORY: ${selectedScript.category.toUpperCase()}
EMOTION: ${selectedScript.emotion.toUpperCase()}
STYLE: ${selectedScript.style.toUpperCase()}
GENERATED: ${selectedScript.createdAt}

---

🔥 VIRAL HOOK:
${selectedScript.hook}

🎬 MAIN SCRIPT:
${selectedScript.mainScript}

⏸ PAUSE SUGGESTIONS:
${selectedScript.pauseSuggestions.join('\n')}

🎵 BACKGROUND MUSIC:
${selectedScript.musicSuggestion}

🎭 EMOTION TONE DIRECTION:
${selectedScript.emotionTone}

😊 EMOJI SUGGESTIONS:
${selectedScript.emojiSuggestions.join(', ')}

📊 WORD COUNT: ${selectedScript.wordCount}
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `script-${selectedScript.id}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const categoryEmojis: { [key: string]: string } = {
    movie: '🎬',
    cricket: '🏏',
    entertainment: '🎭',
    life: '❤️',
    motivation: '🔥',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold text-white mb-8">Script History</h2>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* History List */}
        <div className="lg:col-span-1">
          <div className="space-y-4 mb-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search scripts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-xs font-semibold text-slate-400 block mb-2">
                Filter by Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full p-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="all">All Categories</option>
                <option value="movie">🎬 Movie</option>
                <option value="cricket">🏏 Cricket</option>
                <option value="entertainment">🎭 Entertainment</option>
                <option value="life">❤️ Life Story</option>
                <option value="motivation">🔥 Motivation</option>
              </select>
            </div>
          </div>

          {/* Scripts List */}
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {filteredHistory.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <p>No scripts found</p>
              </div>
            ) : (
              filteredHistory.map((script) => (
                <div
                  key={script.id}
                  onClick={() => setSelectedScript(script)}
                  className={`p-4 rounded-lg border transition cursor-pointer group ${
                    selectedScript?.id === script.id
                      ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-purple-400 mb-1">
                        {categoryEmojis[script.category]} {script.category.toUpperCase()}
                      </div>
                      <p className="text-sm text-white truncate font-medium">
                        {script.topic}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {script.createdAt}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(script.id);
                      }}
                      className="p-1 rounded hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Script Detail */}
        <div className="lg:col-span-2">
          {selectedScript ? (
            <ScriptOutput
              script={selectedScript}
              onCopy={handleCopyScript}
              onDownload={handleDownloadPDF}
              copied={copied}
              topic={selectedScript.topic}
              category={selectedScript.category}
              emotion={selectedScript.emotion}
              style={selectedScript.style}
            />
          ) : (
            <div className="sticky top-24 h-96 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-900/50 flex items-center justify-center">
              <div className="text-center">
                <p className="text-slate-400">
                  Select a script from your history to view details
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
