import { Sparkles, Zap, BookOpen, Flame, ArrowRight, Mic, Tv, Share2, BarChart2, ShoppingBag, Users, Crown } from 'lucide-react';

type Page = 'generator' | 'history' | 'voiceover' | 'teleprompter' | 'social' | 'analytics' | 'marketplace' | 'community' | 'premium';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {

  const features = [
    {
      icon: Sparkles,
      title: 'AI Script Engine',
      description: 'Generate 100% human-like, emotionally rich scripts.',
      gradient: 'from-purple-500 to-pink-500',
      id: 'generator'
    },
    {
      icon: Mic,
      title: 'Voiceover Studio',
      description: 'Convert scripts into cinematic AI-powered voices.',
      gradient: 'from-indigo-500 to-purple-600',
      id: 'voiceover'
    },
    {
      icon: Tv,
      title: 'Pro Teleprompter',
      description: 'Full-screen reader with integrated HD recording.',
      gradient: 'from-red-500 to-pink-500',
      id: 'teleprompter'
    },
    {
      icon: Share2,
      title: 'Social Post Hub',
      description: 'Auto-generate viral Thanglish captions and assets.',
      gradient: 'from-pink-500 to-orange-400',
      id: 'social'
    },
    {
      icon: BarChart2,
      title: 'Script Analytics',
      description: 'Deep insights into emotional pacing and virality.',
      gradient: 'from-blue-500 to-cyan-500',
      id: 'analytics'
    },
    {
      icon: ShoppingBag,
      title: 'Template Market',
      description: 'Use viral script templates from top creators.',
      gradient: 'from-indigo-500 to-indigo-700',
      id: 'marketplace'
    },
    {
      icon: Users,
      title: 'Creator Community',
      description: 'Share, fork, and collab with fellow creators.',
      gradient: 'from-emerald-500 to-teal-600',
      id: 'community'
    },
    {
      icon: Crown,
      title: 'Premium Studio',
      description: 'Unlock unlimited 4K exports and voice cloning.',
      gradient: 'from-yellow-500 to-orange-500',
      id: 'premium'
    }
  ];

  const examples = [
    {
      category: '🎬 Movie',
      script: '"His biggest weakness became his strength..." (Pause) A revenge story nobody saw coming.',
    },
    {
      category: '🏏 Cricket',
      script: 'Boundaries are for the weak. Dreams have no limits. Watch him rewrite cricket history.',
    },
    {
      category: '❤️ Emotional Story',
      script: 'She sacrificed everything. (Pause) What he did next will leave you speechless.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-6">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">
              AI-Powered Creative Studio
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Create Viral Scripts
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Like a Pro Storyteller
            </span>
          </h1>

          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Generate 100% human-like, emotionally rich social media scripts for movies, cricket, entertainment, and real-life stories. Feel the cinematic magic.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('generator')}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/30 transition transform hover:scale-105"
            >
              <Zap className="h-5 w-5" />
              Start Creating
              <ArrowRight className="h-5 w-5" />
            </button>

            <button
              onClick={() => onNavigate('history')}
              className="px-8 py-4 border border-slate-600 text-white rounded-xl font-semibold hover:border-slate-500 hover:bg-slate-800/50 transition"
            >
              View History
            </button>
          </div>
        </div>

        {/* Demo Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {examples.map((example, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition hover:border-purple-500/50 group"
            >
              <div className="text-sm font-semibold text-purple-400 mb-4">
                {example.category}
              </div>
              <p className="text-slate-200 italic leading-relaxed">
                {example.script}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            The Complete Creator Suite
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  onClick={() => onNavigate(feature.id as Page)}
                  className="p-6 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-900/50 hover:border-purple-500/50 transition cursor-pointer group"
                >
                  <div
                    className={`p-3 w-fit rounded-lg mb-4 bg-gradient-to-br ${feature.gradient} group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
                    {feature.title}
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm text-slate-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 text-center py-12 border-t border-b border-slate-700">
          <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              10K+
            </div>
            <p className="text-slate-400">Scripts Generated</p>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              5 Categories
            </div>
            <p className="text-slate-400">Movie, Cricket, Entertainment & More</p>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              99% Viral
            </div>
            <p className="text-slate-400">Human-Like Quality Scripts</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 py-12 px-8 rounded-2xl border border-slate-700 bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-purple-900/30 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Create Your First Script?
          </h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            Join thousands of content creators generating viral scripts instantly.
          </p>
          <button
            onClick={() => onNavigate('generator')}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition transform hover:scale-105 inline-flex items-center gap-2"
          >
            <Sparkles className="h-5 w-5" />
            Generate Your First Script
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
