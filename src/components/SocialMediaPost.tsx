import { useState, useRef, useCallback } from 'react';
import {
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  Upload,
  ImagePlus,
  Hash,
  Sparkles,
  Download,
  Copy,
  CheckCheck,
  Camera,
  Share2,
  Type,
  X,
  Linkedin,
  Globe,
} from 'lucide-react';
import html2canvas from 'html2canvas';

interface SocialPostParams {
  script: string;
  hook: string;
  topic: string;
  category: string;
  emotion: string;
}

interface SocialMediaPostProps {
  params: SocialPostParams;
}

// ─── Thanglish headline generator ────────────────────────────────────────────
const thanglishHeadlines: Record<string, string[]> = {
  movie: [
    'Ippo Paaru 🎬 Ellaarum Paakanum!',
    'Scene-ah Paarunga 😱 Vera Level!',
    'Ithuthan Scene 🔥 Miss Pannatheenga!',
    'Cinema Mela Battle Starts Now ⚔️',
    'Onnu Solren 🎞️ Neenga Ready-aa?',
  ],
  cricket: [
    'Dei Dei Dei! 🏏 Boundary Marana Hit!',
    'Last Ball Last Over — Un Heartbeat👊',
    'Kandaa? Oru Ball Anaiyum World 🌍',
    'SIX! SIX! SIX! 🏏 Maama Level!',
    'Win Panrom Da! 💪 Trust the GAME!',
  ],
  entertainment: [
    'Indha Scene Paatha Neenga Vizhuveenga 😂🔥',
    'Semma Entertainment Waiting-aa? Itho!',
    'Pakkarama Parunga — Irukkaanga! 🎭',
    'Siricha Gundu! 😂 Ready-aa?',
    'Trending Start-aa? Ippo Paaru!',
  ],
  life: [
    'Oru Ammai Story — Tears Guarantee 😭❤️',
    'Life Ipadee Irukku Machan 😔',
    'Reality Check 👇 Kanneer Warning!',
    'Indha Oru Kadhai Maarum Unna 💙',
    'Kanavugal Romba Asai-aa? Paaru 🌟',
  ],
  motivation: [
    'Poi Iruka? Stop! Ippo Paaru 🔥',
    'Inniki Thottu Naalai Velluvom 💪',
    'Ketta Vaarthai Illai — Podaa! 🚀',
    'Uzu Uzu! Vara Pora Nee Thaan! 🌟',
    'Thaatha Sonna Vaarthai 💡 Gold!',
  ],
};

const platformHashtags: Record<string, Record<string, string[]>> = {
  instagram: {
    movie: ['#Tamilcinema', '#Kollywood', '#TamilReels', '#CinemaScene', '#ViraалPost', '#TamilContent', '#RealTalk', '#SceneAlert'],
    cricket: ['#IPL2025', '#TeamIndia', '#CricketLovers', '#TamilCricket', '#SixAlert', '#Craze', '#TamilReels'],
    life: ['#RealStory', '#TamilLife', '#Feels', '#EmotionalContent', '#TamilReels', '#Uyirae', '#Kadhal'],
    motivation: ['#Motivation', '#TamilMotivation', '#NeverGiveUp', '#HustleTamil', '#FireEmoji', '#GoalSetter'],
    entertainment: ['#TamilMemes', '#Entertainment', '#FunnyContent', '#TrendingNow', '#Lollu', '#Comedy'],
  },
  youtube: {
    movie: ['#TamilCinema', '#MovieReview', '#KollywoodShorts', '#YTshorts', '#Trending'],
    cricket: ['#CricketShorts', '#IPLHighlights', '#YTshorts', '#CricketFever'],
    life: ['#LifeStory', '#Emotional', '#YTshorts', '#TrueStory'],
    motivation: ['#MotivationShorts', '#Success', '#YTshorts', '#Inspiration'],
    entertainment: ['#EntertainmentShorts', '#Trending', '#YTshorts', '#Fun'],
  },
  facebook: {
    movie: ['#TamilCinema', '#Kollywood', '#MovieLovers'],
    cricket: ['#CricketFans', '#TeamIndia', '#IPL'],
    life: ['#RealLife', '#Emotional', '#TrueStory'],
    motivation: ['#Motivation', '#Success', '#Inspiration'],
    entertainment: ['#Entertainment', '#Fun', '#Trending'],
  },
  tiktok: {
    movie: ['#TamilTikTok', '#cinema', '#kollywood', '#fyp', '#tamilreels'],
    cricket: ['#cricket', '#ipltiktok', '#fyp', '#tamilsports'],
    life: ['#realstory', '#emotional', '#fyp', '#tamillife'],
    motivation: ['#motivation', '#fyp', '#success', '#tamilmotivation'],
    entertainment: ['#entertainment', '#funny', '#fyp', '#tamilcomedy'],
  },
  twitter: {
    movie: ['#Kollywood', '#TamilCinema', '#MovieTweets', '#FilmTwitter'],
    cricket: ['#Cricket', '#TeamIndia', '#IPL2025', '#CricketTwitter'],
    life: ['#RealStory', '#Emotional', '#TrueLife'],
    motivation: ['#Motivation', '#Success', '#MondayMotivation'],
    entertainment: ['#Entertainment', '#Trending', '#Funny'],
  },
  linkedin: {
    movie: ['#TamilCinema', '#Storytelling', '#ContentStrategy', '#TamilCulture', '#Inspiration'],
    cricket: ['#CricketStrategy', '#Leadership', '#TeamIndia', '#IPL2025', '#SportsAnalytics'],
    life: ['#LifeLessons', '#Resilience', '#PersonalGrowth', '#TamilCommunity', '#Mindset'],
    motivation: ['#Motivation', '#SuccessMindset', '#ProfessionalGrowth', '#Hustle', '#TamilLeadership'],
    entertainment: ['#DigitalMedia', '#TrendingTamil', '#Networking', '#Creativity'],
  },
};

