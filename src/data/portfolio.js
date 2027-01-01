export const PROFILE = {
  name: 'Naufal Saputra',
  monogram: 'NS.',
  role: 'Software Engineer (Mobile, Desktop & Web Systems)',
  secondaryRole: 'Local-first systems & applied security',
  university: 'Universitas Negeri Semarang (UNNES)',
  degree: 'Informatics Engineering Student',
  location: 'Semarang, Indonesia',
  availability: 'Open to 3–6 month on-site software engineering internships',
  availabilityDetail: 'Semarang · Solo · Yogyakarta · Jakarta',
  availableFrom: 'February 2027',
  photoUrl: '/photo.jpg',
  email: 'naufalnamikaze175@gmail.com',
  githubUsername: 'NaufalSaputraa',
  siteUrl: 'https://naufalsaputra.dev',
  cvUrl: '/cv-naufal-saputra.pdf',
  links: {
    github: 'https://github.com/NaufalSaputraa',
    linkedin: 'https://www.linkedin.com/in/naufalanwarsaputra',
    instagram: 'https://www.instagram.com/naansa_',
    email: 'mailto:naufalnamikaze175@gmail.com',
  },
};

// Static on purpose: the previous live GitHub API fetch hit unauthenticated
// rate limits and showed an error card to recruiters. These numbers are
// verified against GitHub and updated by hand when they change.
export const PROOF_METRICS = [
  { label: 'Automated tests in Nyatat', value: '201' },
  { label: 'Noctis smoke-test RAM', value: '11.25 MB' },
  { label: 'Noctis release size', value: '7.10 MB' },
  { label: 'Public GitHub repositories', value: '35' },
];

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS = [
  {
    id: 'sakuin',
    index: '01',
    title: 'Sakuin (索引)',
    subtitle: 'Local-First Personal Finance Tracker',
    platform: 'Android',
    status: 'v1.1.4 Released',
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
    previewType: 'phone',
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
      releases: 'https://github.com/NaufalSaputraa/Sakuin/releases/latest',
      releaseLabel: 'Latest Release',
    },
  },
  {
    id: 'nyatat',
    index: '02',
    title: 'Nyatat',
    subtitle: 'Local-First Markdown Workspace & Knowledge Graph',
    platform: 'Windows · macOS · Linux',
    status: '201 Automated Tests',
    summary:
      'A local-first knowledge workspace that unifies Markdown notes, task management, and a knowledge graph in one fast desktop app, with every byte stored on the user\u2019s own machine.',
    problemSolved:
      'Note apps either lock knowledge behind a cloud account or split notes, tasks, and links across three tools. Nyatat keeps a single local SQLite store with FTS5 full-text search, so capture, retrieval, and linking stay instant and private.',
    stack: ['Tauri v2', 'Rust', 'React 19', 'TypeScript', 'SQLite FTS5'],
    highlights: [
      '201 automated tests (96 Cargo + 105 Vitest) guarding the Rust core, editor logic, and storage layer.',
      'Markdown block editor with tasks and a knowledge graph over one local-first SQLite database.',
      'FTS5 full-text search for instant retrieval across notes without any server round-trip.',
      'Bring-your-own-storage mindset: no account, no telemetry, data stays on device.',
    ],
    architectureSpecs: [
      {
        layer: 'Desktop Shell',
        detail: 'Tauri v2 with a Rust core and a React 19 + TypeScript interface',
      },
      {
        layer: 'Storage',
        detail: 'SQLite with FTS5 full-text indexing, fully local-first',
      },
      {
        layer: 'Knowledge Model',
        detail: 'Markdown notes, tasks, and graph links in one unified store',
      },
      {
        layer: 'Quality Gate',
        detail: '201 automated tests across Cargo and Vitest, run in CI',
      },
    ],
    previewType: 'wide',
    screenshots: [
      {
        src: '/projects/nyatat/editor-dark.jpg',
        label: 'Editor',
        alt: 'Nyatat Markdown editor in dark mode with task properties, calendar, and file tree',
      },
      {
        src: '/projects/nyatat/knowledge-graph.jpg',
        label: 'Knowledge Graph',
        alt: 'Nyatat knowledge graph view linking local Markdown notes',
      },
      {
        src: '/projects/nyatat/kanban-board.jpg',
        label: 'Kanban',
        alt: 'Nyatat kanban board organizing tasks from local notes',
      },
    ],
    links: {
      github: 'https://github.com/NaufalSaputraa/Nyatat',
      releases: null,
      releaseLabel: null,
    },
  },
  {
    id: 'noctis',
    index: '03',
    title: 'Noctis',
    subtitle: 'Ultra-Lightweight Native Windows Desktop Pet',
    platform: 'Windows 11',
    status: '7.10 MB Release · 11.25 MB RAM',
    summary:
      'A native Rust/Win32 desktop pet companion with a 24-pose finite-state-machine animation system, engineered to stay nearly invisible in the resource monitor.',
    problemSolved:
      'Desktop companions are usually Electron apps eating hundreds of megabytes. Noctis is hand-built on Win32 so the whole release is 7.10 MB and the smoke-test working set is 11.25 MB of RAM.',
    stack: ['Rust', 'Win32 API', 'Tauri v2', 'Inno Setup', 'GitHub Actions'],
    highlights: [
      '24-pose animation system driven by a finite state machine, rendered natively without a browser engine.',
      'Spawn-on-demand Tauri v2 control studio: the settings UI only exists while you use it.',
      '7.10 MB total release and 11.25 MB smoke-test RAM (v1.1.0 measurements).',
      'Shipped like real software: Inno Setup installer, Scoop and Winget manifests, GitHub Actions CI/CD.',
    ],
    architectureSpecs: [
      {
        layer: 'Native Core',
        detail: 'Rust + Win32 daemon owning rendering, input, and the pose state machine',
      },
      {
        layer: 'Control Studio',
        detail: 'Tauri v2 settings app spawned on demand, zero idle cost',
      },
      {
        layer: 'Distribution',
        detail: 'Inno Setup installer plus Scoop and Winget package manifests',
      },
      {
        layer: 'Resource Budget',
        detail: '7.10 MB release, 11.25 MB smoke-test working-set RAM',
      },
    ],
    previewType: 'wide',
    screenshots: [
      {
        src: '/projects/noctis/hero.jpg',
        label: 'Companions',
        alt: 'Noctis desktop pet companions Selene and Noctis in several poses',
      },
      {
        src: '/projects/noctis/control-studio.jpg',
        label: 'Control Studio',
        alt: 'Noctis spawn-on-demand Tauri control studio settings interface',
      },
    ],
    links: {
      github: 'https://github.com/NaufalSaputraa/Noctis',
      releases: 'https://github.com/NaufalSaputraa/Noctis/releases/latest',
      releaseLabel: 'Latest Release',
    },
  },
  {
    id: 'apex',
    index: '04',
    title: 'Apex Island',
    subtitle: 'Dynamic Island Overlay for Windows',
    platform: 'Windows 10/11',
    status: 'v1.0.1 Released',
    summary:
      'A Dynamic Island and notch overlay for Windows that surfaces media, timers, and system status in one glanceable pill, built on Tauri v2 with native Win32/WinRT integration.',
    problemSolved:
      'Windows has no unified glanceable status surface. Apex Island borrows the Dynamic Island idea and implements it natively, staying lightweight and always within reach.',
    stack: ['Tauri v2', 'Rust', 'React 19', 'TypeScript', 'Win32/WinRT'],
    highlights: [
      'Native Win32/WinRT integration for media sessions and system status.',
      'React 19 interface with fluid island expand/collapse motion.',
      'Lightweight Tauri v2 shell instead of an Electron runtime.',
    ],
    architectureSpecs: [
      {
        layer: 'Overlay Shell',
        detail: 'Tauri v2 window with native Win32/WinRT system hooks',
      },
      {
        layer: 'Interface',
        detail: 'React 19 + TypeScript island UI with motion-driven states',
      },
      {
        layer: 'System Signals',
        detail: 'Media session and status data from Windows APIs',
      },
    ],
    previewType: 'wide',
    screenshots: [
      {
        src: '/projects/apex/island.jpg',
        label: 'Island Pill',
        alt: 'Apex Island Dynamic Island pill overlay showing the time on a Windows desktop',
      },
    ],
    links: {
      github: 'https://github.com/NaufalSaputraa/Apex',
      releases: 'https://github.com/NaufalSaputraa/Apex/releases/latest',
      releaseLabel: 'Latest Release',
    },
  },
];

