# EmotionScript Studio 🎬✨

An advanced AI-powered web application that generates 100% human-like, emotionally rich, viral-ready social media scripts.

## Features 🚀

### Core Capabilities
- **🎭 5 Content Categories**
  - 🎬 Movie Scripts
  - 🏏 Cricket Commentary
  - 🎭 Entertainment
  - ❤️ Real-Life Emotional Stories
  - 🔥 Motivation

### Emotion Types
- 😢 Sad & Touching
- 🌟 Inspirational
- 😤 Angry & Powerful
- 😂 Funny & Humorous
- 🎞️ Nostalgic
- 🤯 Goosebumps & Shocking

### Script Styles
- 🎯 Reel Hook (stops scrolling)
- 📖 Storytelling
- 💬 Dialogue
- 🎙️ Commentary
- 🔊 Voice-over

### Advanced Features
- ✅ Emotion Intensity Slider (1-10)
- ✅ "Make it More Cinematic" Toggle
- ✅ "Add Goosebumps Ending" Option
- ✅ Multiple Language Support (English, Tamil, Mixed)
- ✅ Smart Script History
- ✅ Copy to Clipboard
- ✅ Download as Text File
- ✅ Audience-Targeted Generation

## Generated Script Structure

Each generated script includes:

1. **🔥 Viral Hook** - 1-2 powerful opening lines that stop scrolling
2. **🎬 Main Script** - Emotionally structured storytelling with natural pacing
3. **⏸ Pause Suggestions** - Strategic pauses for dramatic effect
4. **🎵 Background Music** - Specific music/artist recommendations
5. **🎭 Emotion Tone Direction** - Exact delivery instructions
6. **😊 Emoji Suggestions** - Relevant emojis for social media
7. **📊 Word Count** - Optimized for short-form content

## Tech Stack

### Frontend
- **React 18** - UI Framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Responsive design
- **Lucide React** - Beautiful icons
- **Vite** - Lightning-fast build tool

### Storage
- **LocalStorage** - Script history management
- **JSON** - Data serialization

## Pages

### 1. Landing Page
- Hero section with compelling headline
- Feature showcase
- Social proof (stats)
- Call-to-action buttons
- Example scripts preview

### 2. Generator Page
- Input form with all customization options
- Real-time script generation
- Copy & Download functionality
- Local storage integration

### 3. History Page
- View all previously generated scripts
- Search functionality
- Category filtering
- Quick access to script details
- Delete script option

## How It Works

1. **Select Category** - Choose from 5 categories (Movie, Cricket, Entertainment, Life, Motivation)
2. **Pick Emotion** - Select from 6 emotion types
3. **Choose Style** - Pick your script style (Hook, Storytelling, Dialogue, etc.)
4. **Set Audience** - Target demographic (Youth, Family, Mass, Sports Fans, Movie Lovers)
5. **Enter Topic** - Describe your story or idea
6. **Adjust Settings** - Intensity, cinematic mode, goosebumps ending
7. **Generate** - Click to create your viral script
8. **Use & Save** - Copy, download, or save to history

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── App.tsx                 # Main app component with navigation
├── pages/
│   ├── LandingPage.tsx     # Home page
│   ├── GeneratorPage.tsx   # Script generator
│   └── HistoryPage.tsx     # Script history
├── components/
│   └── ScriptOutput.tsx    # Script display component
├── services/
│   └── scriptGenerator.ts  # AI script generation logic
├── utils/
│   └── cn.ts               # Utility functions
├── index.css               # Tailwind imports
└── main.tsx                # Entry point
```

## Script Generation Engine

The app uses intelligent prompt engineering to generate scripts that sound 100% human-written:

- **Dynamic Templates** - Different templates for each category
- **Emotion-Aware** - Tone adjusts based on emotion type
- **Cinematic Language** - Optional dramatic enhancements
- **Pause Insertion** - Strategic breathing room
- **Intensity Levels** - 1-10 scale for emotional depth
- **Audience Targeting** - Language matches target demographic

## Usage Examples

### Movie Script
```
🔥 Hook: "He lost everything. But what he found next, nobody expected."

🎬 Main Script:
His entire world was crashing down...
(Pause)
People said he was finished...
```

### Motivation Script
```
🔥 Hook: "You think you're at the bottom? No. You're at the starting line."

🎬 Main Script:
Your pain is your power.
Your failures are your foundation...
```

## Features Coming Soon

- 🤖 Real LLM API Integration (OpenAI/Claude)
- 👤 User Accounts & Authentication
- 🔐 Cloud Storage
- 💎 Premium Features
- 🎨 Customizable Templates
- 📊 Analytics Dashboard
- 🌍 Trending Topics
- 🎬 Video Script Export

## Performance

- **Build Size**: ~260 KB (gzipped: ~76 KB)
- **Load Time**: < 1 second
- **Script Generation**: Instant
- **Storage**: LocalStorage (no server required)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Contributing

This is an AI-powered creative studio. Feel free to extend with:
- Additional categories
- New emotion types
- Custom templates
- Real API integration

## License

MIT - Feel free to use and modify

## Credits

Built with ❤️ for content creators and storytellers

---

**EmotionScript Studio** - Where Human Creativity Meets AI Power 🚀✨
