import { SocialMediaPost } from '../components/SocialMediaPost';
import { Camera, Share2, Sparkles } from 'lucide-react';

export function SocialPage() {
    // Mock params for the component
    const mockParams = {
        script: "His entire world was crashing down. The dreams he built for years... gone in a moment. But wait, this wasn't the end. It was the beginning of something bigger than he ever imagined.",
        hook: "He lost everything. (Pause) But what he found next, nobody expected.",
        topic: "Life's Darkest Moments",
        category: "motivation",
        emotion: "inspirational"
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
                <h1 className="text-4xl font-extrabold text-white mb-2 flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-pink-500 to-orange-400 rounded-xl">
                        <Share2 className="h-8 w-8 text-white" />
                    </div>
                    Viral Social Hub
                </h1>
                <p className="text-slate-400 text-lg">Create stunning social media posts with AI-optimized captions and headlines.</p>
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                <div className="rounded-3xl bg-slate-800/30 border border-slate-700 p-1">
                    <div className="bg-slate-900/50 rounded-[22px] p-6 sm:p-8">
                        <SocialMediaPost params={mockParams} />
                    </div>
                </div>
            </div>

            {/* Quick Tips */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
                <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700">
                    <div className="p-3 bg-purple-500/10 rounded-xl w-fit mb-4">
                        <Camera className="h-6 w-6 text-purple-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">High Quality Assets</h3>
                    <p className="text-sm text-slate-400">Download professionally rendered PNG assets ready for any platform.</p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700">
                    <div className="p-3 bg-pink-500/10 rounded-xl w-fit mb-4">
                        <Sparkles className="h-6 w-6 text-pink-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Thanglish Magic</h3>
                    <p className="text-sm text-slate-400">Automatically generate catchy Thanglish headlines that stop the scroll.</p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700">
                    <div className="p-3 bg-blue-500/10 rounded-xl w-fit mb-4">
                        <Share2 className="h-6 w-6 text-blue-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Multi-Platform</h3>
                    <p className="text-sm text-slate-400">One-click optimization for Instagram, YouTube, LinkedIn, TikTok, and more.</p>
                </div>
            </div>
        </div>
    );
}
