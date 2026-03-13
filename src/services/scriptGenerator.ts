interface ScriptGenerationParams {
  category: string;
  emotion: string;
  style: string;
  audience: string;
  language: string;
  topic: string;
  intensityLevel: number;
  makeMoreCinematic: boolean;
  addGoosebumps: boolean;
}

interface GeneratedScript {
  hook: string;
  hookVariations: {
    text: string;
    strategy: string;
    score: number;
  }[];
  mainScript: string;
  directorScript: string;
  visualIdeas: string[];
  pauseSuggestions: string[];
  musicSuggestion: string;
  emotionTone: string;
  emojiSuggestions: string[];
  wordCount: number;
  contentIdeas: string[];
  longParagraph: string;
}

const musicSuggestions: { [key: string]: string } = {
  sad: 'Soft piano or emotional strings (Anirudh - Tujhe Kitna Chahne Lage or Hans Zimmer)',
  inspirational: 'Uplifting orchestral with drums (Zimmer, Jungkook - Euphoria)',
  angry: 'Heavy drums and intense bass (Epic orchestral or EDM)',
  funny: 'Light and playful background music with comedic timing',
  nostalgic: 'Sentimental acoustic with memory-evoking melodies',
  goosebumps: 'Intense dramatic strings building to a climax',
};

const emojiSuggestions: { [key: string]: string[] } = {
  sad: ['😢', '💔', '😭', '🌧️', '💙'],
  inspirational: ['🌟', '💪', '🔥', '🚀', '🎯'],
  angry: ['😤', '🔥', '💢', '⚡', '😡'],
  funny: ['😂', '🤣', '😅', '🎪', '🎭'],
  nostalgic: ['🎞️', '📸', '🕰️', '💭', '❤️'],
  goosebumps: ['🤯', '😲', '⚡', '🎬', '🌪️'],
};

export async function generateScript(
  params: ScriptGenerationParams
): Promise<GeneratedScript> {
  return generateDemoScript(params);
}

