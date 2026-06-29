export const personal = {
  name: 'Chameera Rupasinghe',
  title: 'Senior Backend Engineer',
  email: 'chameerarupasinghe@gmail.com',
  location: 'Colombo, Sri Lanka',
  degree: 'B.Sc. (Hons) in Computer Science and Engineering',
  bio: [
    "I'm a Senior Backend Engineer with 6+ years building distributed systems and cloud-native microservices. I started with Java and still reach for it when the problem calls for it, but for the past 4 years Go has been my primary language. I design production services end-to-end from database schema and API contracts to Kubernetes deployment, CI/CD pipelines, and on-call support.",
    'At WSO2, I architect event-driven integrations across billing, subscription, and marketplace platforms using AWS SQS/SNS and CloudEvents. I care deeply about reliability, idempotency, observability, and keeping systems operationally sound. The kind of engineering that holds up at 3am.',
  ],
  github: 'https://github.com/chameerar',
  linkedin: 'https://www.linkedin.com/in/chameerarupasinghe/',
} as const;

export const typedRoles = [
  'Senior Backend Engineer',
  'Go Developer',
  'Distributed Systems Engineer',
  'Cloud-Native Builder',
  'Tech Blogger',
] as const;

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

export const certifications = [
  { name: 'Programming with JavaScript', issuer: 'Meta' },
  { name: 'Introduction to Git and GitHub', issuer: 'Google' },
  { name: 'Troubleshooting and Debugging Techniques', issuer: 'Google' },
  { name: 'Introduction to Front-End Development', issuer: 'Meta' },
  { name: 'AWS Fundamentals: Going Cloud-Native', issuer: 'AWS' },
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
    name: 'agent-x',
    description: 'A command-line and web AI agent built from scratch in Go against a local LLM via Ollama — no framework, just a hand-written agent loop, tool calls, and OpenTelemetry tracing. A first-principles look at what an agent actually is.',
    language: 'Go',
    url: 'https://github.com/chameerar/agent-x',
  },
  {
    name: 'konfuse',
    description: 'A CLI that merges any kubeconfig into your existing ~/.kube/config in one command, renaming contexts and clusters on import and backing up the original. Built for juggling multiple clusters without losing your config.',
    language: 'Go',
    url: 'https://github.com/chameerar/konfuse',
    stars: 2,
  },
  {
    name: 'asb-amqp-pubsub',
    description: 'A demo of a publisher-subscriber implementation over Azure Service Bus using AMQP and the go-amqp library. Shows how to avoid cloud lock-in by talking to Service Bus through the open AMQP protocol.',
    language: 'Go',
    url: 'https://github.com/chameerar/asb-amqp-pubsub',
  },
  {
    name: 'go-scheduler-trace-program',
    description: 'A multi-threaded Go program to observe and analyze Go\'s scheduler behavior using GODEBUG=schedtrace. Useful for understanding goroutine scheduling internals.',
    language: 'Go',
    url: 'https://github.com/chameerar/go-scheduler-trace-program',
    stars: 1,
  },
  {
    name: 'go-jwt-logger',
    description: 'A Go service that receives GET requests with JWT authentication headers and logs the decoded payload. Handy for debugging auth flows during development.',
    language: 'Go',
    url: 'https://github.com/chameerar/go-jwt-logger',
  },
  {
    name: 'postgresql-time-logger',
    description: 'A Go utility that measures and logs execution time for PostgreSQL queries. Useful for query performance profiling during development.',
    language: 'Go',
    url: 'https://github.com/chameerar/postgresql-time-logger',
  },
  {
    name: 'go-soap-client',
    description: 'A Go client library for consuming SOAP web services, bridging the gap between modern Go services and legacy XML-based APIs.',
    language: 'Go',
    url: 'https://github.com/chameerar/go-soap-client',
  },
];

export interface Article {
  title: string;
  url: string;
  date: string;
  readTime?: string;
  tags?: string[];
}

