import { useState } from 'react';
import { Users, Heart, MessageSquare, Share2, TrendingUp, Sparkles, Filter, MoreHorizontal, User } from 'lucide-react';

export function CommunityPage() {
    const [activeTab, setActiveTab] = useState('Trending');

    const posts = [
        {
            user: 'Karthik Raja',
            role: 'Movie Enthusiast',
            time: '2h ago',
            title: ' Thalapathy Vijay Mass Intro Script',
            content: "Just generated this fire mass intro script! The goosebumps ending is just insane. Check out the pacing suggestions, they are spot-on for a reel.",
            likes: 452,
            comments: 24,
            reposts: 12,
            category: 'Movie',
            emotion: 'Goosebumps'
        },
        {
            user: 'Sports Mania',
            role: 'Cricket Analyst',
            time: '5h ago',
            title: 'Dhoni Last Over Magic Script 🏏',
            content: "Who can forget that final ball? Used the 'Commentary' style with 'Sports Fans' targeting. The intensity 10 slider really makes a difference!",
            likes: 890,
            comments: 56,
            reposts: 45,
            category: 'Cricket',
            emotion: 'Inspirational'
        },
        {
            user: 'Reality Bites',
            role: 'Content Creator',
            time: '12h ago',
            title: 'Heartbreaking Mother Sentiment Story',
            content: "If you want to make your audience cry, try the 'Emotional Storyteller' voice with the 'Sad' emotion variant. Truly touching.",
            likes: 1.2,
            comments: 104,
            reposts: 230,
            category: 'Life',
            emotion: 'Sad'
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12 text-center animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="inline-flex p-3 bg-purple-500/10 rounded-2xl mb-4">
                    <Users className="h-8 w-8 text-purple-400" />
                </div>
                <h1 className="text-4xl font-extrabold text-white mb-2">Creator Community</h1>
                <p className="text-slate-400 text-lg">Share your scripts, get inspired, and collab with creators.</p>
            </div>

            {/* Status Post Box */}
            <div className="mb-10 p-4 rounded-3xl bg-slate-800/50 border border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <User className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                        <textarea
                            placeholder="Share your latest masterpiece with the community..."
                            className="w-full p-4 rounded-2xl bg-slate-900/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all resize-none h-32"
                        />
                        <div className="flex items-center justify-between mt-4">
                            <div className="flex gap-2">
                                <button className="p-2 rounded-xl bg-slate-700/50 text-slate-400 hover:text-white transition-all">
                                    <Sparkles className="h-5 w-5" />
                                </button>
                                <button className="px-4 py-2 rounded-xl bg-slate-700/50 text-slate-300 text-sm font-bold hover:bg-slate-700 transition-all">
                                    Attach Script
                                </button>
                            </div>
                            <button className="px-6 py-2 rounded-xl bg-purple-500 text-white font-bold hover:bg-purple-600 transition-all shadow-lg shadow-purple-500/20 active:scale-95">
                                Share Post
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs & Feed */}
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex gap-8">
                        {['Trending', 'Recent', 'Following'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-sm font-bold transition-all relative ${activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                                )}
                            </button>
                        ))}
                    </div>
                    <button className="p-2 text-slate-500 hover:text-white transition-all">
                        <Filter className="h-5 w-5" />
                    </button>
                </div>

                {/* Posts Feed */}
                <div className="space-y-6">
                    {posts.map((post, i) => (
                        <div key={i} className="p-6 rounded-3xl bg-slate-800/30 border border-slate-700 hover:bg-slate-800/50 transition-all group">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-bold text-white group-hover:text-purple-400 transition-colors uppercase tracking-tight">{post.user}</h4>
                                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-400 font-bold tracking-widest leading-none">PRO</span>
                                        </div>
                                        <p className="text-xs text-slate-500">{post.role} · {post.time}</p>
                                    </div>
                                </div>
                                <button className="p-1 text-slate-600 hover:text-white">
                                    <MoreHorizontal className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-white mb-2 leading-tight">{post.title}</h3>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 text-[10px] font-bold border border-purple-500/20">{post.category}</span>
                                    <span className="px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 text-[10px] font-bold border border-pink-500/20">{post.emotion}</span>
                                </div>
                                <p className="text-slate-300 text-sm leading-relaxed">{post.content}</p>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
                                <div className="flex gap-6">
                                    <button className="flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-colors group/btn">
                                        <Heart className="h-4 w-4 group-hover/btn:fill-current" />
                                        <span className="text-xs font-bold">{post.likes}{typeof post.likes === 'number' ? '' : 'k'}</span>
                                    </button>
                                    <button className="flex items-center gap-2 text-slate-400 hover:text-blue-500 transition-colors">
                                        <MessageSquare className="h-4 w-4" />
                                        <span className="text-xs font-bold">{post.comments}</span>
                                    </button>
                                    <button className="flex items-center gap-2 text-slate-400 hover:text-green-500 transition-colors">
                                        <Share2 className="h-4 w-4" />
                                        <span className="text-xs font-bold">{post.reposts}</span>
                                    </button>
                                </div>
                                <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-xs font-black uppercase tracking-widest">
                                    Fork Script
                                    <TrendingUp className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="w-full py-4 rounded-2xl bg-slate-800 border border-slate-700 text-slate-400 font-bold text-sm hover:text-white transition-all">
                    Load More Discussions
                </button>
            </div>
        </div>
    );
}