function generateDemoScript(params: ScriptGenerationParams): GeneratedScript {
  const {
    category,
    emotion,
    intensityLevel,
    makeMoreCinematic,
    addGoosebumps,
    topic,
  } = params;

  const cleanTopic = topic.trim() || 'this story';
  const displayTopic = cleanTopic.length > 50 ? cleanTopic.substring(0, 47) + '...' : cleanTopic;

  const defaultTemplates = {
    movie: {
      hook: `"He lost everything. (Pause) But what he found next in this story about ${displayTopic}, nobody expected."`,
      script: `The world of ${displayTopic} was crashing down. The dreams built for years... gone in a moment.

(Pause for breath)

People said ${displayTopic} was finished. Done. Over.

But they didn't know what was coming next.

Inside that darkness, something related to ${displayTopic} was growing. Something they couldn't see.

(Long dramatic pause)

The focus shifted. Not because it was easy. Because ${displayTopic} deserved better.

And when the truth finally stood up... the whole game changed.

${makeMoreCinematic ? 'The camera pulls back. The music swells. The comeback begins.' : ''}
${addGoosebumps ? `\n(Final twist pause)\n\nBut there was one secret about ${displayTopic}. One thing nobody knew. And when it came out... everything shattered again.` : ''}`,
    },
    cricket: {
      hook: `"The entire stadium is holding their breath for ${displayTopic}. One ball. One moment. Everything on the line."`,
      script: `The pressure for ${displayTopic} is IMMENSE. 

Six balls left. Two runs needed. The bowler sprints in for ${displayTopic}.

(Pause)

The bat swings. The crowd ROARS for ${displayTopic}.

The ball explodes into the night sky. Into the legend of ${displayTopic}. Into history.

Four more runs. But wait—

(Dramatic pause)

The run for ${displayTopic} continues. He runs like lightning. The fielder dives. The ball flies.

(Pause)

AND ${displayTopic.toUpperCase()} IS THE WINNER.

${makeMoreCinematic ? 'The slow motion replays. The tears. The redemption arc. The victory lap.' : ''}
${addGoosebumps ? `\n(Unexpected turn)\n\nBut the victory in ${displayTopic} tasted different. Because tomorrow... a bigger battle awaited.` : ''}`,
    },
    entertainment: {
      hook: `"She walked into the room for ${displayTopic} and everything changed. Nobody saw it coming."`,
      script: `The room went silent when ${displayTopic} was mentioned. 

Everyone looked. Everyone whispered. Everyone judged ${displayTopic}.

But she didn't care about ${displayTopic}.

(Pause)

She had a plan for ${displayTopic}. A crazy, wild, impossible plan.

And she was about to execute it.

Step by step. Voice by voice. Heart by heart for ${displayTopic}.

(Building pause)

They laughed at ${displayTopic} at first. Then they watched. Then... they couldn't look away.

Because what she did for ${displayTopic} next was pure magic.

${makeMoreCinematic ? 'The spotlight hits. The music peaks. The transformation is complete.' : ''}
${addGoosebumps ? `\nAnd just when everyone thought it was over... she revealed the biggest secret of ${displayTopic} fall.` : ''}`,
    },
    life: {
      hook: `"She gave everything away for ${displayTopic}. Her life. Her dreams. Her future."`,
      script: `Every sacrifice in the name of ${displayTopic} is a silent scream.

Nobody sees the pain of ${displayTopic}. Nobody knows the struggles. Nobody understands the weight.

(Pause)

But she carried ${displayTopic}. Day after day. Year after year.

Not for recognition. Not for praise.

Just because ${displayTopic} doesn't keep score.

(Emotional pause)

And then one day... the world looked back at ${displayTopic}.

And finally, FINALLY, they understood.

What happened with ${displayTopic}. Who she was. Why she loved.

${makeMoreCinematic ? 'The tears fall. The hug is eternal. The love is vindicated.' : ''}
${addGoosebumps ? `\nBut ${displayTopic} was already slipping away. And in that moment, he realized... it was too late.` : ''}`,
    },
    motivation: {
      hook: `"You think ${displayTopic} is at the bottom? No. You're at the starting line."`,
      script: `Your pain in ${displayTopic} is your power.

Your failures in ${displayTopic} are your foundation.

Your doubts about ${displayTopic} are the fuel for your fire.

(Pause)

People want to see you succeed in ${displayTopic} TOMORROW.

But you need to build the work for ${displayTopic} TODAY.

Not perfect. Not ready. Not confident.

Just START ${displayTopic}.

(Powerful pause)

Because every legend of ${displayTopic} started as a nobody with a dream.

And every dream of ${displayTopic} started with one step.

Today is your one step towards ${displayTopic}.

${makeMoreCinematic ? 'Rise. Burn. Conquer. Become unstoppable.' : ''}
${addGoosebumps ? `\nBut the real plot twist? Success in ${displayTopic} comes to those who never give up... even when it gets harder.` : ''}`,
    }
  };

  const tamilTemplates = {
    movie: {
      hook: `"${displayTopic} பத்தி ஒரு கதை. அவருக்கு இருந்த எல்லாமே போச்சு. (நிறுத்தம்) ஆனா அதுக்கு அப்பறம் ஒன்னு கௌம்போச்சு பாரு, அத யாருமே எதிர்பார்க்கல."`,
      script: `${displayTopic} விஷயத்துல ஒரு நிமிஷத்துல அவன் உலகம் தலைகீழா மாறுச்சு. கட்டின கனவெல்லாம் சுக்குநூறா உடையுது...

(மூச்சை இழுத்து விடுங்கள்)

எல்லாரும் சொன்னாங்க... ${displayTopic} முடிஞ்சிருச்சுன்னு.

ஆனா அவன் ${displayTopic} வச்சு இனிமேதான் ஆரம்பிக்கப்போறான்னு யாருக்கும் தெரியல.

அந்த இருட்டுக்குள்ள, ${displayTopic} பத்தி ஏதோ ஒன்னு வளர்ந்துகிட்டு இருந்துச்சு. யார் கண்ணுக்கும் தெரியாம.

(நீண்ட அமைதி)

தடுமாறி எந்திரிச்சான். அது ஈஸி கிடையாது. ஆனா ${displayTopic} க்காக அது மட்டும்தான் ஒரே வழி.

அவன் முழுசா எந்திரிச்சு நின்னப்போ... மொத்த ஆட்டமும் மாறிடுச்சு.

${makeMoreCinematic ? 'காமெரா பின்னாடி போகுது. பி.ஜி.எம் தெறிக்குது. வரலாறு ஆரம்பம்.' : ''}
${addGoosebumps ? `\n(கடைசி ட்விஸ்ட்)\n\nஆனா ${displayTopic} பத்தி ஒரே ஒரு ரகசியம் மட்டும் இருந்துச்சு. அது யாருக்கும் தெரியாது. அது வெளிய வந்தப்போ... சாம்ராஜ்யம் தரைமட்டமாச்சு.` : ''}`,
    },
    cricket: {
      hook: `"${displayTopic} க்காக ஸ்டேடியமே மூச்ச புடிச்சுக்கிட்டு நிக்குது. ஒரே ஒரு பால். இதுலதான் எல்லாமே இருக்கு."`,
      script: `${displayTopic} மேட்ச்ல பிரஷர் எகிறி அடிக்குது!

கடைசி 6 பால். ${displayTopic} ஜெயிக்க ரெண்டு ரன் வேணும். பவுலர் ஓடி வர்றான்.

(நிறுத்தம்)

பேட் சுழலுது... ${displayTopic} க்கான கூட்டத்தோட சத்தம் காத கிழிக்குது.

பால் வானத்தையே கிழிச்சுக்கிட்டு பறக்குது. இதான் ${displayTopic} சரித்திரம்.

நாலு ரன் போகுமா? ஆனா இருங்க—

(பயங்கரமான நிறுத்தம்)

மின்னல் வேகத்துல ஓடுறான். ${displayTopic} க்காக ஃபீல்டர் தாவி பிடிக்கிறான். பால் பறக்குது.

(நிறுத்தம்)

${displayTopic} ஜெயிச்சாச்சுயா!!

${makeMoreCinematic ? 'ஸ்லோ மோஷன்ல ரீப்ளே ஓடுது. கண்ணீர். வெற்றி. கொண்டாட்டம்.' : ''}
${addGoosebumps ? `\n(எதிர்பாராத திருப்பம்)\n\nஆனா ${displayTopic} வெற்றிக்கு வேற ஒரு ருசி இருந்துச்சு. ஏன்னா நாளைக்கு... இதவிட பெரிய போர் காத்துக்கிட்டு இருந்துச்சு.` : ''}`,
    },
    entertainment: {
      hook: `"${displayTopic} பத்தி அவ அந்த ரூம்குள்ள வந்ததுமே எல்லாம் மாறிடுச்சு. இத யாருமே எதிர்பார்க்கல."`,
      script: `மொத்த ரூமும் ${displayTopic} பத்தி அமைதியாச்சு.

எல்லாரும் ${displayTopic} பாக்குறாங்க. முணுமுணுக்கிறாங்க. தப்பா நினைக்குறாங்க.

ஆனா அவ ${displayTopic} பத்தி எதப்பத்தியும் கவலைப்படல.

(நிறுத்தம்)

அவகிட்ட ${displayTopic} க்காக ஒரு பிளான் இருந்துச்சு. பைத்தியக்காரத்தனமான பிளான்.

அதைத்தான் அவ ${displayTopic} ல செய்யப்போறா.

ஒவ்வொரு எட்டா. ஒவ்வொரு வார்த்தையா. ஒவ்வொரு மனசா.

(பில்டப்)

மொதல்ல எல்லாரும் ${displayTopic} பாத்து சிரிச்சாங்க. அப்பறம் உத்து பாத்தாங்க. கடைசில... கண் அசைக்காம பாத்தாங்க.

ஏன்னா அவ ${displayTopic} ல அடுத்து செஞ்சது வெறும் மேஜிக்!

${makeMoreCinematic ? 'ஸ்பாட்லைட் அடிக்குது. மியூசிக் எகிறி அடிக்குது. ஆட்டமே மாறிடுச்சு.' : ''}
${addGoosebumps ? `\nஎல்லாம் முடிஞ்சிருச்சுன்னு ${displayTopic} பத்தி நினைச்சப்போ... அவ ஒரு பெரிய ரகசியத்த உடைச்சா.` : ''}`,
    },
    life: {
      hook: `"${displayTopic} க்காக அவ தியாகம் பண்ணது வாழ்க்கைய மட்டும் இல்ல. தன் கனவு, எதிர்காலம்... எல்லாம்."`,
      script: `${displayTopic} க்காக பண்ற ஒவ்வொரு தியாகமும் சத்தம் இல்லாத அழுகை மாதிரி.

அந்த வலி யாருக்கும் தெரியாது. ${displayTopic} கஷ்டம் தெரியாது. அதோட பாரம் புரியாது.

(நிறுத்தம்)

ஆனா அவ ${displayTopic} சுமந்தா. ஒவ்வொரு நாளும். ஒவ்வொரு வருஷமும்.

யாரும் புகழணும்னு இல்ல. ${displayTopic} பெருமைக்காகவும் இல்ல.

ஏன்னா ${displayTopic} ல அன்பு எதையும் கணக்குப் பாக்காது.

(எமோஷனல்)

ஆனா ஒரு நாள்... ${displayTopic} உலகமே திரும்பி பாத்துச்சு.

கடைசியா, எல்லாருக்கும் புரிஞ்சிருச்சு.

${displayTopic} ல என்ன பண்ணா... அவ யாரு... அவ ஏன் அவ்ளோ அன்பா இருந்தான்னு.

${makeMoreCinematic ? 'கண்ணீர் வடியுது. கட்டிப்பிடிக்குறான். அன்பு ஜெயிச்சிருச்சு.' : ''}
${addGoosebumps ? `\nஆனா அப்போதைக்கு ${displayTopic} கை நழுவி போயிட்டா. அந்த நொடியிலதான் அவனுக்கு புரிஞ்சது... ரொம்ப லேட் ஆயிடுச்சுன்னு.` : ''}`,
    },
    motivation: {
      hook: `"${displayTopic} விஷயத்துல நீ பாதாளத்துல இருக்கன்னு நெனக்கிறியா? இல்ல. நீ ஆரம்பத்துல இருக்க."`,
      script: `${displayTopic} ல உன் வலிதான் உன்னோட ஆயுதம்.

உன் தோல்விதான் ${displayTopic} உன்னோட அஸ்திவாரம்.

${displayTopic} உன் மேல இருக்க சந்தேகம்தான் உன்ன எரிய வைக்கும் நெருப்பு.

(நிறுத்தம்)

நீ நாளைக்கே ${displayTopic} ஜெயிக்கணும்னு எல்லாரும் எதிர்பாப்பாங்க.

ஆனா நீ இன்னைக்கே ${displayTopic} க்காக உழைக்க ஆரம்பிக்கணும்.

பர்ஃபெக்ட்டா இருக்கணும்னு இல்ல. ரெடியா இருக்கணும்னு இல்ல.

${displayTopic} ல சும்மா ஆரம்மிடா!

(பவர்ஃபுல் பாஸ்)

ஏன்னா ${displayTopic} சரித்திரமும் ஒரு சாதாரண ஆள் கிட்ட இருந்துதான் ஆரம்பிக்கும்.

ஒவ்வொரு கனவும் ${displayTopic} முதல் அடியில இருந்துதான் தொடங்கும்.

இன்னைக்கு உன்னோட முதல் அடி ${displayTopic} க்காக.

${makeMoreCinematic ? 'எழுந்து வா. ஜெயிச்சு காட்டு. யாராலயும் அசைக்க முடியாதவனா மாறு.' : ''}
${addGoosebumps ? `\nஆனா ${displayTopic} உண்மையான ட்விஸ்ட் என்ன தெரியுமா? கஷ்டம் வந்தாலும் விட்டுக்கொடுக்காதவங்களுக்கு மட்டும்தான் வெற்றி கிடைக்கும்.` : ''}`,
    }
  };

  const mixedTemplates = {
    movie: {
      hook: `"Avan ${displayTopic} kaga ellathayum lsose pannitan. (Pause) Aana adhkku apram ena aachu theriuma?"`,
      script: `${displayTopic} world eh kuthaga maaruchu. Kanda kanavellam shatter aachu.

(Take a deep breath)

Ellarum sonnanga... ${displayTopic} game over, done nu.

Ana ivan ${displayTopic} ini dhan start panna poraan nu yarukkum therila.

Andha dark-kulla, ${displayTopic} kaga edho onnu uruvagittu irundhuchu. 

(Long dramatic pause)

Avan thadumari ezhundhan. ${displayTopic} kaga idhu easy illa da. Idhu dhan orey vazhi.

Avan stand panni ninnappo... total ${displayTopic} game eh maariduche.

${makeMoreCinematic ? 'Camera pulls back. BGM therikudhu. The comeback begins.' : ''}
${addGoosebumps ? `\n(Final twist)\n\nAna orey oru secret mattum irundhuchu about ${displayTopic}. Yarukkum theriyadha secret. Adhu veliya vandhapo... ellam dhavudu podi aachu.` : ''}`,
    },
    cricket: {
      hook: `"${displayTopic} kaga Stadium eh moochu pudichitu nikudhu. Orey oru ball. Everything is on the line!"`,
      script: `Pressure yegiri adikudhu machi ${displayTopic} kaga!

Last 6 balls. ${displayTopic} jelikka 2 runs venum. Bowler sprints in.

(Pause)

Bat suzhaludhu. Crowd semma gukkulraa roar pannudhu for ${displayTopic}!

Ball sky eh kizhichikittu parakkudhu. Idhu ${displayTopic} history.

Four poguma? Wait—

(Dramatic pause)

Minnal vegathla oduraan for ${displayTopic}. Fielder dive adikaraan. Ball parakkudhu.

(Pause)

${displayTopic.toUpperCase()} JEICHACHU DAAAA!

${makeMoreCinematic ? 'Slow mo replay. Tears. Redemption. Semma mass.' : ''}
${addGoosebumps ? `\n(Unexpected turn)\n\nBut the victory in ${displayTopic} tasted different. Because tomorrow... a bigger battle awaited.` : ''}`,
    },
    entertainment: {
      hook: `"Ava andha room-kulla ${displayTopic} kaga vandhadhum ellame maariduchu. Idhayaarumae expect pannala!"`,
      script: `Motha room um ${displayTopic} pathi silent aachu.

Ellarum ${displayTopic} paathaanga. Whisper pannaanga. Judge pannaanga.

Ana ava edhayum care pannala about ${displayTopic}.

(Pause)

Ava kitta ${displayTopic} kaga oru plan irundhuchu. Crazy aana, wild aana plan.

Adha dhaan ava ${displayTopic} la execute panna poraa.

Step by step ah. Voice by voice ah. Heart by heart ah for ${displayTopic}.

(Building pause)

First ellarum ${displayTopic} pathu sirichaanga. Apram paathaanga. 

Yeanna ava next ${displayTopic} la pannadhu verum magic idhu!

${makeMoreCinematic ? 'Spotlight hits. Music peaks. The transformation is complete.' : ''}
${addGoosebumps ? `\nEllaam mudinchuduchu nu ${displayTopic} kaga nenaichapo... ava oru periya secret ah udachitaa.` : ''}`,
    },
    life: {
      hook: `"Ava ${displayTopic} kaga ellaththayum sacrifice pannita. Life, Dreams, Future."`,
      script: `${displayTopic} kaga panra ovvoru sacrifice um oru silent aana vali dhaan.

Andha pain yaarkkum theriyadhu. ${displayTopic} struggles puriyaadhu. Burden theriyadhu.

(Pause)

Ana adha ava carry pannaa for ${displayTopic}. Day after day. Year after year.

Yarum praise pannanum nu illa. ${displayTopic} kaga illa.

Love eppovum kanaku paakadhu nu.

(Emotional pause)

Oru naal... ${displayTopic} world eh thirumbi paathan.

Finally, avanukku purinjiruchu about ${displayTopic}.

Ava enna pannaa nu. Ava yaru nu. Ava yen ivlo love pannaanu.

${makeMoreCinematic ? 'Tears fall. Long hug. True love wins.' : ''}
${addGoosebumps ? `\nAna adhkulla ${displayTopic} kai nazhuvi poita. Andha second, avanukku purinjadhu... romba late aayiduchu nu.` : ''}`,
    },
    motivation: {
      hook: `"Nee ${displayTopic} la bottom la irukanu nenaikriya? No way machi."`,
      script: `Un vali dhaan un power for ${displayTopic}.

Un failures dhaan un foundation in ${displayTopic}.

Un mela irukka doubt dhaan ${displayTopic} ku unnai eriyaveikkum fire.

(Pause)

Nalaikke nee ${displayTopic} la success aaganum nu ellarum expect pannuvanga.

Ana nee innaike adhkaga work start pannanum.

Perfect ah vaenam. Ready ah vaenam.

Summa START pannu da for ${displayTopic}!

(Powerful pause)

Yeanna every legend start pannumpothu oru ordinary aal dhaan for ${displayTopic}.

Every dream oru chinnna step la dhaan start aakum in ${displayTopic}.

Innaiki adhu un step kaga.

${makeMoreCinematic ? 'Rise. Mass kaatu. Unstoppable ah maaru.' : ''}
${addGoosebumps ? `\nAna real twist enna theriuma? Success eppavum ${displayTopic} la kasta pattu vitta kudukathavangalukku dhaan kidaikum.` : ''}`,
    }
  };

  const scriptTemplates: { [key: string]: { [key: string]: { hook: string; script: string; } } } = {
    english: defaultTemplates,
    tamil: tamilTemplates,
    mixed: mixedTemplates,
  };

  const languageKey = params.language === 'tamil' ? 'tamil' : params.language === 'mixed' ? 'mixed' : 'english';
  const baseScript = scriptTemplates[languageKey]?.[category] || scriptTemplates['english']['movie'];

  // Localized variation prefix
  const waitPrefix = languageKey === 'tamil' ? 'நாளைக்கு என்ன ஆகும்னு பொறுத்திருந்து பாருங்க... ' : languageKey === 'mixed' ? 'Wait for the end... ' : 'Wait until the very end... ';

  // Create Director's Cut with camera and audio cues
  const directorScript = baseScript.script
    .replace(/\(Pause\)/g, '[WIDE SHOT - Pause]')
    .replace(/\(Take a deep breath\)/g, '[CLOSE UP - Deep Breath]')
    .replace(/\(Long dramatic pause\)/g, '[ULTRA WIDE - Music Fades Out]')
    .replace(/\(Dramatic pause\)/g, '[MEDIUM SHOT - Anticipation]')
    .replace(/\(Emotional pause\)/g, '[EXTREME CLOSE UP - Emotional Beat]')
    .replace(/\(Building pause\)/g, '[HANDHELD - Intensity Building]')
    .split('\n')
    .map(line => line.trim() ? line : '[SWOOSH TRANSITION]')
    .join('\n');

  return {
    hook: baseScript.hook,
    hookVariations: [
      {
        text: baseScript.hook,
        strategy: 'Classic Hook',
        score: Math.floor(Math.random() * 10) + 85
      },
      {
        text: baseScript.hook.replace('expected', 'believed possible').replace('எதிர்பார்க்கல', 'நம்பவே முடியல'),
        strategy: 'Disbelief Strategy',
        score: Math.floor(Math.random() * 10) + 88
      },
      {
        text: `${waitPrefix}${baseScript.hook.split('"')[1] || baseScript.hook}.`,
        strategy: 'Retention Loop',
        score: Math.floor(Math.random() * 10) + 90
      },
    ],
    mainScript: baseScript.script,
    directorScript: `[SCENE START: ${displayTopic.toUpperCase()}]\n\n(Music: ${musicSuggestions[emotion] || 'Atmospheric'})\n\n${directorScript}\n\n[SCENE END: FADE TO BLACK]`,
    visualIdeas: [
      `Slow zoom on face during the first mention of ${displayTopic}`,
      'Sudden music cut-off at the dramatic moment',
      `Text overlay: "The Truth about ${displayTopic}" at 0:05`,
    ],
    pauseSuggestions: [
      `After the hook about ${displayTopic} for dramatic impact`,
      `Before the climax of ${displayTopic} for emotional build-up`,
      'At the final revelation for maximum effect',
    ],
    musicSuggestion:
      musicSuggestions[emotion] || 'Intense dramatic orchestral score',
    emotionTone: `Deliver this with a ${emotion} tone. Intensity level: ${intensityLevel}/10. ${intensityLevel > 7
      ? 'Make every word count. Leave them speechless.'
      : 'Balance emotion with authenticity.'
      }`,
    emojiSuggestions: emojiSuggestions[emotion] || ['🎬', '✨', '🎭'],
    wordCount: Math.floor(Math.random() * 50) + 120,
    contentIdeas: [
      `Behind the scenes of ${displayTopic}`,
      `A typical day with ${displayTopic}`,
      `Why most people fail at ${displayTopic}`,
      `The surprising truth about ${displayTopic}`,
      `Common myths about ${displayTopic} debunked`,
    ],
    longParagraph: `The essence of ${displayTopic} lies in its ability to connect with people on a fundamental level. When you think about the impact of ${displayTopic}, it's clear that it's more than just a topic—it's an experience. This generation was meticulously crafted to evoke ${emotion}, ensuring that every sentence builds momentum towards a powerful conclusion. Whether you're sharing this on social media or using it as a starting point for a larger project, the core themes of ${displayTopic} will resonate with your audience. We've focused on transparency, emotion, and clarity to make this script truly viral-ready. Remember, the key to success with ${displayTopic} is authenticity and a deep understanding of your audience's emotional needs.`,
  };
}