const platformConfig = {
  instagram: {
    name: 'Instagram',
    icon: Instagram,
    gradient: 'from-purple-500 via-pink-500 to-orange-400',
    bg: 'bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-400',
    textColor: 'text-white',
    charLimit: 2200,
    aspectRatio: '1:1',
    badge: '📸 Post',
  },
  youtube: {
    name: 'YouTube Shorts',
    icon: Youtube,
    gradient: 'from-red-600 to-red-500',
    bg: 'bg-gradient-to-r from-red-600 to-red-500',
    textColor: 'text-white',
    charLimit: 5000,
    aspectRatio: '9:16',
    badge: '📹 Shorts',
  },
  facebook: {
    name: 'Facebook',
    icon: Facebook,
    gradient: 'from-blue-600 to-blue-500',
    bg: 'bg-gradient-to-r from-blue-600 to-blue-500',
    textColor: 'text-white',
    charLimit: 63206,
    aspectRatio: '1:1',
    badge: '👤 Post',
  },
  tiktok: {
    name: 'TikTok',
    icon: Camera,
    gradient: 'from-slate-900 via-pink-500 to-cyan-400',
    bg: 'bg-gradient-to-tr from-slate-900 via-pink-500 to-cyan-400',
    textColor: 'text-white',
    charLimit: 2200,
    aspectRatio: '9:16',
    badge: '🎵 Video',
  },
  twitter: {
    name: 'Twitter / X',
    icon: Twitter,
    gradient: 'from-gray-900 to-gray-700',
    bg: 'bg-gradient-to-r from-gray-900 to-gray-700',
    textColor: 'text-white',
    charLimit: 280,
    aspectRatio: '16:9',
    badge: '🐦 Tweet',
  },
  linkedin: {
    name: 'LinkedIn',
    icon: Linkedin,
    gradient: 'from-blue-700 to-indigo-800',
    bg: 'bg-gradient-to-r from-blue-700 to-indigo-800',
    textColor: 'text-white',
    charLimit: 3000,
    aspectRatio: '1.91:1',
    badge: '💼 Professional',
  },
};

type Platform = keyof typeof platformConfig;

