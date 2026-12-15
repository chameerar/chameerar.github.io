export const personal = {
  name: 'Chameera Rupasinghe',
  title: 'Senior Software Engineer',
  tagline: 'I build cloud platforms and SaaS backends with Go and Kubernetes.',
  email: 'chameerarupasinghe@gmail.com',
  location: 'Colombo, Sri Lanka',
  degree: 'BSc (Hons) in Computer Science and Engineering',
  bio: [
    "I'm a Senior Software Engineer with more than 6 years of experience building backend services and cloud platforms. I started out in Java, and Go has been my main language since 2023.",
    "At Choreo Labs (formerly WSO2), I'm a founding member of the team behind Choreo Cloud, a multi-tenant platform for SaaS products. I co-designed its deployment model with Flux CD and help keep it running in production. I also designed and built a subscription billing system and an AWS Marketplace integration.",
    'Outside work, I maintain Konfuse, a kubectl plugin for managing kubeconfig files, and write about Go and Kubernetes. I have also taught programming fundamentals to university students.',
  ],
  github: 'https://github.com/chameerar',
  linkedin: 'https://www.linkedin.com/in/chameerarupasinghe/',
  cv: '/Chameera_Rupasinghe_CV.pdf',
} as const;

export const socialLinks = [
  {
    label: 'GitHub',
    url: 'https://github.com/chameerar',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>`,
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/chameerarupasinghe/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  },
  {
    label: 'X (Twitter)',
    url: 'https://x.com/chamee_rar',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  },
  {
    label: 'Medium',
    url: 'https://chameerar.medium.com/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>`,
  },
] as const;

export interface Project {
  name: string;
  description: string;
  language: string;
  url: string;
  stars?: number;
}

export const projects: Project[] = [
  {
    name: 'konfuse',
    description: 'A CLI and kubectl plugin that merges any kubeconfig into your existing one with a single command. It renames contexts, clusters and users on import, and backs up the original first. Available through Krew.',
    language: 'Go',
    url: 'https://github.com/chameerar/konfuse',
    stars: 5,
  },
  {
    name: 'focus-widget',
    description: 'A small countdown timer that sits on your desktop, inspired by physical time-cube timers. Runs on macOS, Windows and Linux, works offline and collects no data.',
    language: 'Go',
    url: 'https://github.com/chameerar/focus-widget',
    stars: 4,
  },
  {
    name: 'agent-x',
    description: 'A command-line and web AI agent built from scratch in Go against a local LLM via Ollama. No framework, just a hand-written agent loop, tool calls and OpenTelemetry tracing.',
    language: 'Go',
    url: 'https://github.com/chameerar/agent-x',
  },
  {
    name: 'snapseek',
    description: 'Find your photos by describing them, such as "pizza with drinks". It uses a CLIP model and runs entirely on your own machine, so no photos are uploaded.',
    language: 'Python',
    url: 'https://github.com/chameerar/snapseek',
    stars: 1,
  },
];

export interface Contribution {
  project: string;
  title: string;
  description: string;
  date: string;
  url: string;
}

export const contributions: Contribution[] = [
  {
    project: 'openchoreo/openchoreo',
    title: 'Fixed authorization for newly created data planes',
    description: 'Data planes created after an agent had connected were never authorized, because one verification path skipped intermediate certificates. I traced the root cause and fixed it.',
    date: 'Aug 2026',
    url: 'https://github.com/openchoreo/openchoreo/pull/4417',
  },
  {
    project: 'kubernetes-sigs/krew-index',
    title: 'Added Konfuse to the kubectl plugin index',
    description: 'Konfuse was accepted into Krew, so anyone can install it with kubectl krew install konfuse.',
    date: 'Jul 2026',
    url: 'https://github.com/kubernetes-sigs/krew-index/pull/6086',
  },
  {
    project: 'wso2/agent-manager',
    title: 'Fixed stale gateway connections after a reconnect',
    description: 'When a gateway reconnected, its old WebSocket connection could linger. The fix removes the stale connection.',
    date: 'May 2026',
    url: 'https://github.com/wso2/agent-manager/pull/897',
  },
];

export interface Article {
  title: string;
  url: string;
  date: string;
  readTime?: string;
  tags?: string[];
}

