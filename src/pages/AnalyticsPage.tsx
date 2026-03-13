import { ViralScoreMeter } from '../components/ViralScoreMeter';
import { BarChart2, TrendingUp, Users, Heart, MessageCircle, BarChart as ChartIcon, Target, Zap } from 'lucide-react';

export function AnalyticsPage() {
    const stats = [
        { label: 'Avg. Viral Score', value: '84', icon: Zap, color: 'text-yellow-400' },
        { label: 'Emotion Impact', value: 'High', icon: Heart, color: 'text-pink-400' },
        { label: 'Hook Strength', value: '92%', icon: Target, color: 'text-blue-400' },
        { label: 'Audience Match', value: '95%', icon: Users, color: 'text-purple-400' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
                <h1 className="text-4xl font-extrabold text-white mb-2 flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                        <BarChart2 className="h-8 w-8 text-white" />
                    </div>
                    Script Analytics
                </h1>
                <p className="text-slate-400 text-lg">Deep insights into your content's emotional resonance and viral potential.</p>
            </div>

            {/* Score Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                <ViralScoreMeter score={84} />

                <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-all">
                            <stat.icon className={`h-6 w-6 ${stat.color} mb-4`} />
                            <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Performance Charts Simulation */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
                <div className="col-span-1 md:col-span-2 p-8 rounded-3xl bg-slate-800/50 border border-slate-700 relative overflow-hidden group">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-white">Emotional Pacing</h3>
                            <p className="text-sm text-slate-400">Energy levels throughout the script</p>
                        </div>
                        <ChartIcon className="h-6 w-6 text-slate-500" />
                    </div>

                    {/* Simulated Chart */}
                    <div className="h-48 flex items-end gap-2 px-2">
                        {[40, 60, 45, 90, 65, 80, 50, 70, 95, 40, 60, 85].map((h, i) => (
                            <div
                                key={i}
                                className="flex-1 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg transition-all duration-1000 ease-out"
                                style={{ height: `${h}%` }}
                            />
                        ))}
                    </div>

                    {/* Tooltip Simulation */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 border border-blue-500/50 px-4 py-2 rounded-lg text-xs font-bold text-blue-400 drop-shadow-xl pointer-events-none">
                        🔥 VIRAL PEAK DETECTED (00:42)
                    </div>
                </div>

                <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border border-blue-500/20 flex flex-col justify-between">
                    <div>
                        <TrendingUp className="h-8 w-8 text-cyan-400 mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">Audience Sentiment</h3>
                        <p className="text-sm text-slate-400">Predicted reaction from Mass audience in Tamil Nadu.</p>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold">
                                <span className="text-slate-300">GOOSEBUMPS</span>
                                <span className="text-cyan-400">92%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-cyan-400 rounded-full" style={{ width: '92%' }} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold">
                                <span className="text-slate-300">ENGAGEMENT</span>
                                <span className="text-blue-400">88%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-400 rounded-full" style={{ width: '88%' }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
