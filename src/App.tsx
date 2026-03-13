import { useState } from 'react';
import { Sparkles, Zap, History, Mic, Tv, Share2, BarChart2, ShoppingBag, Users, Crown, ChevronDown } from 'lucide-react';
import { LandingPage } from './pages/LandingPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { HistoryPage } from './pages/HistoryPage';
import { VoiceoverPage } from './pages/VoiceoverPage';
import { TeleprompterPage } from './pages/TeleprompterPage';
import { SocialPage } from './pages/SocialPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { CommunityPage } from './pages/CommunityPage';
import { PremiumPage } from './pages/PremiumPage';

type Page = 'landing' | 'generator' | 'history' | 'voiceover' | 'teleprompter' | 'social' | 'analytics' | 'marketplace' | 'community' | 'premium';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [showFeaturesDropdown, setShowFeaturesDropdown] = useState(false);

  const features = [
    { id: 'voiceover', name: 'Voiceover Studio', icon: Mic, color: 'text-purple-400' },
    { id: 'teleprompter', name: 'Pro Teleprompter', icon: Tv, color: 'text-red-400' },
    { id: 'social', name: 'Social Post Hub', icon: Share2, color: 'text-pink-400' },
    { id: 'analytics', name: 'Script Analytics', icon: BarChart2, color: 'text-blue-400' },
    { id: 'marketplace', name: 'Template Market', icon: ShoppingBag, color: 'text-indigo-400' },
    { id: 'community', name: 'Creator Community', icon: Users, color: 'text-emerald-400' },
    { id: 'premium', name: 'Go Premium', icon: Crown, color: 'text-yellow-400' },
  ];

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setShowFeaturesDropdown(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation Bar */}
      {currentPage !== 'landing' && (
        <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div
                className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
                onClick={() => handleNavigate('landing')}
              >
                <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg shadow-purple-500/20">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white hidden sm:inline">
                  EmotionScript Studio
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavigate('generator')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${currentPage === 'generator'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                >
                  <Zap className="h-4 w-4" />
                  <span className="hidden lg:inline">Generate</span>
                </button>

                <div className="relative">
                  <button
                    onClick={() => setShowFeaturesDropdown(!showFeaturesDropdown)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${features.some(f => f.id === currentPage)
                        ? 'bg-slate-800 text-white border border-slate-700'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                  >
                    <Sparkles className="h-4 w-4" />
                    <span className="hidden lg:inline">Features</span>
                    <ChevronDown className={`h-3 w-3 transition-transform ${showFeaturesDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showFeaturesDropdown && (
                    <div className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                      <div className="p-2 grid grid-cols-1 gap-1">
                        {features.map((feature) => (
                          <button
                            key={feature.id}
                            onClick={() => handleNavigate(feature.id as Page)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${currentPage === feature.id
                                ? 'bg-purple-500/10 text-white'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                              }`}
                          >
                            <feature.icon className={`h-4 w-4 ${feature.color}`} />
                            {feature.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleNavigate('history')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${currentPage === 'history'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                >
                  <History className="h-4 w-4" />
                  <span className="hidden lg:inline">History</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Page Content */}
      <main>
        {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
        {currentPage === 'generator' && <GeneratorPage />}
        {currentPage === 'history' && <HistoryPage />}
        {currentPage === 'voiceover' && <VoiceoverPage />}
        {currentPage === 'teleprompter' && <TeleprompterPage />}
        {currentPage === 'social' && <SocialPage />}
        {currentPage === 'analytics' && <AnalyticsPage />}
        {currentPage === 'marketplace' && <MarketplacePage />}
        {currentPage === 'community' && <CommunityPage />}
        {currentPage === 'premium' && <PremiumPage />}
      </main>
    </div>
  );
}