export const articles: Article[] = [
  {
    title: 'Does Your System Deserve OpenChoreo?',
    url: 'https://chameerar.medium.com/does-your-system-deserve-openchoreo-1862796f38ea',
    date: 'Apr 27, 2026',
    tags: ['OpenChoreo', 'Platform Engineering', 'Kubernetes'],
  },
  {
    title: 'Merging Kubeconfig Files Without Losing Your Sanity',
    url: 'https://chameerar.medium.com/merging-kubeconfig-files-without-losing-your-sanity-5fb9a30ec938',
    date: 'Apr 4, 2026',
    tags: ['Kubernetes', 'Go', 'CLI'],
  },
  {
    title: "What's So Great About Green Tea?",
    url: 'https://chameerar.medium.com/whats-so-great-about-green-tea-c045af8ec388',
    date: 'Mar 8, 2026',
    tags: ['Go', 'GC', 'Internals'],
  },
  {
    title: 'The Build vs Buy Gap Is Thinning',
    url: 'https://chameerar.medium.com/the-build-vs-buy-gap-is-thinning-43885bc5f1db',
    date: 'Feb 22, 2026',
    tags: ['Engineering', 'AI', 'Productivity'],
  },
  {
    title: 'Consuming a SOAP Web Services in Go: Part 2',
    url: 'https://chameerar.medium.com/consuming-a-soap-web-services-in-go-part-2-0435b40a2e54',
    date: 'Feb 15, 2026',
    tags: ['Go', 'SOAP', 'Integration'],
  },
  {
    title: 'Consuming SOAP Web Services in Go: Part 1',
    url: 'https://chameerar.medium.com/consuming-soap-web-services-in-go-part-1-fe8817adea74',
    date: 'Feb 8, 2026',
    tags: ['Go', 'SOAP', 'Integration'],
  },
  {
    title: 'CodeBreach: The Two Missing Regex Characters That Nearly Broke the AWS Supply Chain',
    url: 'https://chameerar.medium.com/codebreach-the-two-missing-regex-characters-that-nearly-broke-the-aws-supply-chain-7ea27036f236',
    date: 'Jan 24, 2026',
    tags: ['Security', 'AWS', 'Supply Chain'],
  },
  {
    title: 'Peeking Under the Hood: How Go Schedules Your Goroutines with GMP',
    url: 'https://chameerar.medium.com/peeking-under-the-hood-how-go-schedules-your-goroutines-with-gmp-37929d7f878c',
    date: 'Jan 18, 2026',
    tags: ['Go', 'Concurrency', 'Scheduler'],
  },
  {
    title: 'Shai-Hulud 2.0: A Deep Dive into the Modern Supply Chain Attack',
    url: 'https://systemweakness.com/shai-hulud-2-0-a-deep-dive-into-the-modern-supply-chain-attack-6ce86487ffa0',
    date: 'Dec 4, 2025',
    tags: ['Security', 'Supply Chain', 'Cloud'],
  },
  {
    title: 'A Simple PostgreSQL Time Logger',
    url: 'https://chameerar.medium.com/a-simple-postgresql-time-logger-c19e62f2bdde',
    date: 'Nov 9, 2025',
    tags: ['Go', 'PostgreSQL', 'Performance'],
  },
  {
    title: 'Correct Way to FTP from Containerized Environments to Mainframes Using Java',
    url: 'https://chameerar.medium.com/correct-way-to-ftp-from-containerized-environments-to-to-mainframes-using-java-094ae47c3901',
    date: 'Sep 27, 2025',
    tags: ['Java', 'Containers', 'FTP'],
  },
  {
    title: 'Avoid Cloud Lock-In: Use AMQP with Go to Talk to Azure Service Bus',
    url: 'https://chameerar.medium.com/from-zero-to-pub-sub-go-amqp-azure-service-bus-0f761d3f02d5',
    date: 'Jun 1, 2025',
    tags: ['Go', 'Azure', 'AMQP'],
  },
];

export interface TimelineItem {
  type: 'job' | 'education' | 'publication';
  period: string;
  title: string;
  organization: string;
  description: string;
  tags?: string[];
  url?: string;
}

export const experience: TimelineItem[] = [
  {
    type: 'job',
    period: '2022 – Present',
    title: 'Senior Software Engineer',
    organization: 'WSO2',
    description:
      'Contributed across multiple teams building backend and cloud platform capabilities spanning API management, integration, billing, customer migrations, and deployment infrastructure. Started in the API Manager team, then joined Choreo working on cloud-native integration and deployment. Supported WSO2\'s first MuleSoft displacement project, helping migrate MuleSoft-based integrations to WSO2 Micro Integrator and earning a Corporate Award 2024. Worked on AWS Marketplace onboarding and billing engineering, and currently building an OpenChoreo-powered deployment platform for WSO2 cloud offerings.',
    tags: ['Go', 'Java', 'Kubernetes', 'AWS', 'Choreo', 'OpenChoreo'],
  },
  {
    type: 'job',
    period: '2020 – 2022',
    title: 'Software Engineer',
    organization: 'Codegen International',
    description:
      'Worked on backend development for the TravelBox travel platform using Java and Spring, with Maven for build and dependency management in a Kubernetes-based environment. Wrote and improved unit tests with JUnit and Mockito to strengthen code quality and coverage. Contributed to bug fixing, maintenance, and continuous improvements across backend services.',
    tags: ['Java', 'Spring', 'Maven', 'Kubernetes', 'JUnit', 'Mockito'],
  },
  {
    type: 'publication',
    period: 'July 2020',
    title: 'MSChain: Blockchain-based Decentralized Certificate Transparency for Microservices',
    organization: 'MERCon 2020, IEEE',
    description:
      'Best Paper Award in the Software Engineering Track at MERCon 2020. Proposed a blockchain-based decentralized certificate transparency mechanism for securing microservices communication.',
    tags: ['Blockchain', 'Microservices', 'Security', 'Best Paper Award'],
    url: 'https://doi.org/10.1109/MERCon50084.2020.9185320',
  },
  {
    type: 'education',
    period: '2016 – 2020',
    title: 'B.Sc. (Hons) in Computer Science and Engineering',
    organization: 'University of Moratuwa',
    description:
      "Second Class Upper Division. Dean's List in Semesters 3 and 8. Spirit of Service Award from the Rotaract Club of University of Moratuwa.",
    tags: ['Second Class Upper Division', "Dean's List"],
  },
];
