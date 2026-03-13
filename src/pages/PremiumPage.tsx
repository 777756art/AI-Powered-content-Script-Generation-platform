import { Zap, Check, Shield, Star, Sparkles, Crown, Rocket } from 'lucide-react';

export function PremiumPage() {
    const plans = [
        {
            name: 'Basic',
            price: '$0',
            desc: 'Start creating amazing content',
            features: ['5 Script Generations/day', 'Standard Emotion Modes', 'Social Media Captioning', 'Basic Analytics'],
            button: 'Current Plan',
            popular: false,
            color: 'from-slate-700 to-slate-800',
            textColor: 'text-slate-400'
        },
        {
            name: 'Pro',
            price: '$19',
            desc: 'For professional creators',
            features: [
                'Unlimited Script Generations',
                'Advanced Cinematic Modes',
                'HD AI Voiceover Exports',
                'Full Teleprompter Studio',
                'Viral Analytics Dashboard',
                'Marketplace Discounts'
            ],
            button: 'Upgrade to Pro',
            popular: true,
            color: 'from-purple-600 to-indigo-700',
            textColor: 'text-white'
        },
        {
            name: 'Studio',
            price: '$49',
            desc: 'Team and agency power',
            features: [
                'Everything in Pro',
                'Custom Voice Cloning',
                'Bulk Script Generation',
                'Early Access to Features',
                'Dedicated Account Manager',
                'White-label Assets'
            ],
            button: 'Contact Sales',
            popular: false,
            color: 'from-emerald-600 to-teal-700',
            textColor: 'text-white'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-black uppercase tracking-widest mb-6">
                    <Crown className="h-3.5 w-3.5" />
                    Premium Access
                </div>
                <h1 className="text-5xl font-black text-white mb-4 tracking-tight">Level Up Your Content Game</h1>
                <p className="text-slate-400 text-xl max-w-2xl mx-auto">
                    Unlock professional tools, unlimited generations, and viral growth features.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`relative rounded-[32px] border ${plan.popular ? 'border-purple-500 scale-105 z-10' : 'border-slate-800'} bg-slate-800/50 p-8 flex flex-col transition-all hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-purple-500/10`}
                    >
                        {plan.popular && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-purple-500/30">
                                Most Popular Choice
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className={`text-2xl font-bold mb-1 ${plan.popular ? 'text-white' : 'text-slate-300'}`}>{plan.name}</h3>
                            <p className="text-sm text-slate-500">{plan.desc}</p>
                        </div>

                        <div className="mb-8 flex items-baseline gap-1">
                            <span className="text-4xl font-black text-white">{plan.price}</span>
                            <span className="text-slate-500 text-sm font-bold">/month</span>
                        </div>

                        <ul className="space-y-4 mb-10 flex-1">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                                    <div className={`mt-0.5 p-0.5 rounded-full ${plan.popular ? 'bg-purple-500/20 text-purple-400' : 'bg-slate-700 text-slate-500'}`}>
                                        <Check className="h-3.5 w-3.5" />
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${plan.name === 'Basic' ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : plan.popular ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30 hover:scale-[1.02] active:scale-95' : 'bg-white text-slate-900 hover:bg-slate-200 hover:scale-[1.02] active:scale-95'}`}>
                            {plan.button}
                        </button>
                    </div>
                ))}
            </div>

            {/* Trusted By / Security section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 p-12 rounded-[40px] bg-slate-800/30 border border-slate-700/50 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-2xl">
                        <Shield className="h-8 w-8 text-blue-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">Secure Payment</h4>
                        <p className="text-xs text-slate-400">Encrypted transactions via Stripe & Razorpay.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-pink-500/10 rounded-2xl">
                        <Star className="h-8 w-8 text-pink-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">Priority Support</h4>
                        <p className="text-xs text-slate-400">24/7 technical help for Pro and Studio users.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-cyan-500/10 rounded-2xl">
                        <Rocket className="h-8 w-8 text-cyan-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">Instant Activation</h4>
                        <p className="text-xs text-slate-400">Upgrade your account and start generating instantly.</p>
                    </div>
                </div>
            </div>

            {/* FAQ Preview */}
            <div className="mt-32 text-center max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center justify-center gap-3">
                    <Sparkles className="h-6 w-6 text-purple-400" />
                    Frequently Asked Questions
                </h3>
                <div className="space-y-4 text-left">
                    <div className="p-6 rounded-2xl bg-slate-800/20 border border-slate-700/50">
                        <h4 className="font-bold text-slate-200 mb-2">Can I cancel my subscription any time?</h4>
                        <p className="text-sm text-slate-400">Yes, you can cancel your subscription from your account settings at any moment. Your Pro features will remain active until the end of your billing cycle.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-slate-800/20 border border-slate-700/50">
                        <h4 className="font-bold text-slate-200 mb-2">Do you offer students a discount?</h4>
                        <p className="text-sm text-slate-400">Absolutely! We support students in Tamil Nadu learning content creation. Reach out to our support with your ID for a special 50% discount.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
