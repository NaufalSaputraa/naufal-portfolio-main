export const PROFILE = {
  name: 'Naufal Saputra',
  monogram: 'NS.',
  role: 'Software Engineer (Mobile & Desktop Systems)',
  secondaryRole: 'Cyber Security Enthusiast',
  university: 'Universitas Negeri Semarang (UNNES)',
  degree: 'Informatics Engineering Student',
  location: 'Semarang, Indonesia',
  availability: 'Open for Software Engineering Internships',
  email: 'naufalnamikaze175@gmail.com',
  githubUsername: 'NaufalSaputraa',
  siteUrl: 'https://naufalsaputra.dev',
  links: {
    github: 'https://github.com/NaufalSaputraa',
    linkedin: 'https://www.linkedin.com/in/naufalanwarsaputra',
    instagram: 'https://www.instagram.com/naansa_',
    email: 'mailto:naufalnamikaze175@gmail.com',
  },
};

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS = [
  {
    id: 'nocturne',
    index: '01',
    title: 'Nocturne',
    subtitle: 'Ad-Free Desktop YouTube Music Player',
    platform: 'Windows Desktop',
    status: 'Active Development',
    summary:
      'A lightweight desktop YouTube Music client pairing a hybrid native Rust audio engine and SQLite persistence with a Quiet Obsidian React interface.',
    problemSolved:
      'Browser tabs consume heavy memory and lack native OS audio routing, parametric EQ, and offline resilience. Nocturne moves playback into a native Rust audio pipeline with multi-provider synced lyrics and system integrations.',
    stack: [
      'Tauri v2',
      'Rust',
      'React 19',
      'TypeScript',
      'SQLite',
      'Tailwind CSS v4',
    ],
    highlights: [
      'Hybrid Native Rust Audio Engine (rodio, symphonia, cpal) with 256 KB progressive spooling, DASH instant seek, and automatic libmpv fallback.',
      'Dual-tier stream extraction using rustypipe and rustypipe-botguard PO Token warm-up with automatic yt-dlp circuit-breaker failover.',
      '10-band Parametric Equalizer with Equalizer APO import/export, loudness normalization, SponsorBlock auto-skip, and multi-provider synced lyrics.',
      'Windows SMTC media controls, Discord Rich Presence, Last.fm and ListenBrainz scrobbling, and OS Keyring credential storage.',
    ],
    architectureSpecs: [
      {
        layer: 'Audio Pipeline',
        detail: 'rodio + symphonia + cpal native engine with 256 KB spooling and libmpv fallback',
      },
      {
        layer: 'Stream Extraction',
        detail: 'rustypipe + botguard primary with yt-dlp circuit-breaker failover',
      },
      {
        layer: 'DSP & Lyrics',
        detail: '10-band Parametric EQ, BetterLyrics, LyricsPlus, LRCLIB, Zen Lyrics mode',
      },
      {
        layer: 'OS & Security',
        detail: 'Windows SMTC, OS Keyring secrets, SQLite persistence, signed auto-updater',
      },
    ],
    // TODO: Drop Nocturne screenshots in public/projects/nocturne/ when ready
    screenshots: [],
    links: {
      github: 'https://github.com/NaufalSaputraa/Nocturne',
      releases: null,
    },
  },
  {
    id: 'sakuin',
    index: '02',
    title: 'Sakuin (索引)',
    subtitle: 'Local-First Personal Finance Tracker',
    platform: 'Android & iOS',
    status: 'v1.1.0 Released',
    summary:
      'A privacy-first personal finance application built for Indonesian financial workflows, combining a Dual-Wallet hierarchy, 3-tier smart capture, and on-device Gemma 4 or opt-in BYOK cloud AI.',
    problemSolved:
      'Most finance trackers lock user records behind cloud accounts or struggle with Indonesian shorthand. Sakuin keeps every ledger record inside an on-device SQLite database while parsing natural input like "kopi 25rb gopay" offline.',
    stack: [
      'Flutter',
      'Dart',
      'Riverpod 2',
      'Drift SQLite',
      'Gemma 4 AI',
      'ML Kit OCR',
    ],
    highlights: [
      'Physical and Digital Dual-Wallet hierarchy tracking cash alongside GoPay, OVO, DANA, ShopeePay, and bank accounts with atomic double-entry transfers.',
      '3-tier Indonesian Smart Capture pipeline: Regex shorthand parser, on-device Naive Bayes classifier, and AI fallback.',
      'Dual AI Engine supporting offline Gemma 4 E2B/E4B execution or opt-in BYOK cloud models (Gemini, OpenAI, Claude, OpenRouter).',
      'Local-first privacy with Drift SQLite storage, encrypted API keys via flutter_secure_storage, mutation inbox, and tactile PIN lock.',
    ],
    architectureSpecs: [
      {
        layer: 'App Architecture',
        detail: 'Clean Architecture, Feature-Driven modules, Riverpod 2 Notifier state',
      },
      {
        layer: 'Local Storage',
        detail: 'Drift ORM over SQLite with atomic double-entry wallet transfers',
      },
      {
        layer: 'Smart Capture',
        detail: 'Indonesian Regex -> Naive Bayes classifier -> ML Kit OCR & Dual AI',
      },
      {
        layer: 'Security Model',
        detail: '100% local ledger by default, encrypted BYOK keys, tactile PIN lock',
      },
    ],
    screenshots: [
      {
        src: '/projects/sakuin/home_dark.jpg',
        label: 'Home Dark',
        alt: 'Sakuin mobile home screen in dark mode showing dual-wallet liquidity and recent transactions',
      },
      {
        src: '/projects/sakuin/home_light.jpg',
        label: 'Home Light',
        alt: 'Sakuin mobile home screen in light mode with cobalt hero card and wallet ratio bar',
      },
      {
        src: '/projects/sakuin/quick_entry_dark.jpg',
        label: 'Quick Entry',
        alt: 'Sakuin tactile numpad and smart text quick entry interface in dark mode',
      },
      {
        src: '/projects/sakuin/analytics_light.jpg',
        label: 'Analytics',
        alt: 'Sakuin financial health score, burn rate, and category breakdown analytics screen',
      },
      {
        src: '/projects/sakuin/ai_chat_light.jpg',
        label: 'AI Assistant',
        alt: 'Sakuin local and BYOK financial AI chat assistant logging expenses from natural text',
      },
    ],
    links: {
      github: 'https://github.com/NaufalSaputraa/Sakuin',
      releases: 'https://github.com/NaufalSaputraa/Sakuin/releases/tag/v1.1.0',
    },
  },
];