export function SocialMediaPost({ params }: SocialMediaPostProps) {
  const { script, hook, topic, category, emotion } = params;

  const [platform, setPlatform] = useState<Platform>('instagram');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedHeadline, setSelectedHeadline] = useState<string>('');
  const [customCaption, setCustomCaption] = useState<string>('');
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showGlobalHub, setShowGlobalHub] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);

  const cfg = platformConfig[platform];
  const PlatformIcon = cfg.icon;

  // Pick random headline on platform or category change
  const getHeadlines = () => {
    const heads = thanglishHeadlines[category] ?? thanglishHeadlines['movie'];
    return heads;
  };

  const buildCaption = (targetPlatform: Platform = platform) => {
    const headline = selectedHeadline || getHeadlines()[0];
    const tags = (platformHashtags[targetPlatform]?.[category] ?? platformHashtags['instagram']['movie']).join(' ');
    const emoticon = emotion === 'sad' ? '😢' : emotion === 'funny' ? '😂' : emotion === 'angry' ? '🔥' : '🌟';
    const cleanHook = hook.replace(/"/g, '');
    const baseBody = customCaption || script;

    switch (targetPlatform) {
      case 'twitter':
        return `${emoticon} ${cleanHook}\n\n${tags}`;
      case 'linkedin':
        return `📢 ${headline}\n\n${cleanHook}\n\nTopical Insight on ${topic}:\n${baseBody}\n\n${tags}`;
      case 'instagram':
        return `✨ ${headline}\n\n${cleanHook}\n\n${baseBody.slice(0, 150)}...\n\n👇 Check the link in bio for the full story!\n\n${tags}`;
      case 'tiktok':
        return `🔥 ${headline}\n\n${cleanHook}\n\nWait for the twist! 😱\n\n${tags} #fyp #viral`;
      case 'youtube':
        return `📹 ${headline}\n\n${cleanHook}\n\n${baseBody.slice(0, 130)}...\n\n🔔 SUBSCRIBE for more daily ${category} clips!\n\n${tags}`;
      case 'facebook':
        return `${headline}\n\n${cleanHook}\n\n${baseBody}\n\nWhat are your thoughts on this? Let us know below! 👇\n\n${tags}`;
      default:
        return `${headline}\n\n${cleanHook}\n\n${baseBody}\n\n${tags}`;
    }
  };

  const caption = buildCaption();

  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setPlatform('linkedin'); // Auto-switch to LinkedIn for professional card generation
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleImageUpload(e.target.files[0]);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files[0]) handleImageUpload(e.dataTransfer.files[0]);
  }, []);

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  const handleCopyAll = () => {
    const allCaptions = (Object.keys(platformConfig) as Platform[]).map(p => {
      return `--- ${platformConfig[p].name.toUpperCase()} ---\n${buildCaption(p)}\n`;
    }).join('\n');
    navigator.clipboard.writeText(allCaptions);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  const handleDownloadCard = async () => {
    if (!previewCardRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(previewCardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      });
      const link = document.createElement('a');
      link.download = `${platform}-post-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      console.error(e);
    } finally {
      setDownloading(false);
    }
  };

  const headlines = getHeadlines();

  return (
    <div className="mt-8 space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-pink-500 to-orange-400 rounded-lg">
          <Share2 className="h-5 w-5 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-white">Social Media Post Creator</h2>
          <p className="text-sm text-slate-400">Upload pic · Choose platform · Get Thanglish caption</p>
        </div>
        <button
          onClick={() => setShowGlobalHub(!showGlobalHub)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all border ${showGlobalHub
            ? 'bg-purple-500 border-purple-400 text-white shadow-lg shadow-purple-500/20'
            : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
        >
          <Globe className={`h-4 w-4 ${showGlobalHub ? 'animate-spin-slow' : ''}`} />
          {showGlobalHub ? 'Back to Editor' : 'View All Platforms'}
        </button>
      </div>

      {showGlobalHub ? (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Hub Header */}
          <div className="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
            <div>
              <h3 className="text-lg font-bold text-white">Multi-Platform Script Hub</h3>
              <p className="text-sm text-slate-400">Optimized captions for all your social networks.</p>
            </div>
            <button
              onClick={handleCopyAll}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-500 text-white font-bold hover:bg-purple-600 transition-all shadow-lg shadow-purple-500/30"
            >
              {copiedCaption ? <CheckCheck className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedCaption ? 'Copied Everything!' : 'Copy All Versions'}
            </button>
          </div>

          {/* Grid of Platforms */}
          <div className="grid md:grid-cols-2 gap-4">
            {(Object.keys(platformConfig) as Platform[]).map((p) => {
              const cfg = platformConfig[p];
              const Icon = cfg.icon;
              const pCaption = buildCaption(p);
              return (
                <div key={p} className="p-5 rounded-2xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition-all group border-l-4" style={{ borderLeftColor: p === 'instagram' ? '#e1306c' : p === 'youtube' ? '#ff0000' : p === 'linkedin' ? '#0077b5' : p === 'tiktok' ? '#00f2ea' : p === 'facebook' ? '#1877f2' : '#1da1f2' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${cfg.gradient}`}>
                        <Icon className="h-4 w-4 text-white" />
                      </div>
                      <span className="font-bold text-white">{cfg.name}</span>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(pCaption);
                        // Using copiedCaption for global feedback since it's cleaner
                        setCopiedCaption(true);
                        setTimeout(() => setCopiedCaption(false), 2000);
                      }}
                      className="p-2 rounded-lg bg-slate-700 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-700/50">
                    <p className="text-xs font-mono text-slate-400 whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                      {pCaption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* ── LEFT: Controls ─────────────────────────── */}
          <div className="space-y-6">

            {/* Platform Selector */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                📱 Choose Platform
              </label>
              <div className="grid grid-cols-6 gap-2">
                {(Object.keys(platformConfig) as Platform[]).map((p) => {
                  const Ic = platformConfig[p].icon;
                  return (
                    <button
                      key={p}
                      onClick={() => setPlatform(p)}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border-2 ${platform === p
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-slate-700 bg-slate-800 hover:border-slate-500'
                        }`}
                    >
                      <Ic className={`h-5 w-5 ${platform === p ? 'text-purple-400' : 'text-slate-400'}`} />
                      <span className={`text-[10px] font-medium ${platform === p ? 'text-purple-300' : 'text-slate-400'}`}>
                        {platformConfig[p].name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className={`mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${cfg.gradient} text-white`}>
                <PlatformIcon className="h-3 w-3" />
                {cfg.badge} · {cfg.aspectRatio} · {cfg.charLimit.toLocaleString()} chars
              </div>
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                <ImagePlus className="inline h-4 w-4 mr-1 text-pink-400" />
                Upload Your Photo
              </label>
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative rounded-xl border-2 border-dashed cursor-pointer transition-all ${isDragging
                  ? 'border-purple-400 bg-purple-500/10'
                  : uploadedImage
                    ? 'border-green-500/60 bg-green-500/5'
                    : 'border-slate-600 bg-slate-800/50 hover:border-slate-400'
                  }`}
              >
                {uploadedImage ? (
                  <div className="relative">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); setUploadedImage(null); }}
                      className="absolute top-2 right-2 p-1 rounded-full bg-slate-900/80 text-white hover:bg-red-500 transition"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-slate-900/80 text-green-400 text-xs font-medium">
                      ✓ Photo ready
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 gap-3">
                    <div className="p-3 rounded-full bg-slate-700/50">
                      <Upload className="h-6 w-6 text-slate-400" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-slate-300 font-medium">Drag & drop or click to upload</p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP supported</p>
                    </div>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </div>
            </div>

            {/* Thanglish Headline Selector */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                <Type className="inline h-4 w-4 mr-1 text-yellow-400" />
                Thanglish Headline (Instagram Title)
              </label>
              <div className="space-y-2">
                {headlines.map((h, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedHeadline(h)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition border ${selectedHeadline === h
                      ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 border-purple-500/60 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                  >
                    {selectedHeadline === h ? '✅ ' : '  '}{h}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Caption */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                ✏️ Custom Caption (Optional)
              </label>
              <textarea
                value={customCaption}
                onChange={(e) => setCustomCaption(e.target.value)}
                placeholder="Add your personal touch here… (leave blank to auto-use script)"
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition resize-none h-20 text-sm"
              />
            </div>
          </div>

          {/* ── RIGHT: Preview + Actions ──────────────── */}
          <div className="space-y-4">

            {/* Simplified Media & Title View */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-200">
                🎥 Media & Title Preview
              </label>

              <div
                ref={previewCardRef}
                className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 overflow-hidden"
              >
                <div className="flex flex-col gap-6">
                  {/* Title Section */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-purple-400 uppercase tracking-widest">Selected Headline</p>
                    <h3 className="text-2xl font-black text-white leading-tight">
                      {selectedHeadline || headlines[0]}
                    </h3>
                  </div>

                  {/* Photo Display */}
                  <div className="relative group">
                    {uploadedImage ? (
                      <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/10">
                        <img
                          src={uploadedImage}
                          alt="Post visual"
                          className="w-full object-contain max-h-[500px] bg-slate-900"
                        />
                        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold">
                          {cfg.name.toUpperCase()} ASSET
                        </div>
                      </div>
                    ) : (
                      <div className={`aspect-video rounded-xl flex flex-col items-center justify-center bg-gradient-to-br ${cfg.gradient} opacity-20 border-2 border-dashed border-white/20`}>
                        <Camera className="h-10 w-10 text-white mb-2 opacity-40" />
                        <p className="text-sm text-white/40 font-medium">Upload a photo to see it here</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Full Content Paragraph */}
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 overflow-hidden shadow-inner">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 bg-slate-900/30">
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4 text-blue-400" />
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Long-form Caption Content</span>
                </div>
                <span className={`text-xs font-mono font-bold ${caption.length > cfg.charLimit ? 'text-red-400' : 'text-slate-400'}`}>
                  {caption.length}/{cfg.charLimit} chars
                </span>
              </div>
              <div className="p-6 max-h-80 overflow-y-auto bg-slate-900/20">
                <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap italic opacity-90">
                  {caption}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleCopyCaption}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${copiedCaption
                  ? 'bg-green-500/20 text-green-300 border border-green-500/50'
                  : 'bg-slate-700 text-slate-200 hover:bg-slate-600 border border-slate-600'
                  }`}
              >
                {copiedCaption ? <CheckCheck className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedCaption ? 'Copied!' : 'Copy Caption'}
              </button>

              <button
                onClick={handleDownloadCard}
                disabled={downloading}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/30 transition-all disabled:opacity-60"
              >
                {downloading ? (
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                {downloading ? 'Saving Asset...' : 'Save Media Asset'}
              </button>
            </div>

            {/* Posting Tips */}
            <div className="rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-4">
              <p className="text-xs font-semibold text-purple-300 mb-2">
                🚀 {cfg.name} Pro Tips
              </p>
              <ul className="space-y-1">
                {platform === 'instagram' && [
                  '📌 Post Stories with swipe-up link after uploading',
                  '⏰ Best time: 6PM–9PM for max Tamil audience reach',
                  '🔁 Repost to Reel + Story for double engagement',
                ].map((t, i) => <li key={i} className="text-xs text-slate-400">• {t}</li>)}
                {platform === 'youtube' && [
                  '📌 Add end screen elements for Shorts → Long-form',
                  '⏰ Best upload: 5PM–8PM weekdays',
                  '🔤 Use chapters in description',
                ].map((t, i) => <li key={i} className="text-xs text-slate-400">• {t}</li>)}
                {platform === 'facebook' && [
                  '📌 Tag friends for organic reach boost',
                  '⏰ Best: 1PM–4PM for Tamil family audience',
                  '📢 Share to Groups for viral reach',
                ].map((t, i) => <li key={i} className="text-xs text-slate-400">• {t}</li>)}
                {platform === 'tiktok' && [
                  '📌 Add trending audio before uploading',
                  '⏰ Post at 9AM or 9PM for FYP boost',
                  '🎵 Use Tamil + English trending sounds',
                ].map((t, i) => <li key={i} className="text-xs text-slate-400">• {t}</li>)}
                {platform === 'twitter' && [
                  '📌 Thread will 10x your reach — post parts 1-5',
                  '⏰ Best: 8AM–10AM or 6PM–8PM',
                  '🔁 Retweet within the first hour',
                ].map((t, i) => <li key={i} className="text-xs text-slate-400">• {t}</li>)}
                {platform === 'linkedin' && [
                  '📌 Share to your professional network + your Daily Feed',
                  '⏰ Best time: Tuesdays & Wednesdays 9AM–12PM',
                  '🤝 Tag 2-3 industry leaders for professional engagement',
                ].map((t, i) => <li key={i} className="text-xs text-slate-400">• {t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
