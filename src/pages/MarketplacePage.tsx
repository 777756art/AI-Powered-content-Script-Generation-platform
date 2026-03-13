import { useState } from 'react';
import { ShoppingBag, Search, Filter, Star, Clock, Zap, ArrowRight, Play } from 'lucide-react';

export function MarketplacePage() {
    const [searchQuery, setSearchQuery] = useState('');

    const templates = [
        { title: 'Viral Movie Hook 2025', category: 'Movie', author: 'CinemaKing', rating: 4.9, sales: '1.2k', price: 'Free', color: 'from-purple-500 to-indigo-500' },
        { title: ' Dhoni Retirement Tribute', category: 'Cricket', author: 'SportsHub', rating: 4.8, sales: '850', price: 'Free', color: 'from-blue-500 to-cyan-500' },
        { title: 'Deep Reality Check Story', category: 'Life', author: 'MindfulTamil', rating: 5.0, sales: '2.1k', price: 'Free', color: 'from-pink-500 to-rose-500' },
        { title: 'Mass Dialogues Pack', category: 'Entertain', author: 'MassBGM', rating: 4.7, sales: '3k', price: 'Free', color: 'from-orange-500 to-amber-500' },
        { title: 'Corporate Motivation', category: 'Motivation', author: 'CareerPro', rating: 4.6, sales: '400', price: 'Free', color: 'from-teal-500 to-emerald-500' },
        { title: 'Emotional Mother Sentiment', category: 'Life', author: 'FeelsStudio', rating: 4.9, sales: '1.5k', price: 'Free', color: 'from-red-500 to-orange-500' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
                <div>
                    <h1 className="text-4xl font-extrabold text-white mb-2 flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl">
                            <ShoppingBag className="h-8 w-8 text-white" />
                        </div>
                        Template Marketplace
                    </h1>
                    <p className="text-slate-400 text-lg">Browse and use viral script templates from the world's best creators.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search templates..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all w-64"
                        />
                    </div>
                    <button className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-all">
                        <Filter className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Featured Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                {templates.slice(0, 3).map((template, i) => (
                    <div key={i} className="group relative rounded-3xl bg-slate-800/50 border border-slate-700 overflow-hidden hover:border-indigo-500/50 transition-all">
                        <div className={`h-32 bg-gradient-to-br ${template.color} opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                            <Play className="h-12 w-12 text-white/50 group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-2">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 text-indigo-400 border border-indigo-500/20 uppercase tracking-widest">{template.category}</span>
                                <div className="flex items-center gap-1 text-yellow-400">
                                    <Star className="h-3 w-3 fill-current" />
                                    <span className="text-xs font-bold">{template.rating}</span>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{template.title}</h3>
                            <p className="text-xs text-slate-400 mb-6">by @{template.author}</p>

                            <div className="flex items-center justify-between">
                                <span className="text-lg font-black text-white">{template.price}</span>
                                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-200 transition-all active:scale-95">
                                    Use Template
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Trending Tags */}
            <div className="flex flex-wrap gap-3 mb-12">
                <span className="text-slate-500 text-sm font-bold mr-2 self-center uppercase tracking-widest">Trending:</span>
                {['#MovieTrailers', '#IPL2025', '#EmotionalScenes', '#MassDialogue', '#RealityChecks', '#Motivation'].map(tag => (
                    <button key={tag} className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 hover:border-indigo-500 hover:text-indigo-400 transition-all">
                        {tag}
                    </button>
                ))}
            </div>

            {/* More Templates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
                {templates.map((template, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-slate-800/30 border border-slate-700 hover:bg-slate-800/50 transition-all flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between mb-4">
                                <Clock className="h-4 w-4 text-slate-500" />
                                <div className="flex items-center gap-1 text-slate-400 text-[10px] font-bold">
                                    <Zap className="h-3 w-3 text-yellow-500" />
                                    {template.sales} USES
                                </div>
                            </div>
                            <h4 className="font-bold text-white mb-1 leading-tight">{template.title}</h4>
                            <p className="text-[10px] text-slate-500 mb-4">@{template.author}</p>
                        </div>
                        <button className="w-full py-2 rounded-lg bg-slate-700 text-white text-xs font-bold hover:bg-indigo-600 transition-all">
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