// Selected articles only; the section links to Medium for the full list.
export const articles: Article[] = [
  {
    title: 'Peeking Under the Hood: How Go Schedules Your Goroutines with GMP',
    url: 'https://chameerar.medium.com/peeking-under-the-hood-how-go-schedules-your-goroutines-with-gmp-37929d7f878c',
    date: 'Jan 18, 2026',
    tags: ['Go', 'Concurrency', 'Scheduler'],
  },
  {
    title: "What's So Great About Green Tea?",
    url: 'https://chameerar.medium.com/whats-so-great-about-green-tea-c045af8ec388',
    date: 'Mar 8, 2026',
    tags: ['Go', 'GC', 'Internals'],
  },
  {
    title: 'Does Your System Deserve OpenChoreo?',
    url: 'https://chameerar.medium.com/does-your-system-deserve-openchoreo-1862796f38ea',
    date: 'Apr 27, 2026',
    tags: ['OpenChoreo', 'Platform Engineering', 'Kubernetes'],
  },
  {
    title: "I Couldn't Find a Photo of a Smoothie, So I Built a Search Engine for My Photos",
    url: 'https://chameerar.medium.com/i-couldnt-find-a-photo-of-a-smoothie-so-i-built-a-search-engine-for-my-photos-b7549091253d',
    date: 'Jul 29, 2026',
    tags: ['AI', 'CLIP', 'Python'],
  },
];

export interface TimelineItem {
  type: 'job' | 'teaching' | 'education' | 'publication';
  period: string;
  title: string;
  organization: string;
  description?: string;
  highlights?: string[];
  tags?: string[];
  url?: string;
}

export const experience: TimelineItem[] = [
  {
    type: 'job',
    period: 'Feb 2022 – Present',
    title: 'Senior Software Engineer',
    organization: 'Choreo Labs (formerly WSO2)',
    highlights: [
      'Founding member of the team behind Choreo Cloud, a multi-tenant platform for SaaS products.',
      'Co-designed and developed its GitOps deployment model with Flux CD on Kubernetes.',
      "Designed and developed a new billing system for the Choreo platform's SaaS offerings and integrated an external billing engine.",
      'Built the AWS Marketplace integration and product listing for the Choreo platform.',
      'Take part in on-call and resolve production incidents.',
      "Supported WSO2's first MuleSoft displacement project, helping migrate integrations to WSO2 Micro Integrator and earning a Corporate Award in 2024.",
    ],
    tags: ['Go', 'Java', 'Kubernetes', 'Flux CD', 'AWS', 'OpenChoreo'],
  },
  {
    type: 'teaching',
    period: 'Jun 2025 – Feb 2026',
    title: 'Visiting Lecturer and Instructor (part-time)',
    organization: 'Ocean University of Sri Lanka and University of Moratuwa',
    highlights: [
      'Taught programming fundamentals and practical problem solving as a Visiting Lecturer at the Ocean University of Sri Lanka.',
      'Visiting Instructor at the University of Moratuwa from July to November 2025.',
    ],
  },
  {
    type: 'job',
    period: 'Feb 2020 – Feb 2022',
    title: 'Software Engineer',
    organization: 'Codegen International',
    highlights: [
      'Developed Java backend services and REST APIs for TravelBox, a large travel platform.',
      'Helped split monolithic applications into microservices.',
      'Wrote and improved unit tests with JUnit and Mockito.',
    ],
    tags: ['Java', 'Spring', 'Maven', 'Kubernetes', 'JUnit', 'Mockito'],
  },
  {
    type: 'publication',
    period: 'July 2020',
    title: 'MSChain: Blockchain-based Decentralized Certificate Transparency for Microservices',
    organization: 'MERCon 2020, IEEE',
    description:
      'Best Paper Award in the Software Engineering Track. Proposed a blockchain-based decentralized certificate transparency mechanism for securing microservices communication.',
    tags: ['Blockchain', 'Microservices', 'Security'],
    url: 'https://doi.org/10.1109/MERCon50084.2020.9185320',
  },
  {
    type: 'education',
    period: '2015 – 2020',
    title: 'BSc (Hons) in Computer Science and Engineering',
    organization: 'University of Moratuwa',
    description:
      "Second Class Upper Division. Dean's List in Semesters 3 and 8. Spirit of Service Award from the Rotaract Club of University of Moratuwa.",
  },
];