export const CAPABILITIES = [
  {
    index: '01',
    domain: 'Systems & Desktop',
    summary:
      'Building native-grade desktop applications with low-latency Rust backends, structured SQLite persistence, and OS-level media and keyring integrations.',
    tools: ['Rust', 'Tauri v2', 'Win32/WinRT', 'SQLite', 'IPC Architecture'],
  },
  {
    index: '02',
    domain: 'Mobile Engineering',
    summary:
      'Designing offline-first mobile apps structured around Clean Architecture, reactive state management, and tactile user interactions.',
    tools: ['Flutter', 'Dart', 'Riverpod 2', 'Drift ORM', 'Android / Kotlin'],
  },
  {
    index: '03',
    domain: 'Web & Interface Craft',
    summary:
      'Crafting responsive, accessible TypeScript and React interfaces with disciplined visual hierarchy, keyboard navigation, and theme parity.',
    tools: ['React 19', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite'],
  },
  {
    index: '04',
    domain: 'Quality, Security & Applied AI',
    summary:
      'Shipping with automated tests and CI/CD, security-first local storage, encrypted credential handling, and on-device AI pipelines.',
    tools: [
      'Automated Testing',
      'GitHub Actions CI/CD',
      'OS Keyring & Secure Storage',
      'Applied Cryptography (AES)',
      'On-Device Gemma 4',
    ],
  },
];