export const CAPABILITIES = [
  {
    index: '01',
    domain: 'Systems & Desktop',
    summary:
      'Building native-grade desktop applications with low-latency Rust backends, structured SQLite persistence, and OS-level media and keyring integrations.',
    tools: ['Rust', 'Tauri v2', 'SQLite', 'tokio', 'IPC Architecture'],
  },
  {
    index: '02',
    domain: 'Mobile Engineering',
    summary:
      'Designing offline-first cross-platform mobile apps structured around Clean Architecture, reactive state management, and tactile user interactions.',
    tools: ['Flutter', 'Dart', 'Riverpod 2', 'Drift ORM', 'Android / Kotlin'],
  },
  {
    index: '03',
    domain: 'Web & Interface Craft',
    summary:
      'Crafting responsive, accessible TypeScript and React interfaces with disciplined visual hierarchy, keyboard navigation, and theme parity.',
    tools: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
  },
  {
    index: '04',
    domain: 'Cyber Security & Applied AI',
    summary:
      'Applying security-first engineering across local-first data storage, encrypted credential handling, applied cryptography, and on-device AI pipelines.',
    tools: [
      'OS Keyring & Secure Storage',
      'Applied Cryptography (AES)',
      'On-Device Gemma 4',
      'Python',
      'Linux & Git',
    ],
  },
];
