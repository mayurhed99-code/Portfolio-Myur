import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    slug: 'stormapi',
    title: 'StormAPI',
    tagline: 'Real-time API benchmarking platform',
    period: 'Aug 2026 – Sep 2026',
    status: 'Runs locally',
    stack: ['React', 'Spring Boot', 'MySQL', 'Redis', 'Docker', 'JWT', 'WebSocket', 'Nginx', 'AWS EC2'],
    overview:
      'Load-tests an HTTP API with configurable concurrency and streams live latency, throughput and error-rate metrics to a dashboard while the test runs.',
    highlights: [
      'Redis stores live benchmark metrics (request counts, failures, latency samples), reducing repeated database writes during test execution.',
      'Concurrent HTTP request execution with Java 21 virtual threads and a Semaphore, configurable up to 250 concurrent requests.',
      'WebSocket-based monitoring streams API latency, throughput and error-rate metrics in real time.',
    ],
    screenshots: [],
    architecture: {
      mermaid: `flowchart LR
  UI[React dashboard] -->|HTTPS| NG[Nginx]
  NG --> API[Spring Boot API]
  API -->|virtual threads + Semaphore| T[Target API]
  API -->|live metrics| R[(Redis)]
  API -->|test results| DB[(MySQL)]
  API -->|WebSocket stream| UI`,
      notes: [
        'Requests run on Java 21 virtual threads; a Semaphore caps in-flight requests at the configured concurrency (up to 250).',
        'Live counters and latency samples are held in Redis during a run to avoid repeated database writes.',
        'Metrics are pushed to the dashboard over WebSocket while the test is running.',
      ],
    },
    challenges: [],
    runLocally: [],
    links: { github: '' },
  },
  {
    slug: 'pocketops',
    title: 'PocketOps',
    tagline: 'Mobile DevOps monitoring and management platform',
    period: 'Jun 2026 – Jul 2026',
    status: 'Runs locally',
    stack: ['Flutter', 'Spring Boot', 'Docker', 'JWT', 'gRPC', 'WebSocket'],
    overview:
      'A mobile dashboard for monitoring and managing Dockerized microservices, with real-time infrastructure insights.',
    highlights: [
      'JWT-based authentication, WebSocket-powered live monitoring, container log streaming and instant service-failure notifications.',
      'Secure backend for remote Docker container management, cloud-ready for self-hosted infrastructure.',
      'Mobile-first dashboard for monitoring and managing Dockerized microservices.',
    ],
    screenshots: [],
    architecture: {
      mermaid: `flowchart LR
  APP[Flutter app] -->|REST + JWT| API[Spring Boot backend]
  API -->|WebSocket: logs and alerts| APP
  API -->|gRPC| MGR[Docker management layer]
  MGR --> C[(Docker containers)]`,
      notes: [
        'Every request is authenticated with a JWT.',
        'Live monitoring, container logs and failure alerts are delivered over WebSocket.',
      ],
    },
    challenges: [],
    runLocally: [],
    links: { github: '' },
  },
  {
    slug: 'emergency-healthcare-system',
    title: 'Emergency Healthcare System',
    tagline: 'Real-time emergency coordination hub',
    period: 'May 2026 – Jun 2026',
    status: 'Runs locally',
    stack: ['React', 'Spring Boot', 'MySQL', 'JWT', 'JPA', 'Axios', 'SMTP/SMS'],
    overview:
      'A full-stack platform that coordinates emergencies between hospitals, doctors, drivers, administrators and patients.',
    highlights: [
      '15+ JPA entities with role-based workflows for hospitals, doctors, drivers, administrators and patients.',
      'Hospital-matching logic that evaluates medical specialization, bed availability and ambulance availability.',
      'Stateless JWT authentication, BCrypt password hashing, OTP verification and Spring Security role-based access control, with automated SMS/email notifications and persistent workflow/status history.',
    ],
    screenshots: [],
    architecture: {
      mermaid: `flowchart LR
  U[Patients, doctors, drivers, hospitals, admins] --> FE[React + Axios]
  FE -->|JWT| SEC[Spring Security: RBAC]
  SEC --> SV[Services: hospital matching and workflow]
  SV --> DB[(MySQL, 15+ JPA entities)]
  SV --> N[SMTP and SMS notifications]`,
      notes: [
        'Stateless JWT auth with BCrypt hashing and OTP verification; Spring Security enforces role-based access.',
        'Hospital matching checks specialization, bed availability and ambulance availability.',
        'Workflow and status history is persisted; notifications go out by SMS and email.',
      ],
    },
    challenges: [],
    runLocally: [],
    links: { github: '' },
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
