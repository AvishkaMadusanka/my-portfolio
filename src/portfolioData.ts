
import {
  ShieldCheck,
  ScanSearch,
  Network,
  Activity,
  Code2,
  TerminalSquare,
  Globe,
  Layers3,
  Laptop2,
  Wifi,
  Database,
  Cloud,
  GraduationCap,
  BriefcaseBusiness,
  Sparkles,
  Award,
  BadgeCheck,
  UserRound,
} from 'lucide-react';

export interface Skill {
  name: string;
  description: string;
  level: number;
  icon?: any;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  accent: string;
  visualLabel: string;
  image: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  institution: string;
  details: string[];
  icon?: any;
}

export interface CardGroup {
  title: string;
  subtitle: string;
  icon?: any;
  points: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon?: any;
}

export const portfolioData = {
  profile: {
    name: 'Avishka Madusanka',
    role: 'Computer Science Student',
    location: 'Sri Lanka',
    email: 'madusankaavishka23@gmail.com',
    phone: '+94 7X XXX XXXX',
    linkedin: 'https://linkedin.com/in/your-linkedin',
    github: 'https://github.com/your-github',
    university: 'University Of Vavuniya',
    degree: 'BSc in Information Technology',
    focus: 'Full-stack development, cybersecurity, and machine learning.',
  },

  hero: {
    eyebrow: 'COMPUTER SCIENCE STUDENT',
    name: 'Avishka Madusanka',
    description: 'Aspiring software engineer passionate about building innovative solutions. Focused on full-stack development, cybersecurity, and machine learning. Ready to transform ideas into scalable applications.',
  },

  about: {
    eyebrow: 'ABOUT ME',
    title: 'Who I Am',
    paragraphs: [
      "I'm a dedicated Computer Science student with a passion for solving complex problems through code. My journey in tech began with curiosity about how applications work, and it has evolved into a commitment to building meaningful, user-focused solutions.",
      "I thrive in collaborative environments and enjoy tackling challenges that push my technical boundaries. Whether it's developing full-stack applications, exploring cybersecurity vulnerabilities, or experimenting with AI models, I approach every project with enthusiasm and precision.",
      "Beyond coding, I'm an advocate for open-source collaboration, continuous learning, and leveraging technology to create positive impact. My goal is to contribute to innovative projects that shape the future.",
    ],
  },

  skills: [
    { name: 'Cyber Security', description: 'Risk-aware thinking, defensive controls, and practical security hygiene.', level: 96, icon: ShieldCheck },
    { name: 'Ethical Hacking', description: 'Reconnaissance, testing, and responsible validation of attack surfaces.', level: 92, icon: ScanSearch },
    { name: 'Network Security', description: 'Segmented networks, secure routing, monitoring, and traffic analysis.', level: 94, icon: Network },
    { name: 'Penetration Testing', description: 'Discovery, exploitation awareness, reporting, and remediation advice.', level: 90, icon: Activity },
    { name: 'Python', description: 'Automation scripts, scanners, tooling, and practical data handling.', level: 95, icon: Code2 },
    { name: 'Java', description: 'Structured programming for academic and systems-level assignments.', level: 84, icon: TerminalSquare },
    { name: 'JavaScript', description: 'Interactive frontends, validation logic, and security-minded UX flows.', level: 88, icon: Globe },
    { name: 'HTML/CSS', description: 'Responsive layouts, visual hierarchy, accessibility, and motion design.', level: 94, icon: Layers3 },
    { name: 'Linux', description: 'Command-line fluency, scripting, permissions, and system troubleshooting.', level: 91, icon: Laptop2 },
    { name: 'Cisco Networking', description: 'Routing, switching, Packet Tracer labs, and topology design.', level: 90, icon: Wifi },
    { name: 'Database Management', description: 'Data modelling, query design, integrity, and secure access patterns.', level: 87, icon: Database },
    { name: 'Cloud Computing', description: 'Modern deployment concepts, shared responsibility, and platform basics.', level: 85, icon: Cloud },
  ] as Skill[],

  projects: [
    {
      title: 'Python Network Scanner',
      category: 'Security',
      description: 'A fast reconnaissance utility that discovers live hosts, open ports, and service fingerprints with exportable output.',
      tech: ['Python', 'Sockets', 'Concurrency', 'CSV'],
      github: 'https://github.com/your-github/python-network-scanner',
      live: 'https://example.com',
      accent: '#62d6ff',
      visualLabel: 'RECON',
      image: '',
    },
    {
      title: 'LAN Monitoring System',
      category: 'Networking',
      description: 'A campus-ready monitoring dashboard for tracking host status, latency patterns, and network health signals.',
      tech: ['Python', 'Networking', 'Monitoring', 'APIs'],
      github: 'https://github.com/your-github/lan-monitoring-system',
      live: 'https://example.com',
      accent: '#7c9cff',
      visualLabel: 'MONITOR',
      image: '',
    },
    {
      title: 'Vulnerability Scanner',
      category: 'Security',
      description: 'A reporting-focused scanner concept for documenting weak configurations, exposed services, and risk priorities.',
      tech: ['Python', 'Security', 'JSON', 'Reporting'],
      github: 'https://github.com/your-github/vulnerability-scanner',
      live: 'https://example.com',
      accent: '#6ef3c5',
      visualLabel: 'AUDIT',
      image: '',
    },
    {
      title: 'Packet Tracer Network Design',
      category: 'Networking',
      description: 'A clean multi-zone topology with routing, switching, VLAN planning, and documentation for technical presentations.',
      tech: ['Cisco Packet Tracer', 'VLANs', 'Routing', 'Documentation'],
      github: 'https://github.com/your-github/packet-tracer-network-design',
      live: 'https://example.com',
      accent: '#ffd166',
      visualLabel: 'TOPOLOGY',
      image: '',
    },
    {
      title: 'Web Application Security Testing',
      category: 'Web',
      description: 'A practical lab workflow for checking input handling, authentication controls, and common OWASP style issues.',
      tech: ['Web Security', 'Testing', 'OWASP', 'Reporting'],
      github: 'https://github.com/your-github/web-application-security-testing',
      live: 'https://example.com',
      accent: '#ff8b9b',
      visualLabel: 'WEB TEST',
      image: '',
    },
    {
      title: 'Security Dashboard',
      category: 'Dashboard',
      description: 'A polished metrics view for surfacing alerts, risk trends, and status indicators in a leadership-friendly format.',
      tech: ['React', 'Charts', 'Analytics', 'UX'],
      github: 'https://github.com/your-github/security-dashboard',
      live: 'https://example.com',
      accent: '#c08cff',
      visualLabel: 'SOC VIEW',
      image: '',
    },
  ] as Project[],

  education: [
    {
      period: 'Current',
      title: 'Information Technology Degree',
      institution: 'University Of Vavuniya',
      details: [
        'Focused on programming, networking, databases, operating systems, and security fundamentals.',
        'Building a strong academic base while shaping a portfolio that demonstrates real-world problem solving.',
      ],
      icon: GraduationCap,
    },
    {
      period: 'Academic Projects',
      title: 'Security and Networking Labs',
      institution: 'Department Lab Work',
      details: [
        'Delivered Python tooling, Packet Tracer topologies, and structured documentation for technical review.',
        'Practiced secure design thinking through analysis, testing, and iterative refinement.',
      ],
      icon: BriefcaseBusiness,
    },
  ] as TimelineItem[],

  certifications: [
    {
      title: 'Cisco Certifications',
      subtitle: 'Networking Academy and Packet Tracer foundation',
      icon: Wifi,
      points: ['Routing and switching fundamentals', 'Network design and simulation labs', 'Infrastructure documentation'],
    },
    {
      title: 'Cyber Security Certifications',
      subtitle: 'Security-focused learning and lab work',
      icon: ShieldCheck,
      points: ['Threat analysis and safe testing', 'Web application security concepts', 'Defensive response mindset'],
    },
    {
      title: 'Online Learning Certificates',
      subtitle: 'Course-based technical growth',
      icon: Sparkles,
      points: ['Python automation and scripting', 'Linux and cloud foundations', 'Professional communication for IT'],
    },
  ] as CardGroup[],

  experience: [
    {
      period: 'Volunteer',
      title: 'Campus IT Support and Event Help',
      institution: 'Student community',
      details: [
        'Supported event setups, device checks, and basic troubleshooting for student activities.',
        'Improved communication by assisting peers with technical issues in a calm, structured way.',
      ],
      icon: BriefcaseBusiness,
    },
    {
      period: 'Leadership',
      title: 'Project Team Lead',
      institution: 'Academic group work',
      details: [
        'Coordinated deliverables, divided technical tasks, and kept project timelines on track.',
        'Documented solutions clearly so the work could be presented to instructors and reviewers.',
      ],
      icon: Award,
    },
    {
      period: 'Projects',
      title: 'Security Tool Builder',
      institution: 'Independent development',
      details: [
        'Built small utilities for scanning, monitoring, and dashboard style reporting.',
        'Used practical testing and iterative refinement to improve reliability and presentation.',
      ],
      icon: ScanSearch,
    },
  ] as TimelineItem[],

  socialLinks: [
    { label: 'GitHub', href: '', icon: Code2 },
    { label: 'LinkedIn', href: '', icon: BadgeCheck },
    { label: 'Email', href: '', icon: UserRound },
  ] as SocialLink[],
};

