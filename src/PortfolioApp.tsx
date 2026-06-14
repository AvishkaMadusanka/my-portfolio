import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  ChevronUp,
  Code2,
  Cloud,
  Database,
  Download,
  ExternalLink,
  Filter,
  GraduationCap,
  Globe,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MoonStar,
  Network,
  Phone,
  ScanSearch,
  Send,
  ShieldCheck,
  Sparkles,
  SunMedium,
  TerminalSquare,
  Trophy,
  UserRound,
  Wifi,
  X,
  Laptop2,
  type LucideIcon,
} from 'lucide-react'

import { portfolioData } from './portfolioData'
import './PortfolioApp.css'

type Theme = 'light' | 'dark'
type ProjectCategory = 'All' | 'Security' | 'Networking' | 'Dashboard' | 'Web'

type Skill = {
  name: string
  description: string
  level: number
  icon: LucideIcon
}

type Project = {
  title: string
  category: Exclude<ProjectCategory, 'All'>
  description: string
  tech: string[]
  github: string
  live: string
  accent: string
  visualLabel: string
  image: string
}

type TimelineItem = {
  period: string
  title: string
  institution: string
  details: string[]
  icon: LucideIcon
}

type CardGroup = {
  title: string
  subtitle: string
  icon: LucideIcon
  points: string[]
}

type BlogPost = {
  title: string
  excerpt: string
  tag: string
  readTime: string
}

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

// Load saved data from localStorage
const loadSavedData = () => {
  try {
    const saved = localStorage.getItem('portfolioData')
    if (!saved) return portfolioData
    
    const parsed = JSON.parse(saved)
    return {
      ...portfolioData,
      ...parsed,
      skills: parsed.skills?.map((s: any, i: number) => ({
        ...portfolioData.skills[i] || { icon: ShieldCheck },
        ...s
      })) || portfolioData.skills,
      projects: parsed.projects?.map((p: any, i: number) => ({
        ...portfolioData.projects[i] || {},
        ...p
      })) || portfolioData.projects,
      education: parsed.education?.map((e: any, i: number) => ({
        ...portfolioData.education[i] || { icon: GraduationCap },
        ...e
      })) || portfolioData.education,
      certifications: parsed.certifications?.map((c: any, i: number) => ({
        ...portfolioData.certifications[i] || { icon: ShieldCheck },
        ...c
      })) || portfolioData.certifications,
      experience: parsed.experience?.map((e: any, i: number) => ({
        ...portfolioData.experience[i] || { icon: BriefcaseBusiness },
        ...e
      })) || portfolioData.experience,
      socialLinks: parsed.socialLinks?.map((s: any, i: number) => ({
        ...portfolioData.socialLinks[i] || { icon: Code2 },
        ...s
      })) || portfolioData.socialLinks,
    }
  } catch (e) {
    console.error('Failed to load saved data:', e)
    return portfolioData
  }
}

const savedData = loadSavedData()
const profile = savedData.profile

const phrases = [
  'I build secure systems, practical tools, and polished user experiences.',
  'I enjoy network security, Python automation, and web application testing.',
  'I am preparing for a career as a security analyst and trusted IT professional.',
]

const quickFacts = [
  { label: 'Core skills', value: '12' },
  { label: 'Featured projects', value: '6' },
  { label: 'Portfolio visits', value: '0' },
  { label: 'Focus areas', value: 'Security + Dev' },
]

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const skills = savedData.skills
const projects = savedData.projects
const timeline = savedData.education
const certificationGroups = savedData.certifications
const experienceItems = savedData.experience
const socialLinks = savedData.socialLinks

const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
}

function escapeSvg(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function createArtwork(
  title: string,
  subtitle: string,
  accent: string,
  label: string,
  signature: string,
) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-labelledby="title desc">
      <title>${escapeSvg(title)}</title>
      <desc>${escapeSvg(subtitle)}</desc>
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#07111d" />
          <stop offset="55%" stop-color="#0b1a2f" />
          <stop offset="100%" stop-color="#142848" />
        </linearGradient>
        <linearGradient id="glow" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#7df9ff" stop-opacity="0.35" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="28" flood-color="#000" flood-opacity="0.35" />
        </filter>
      </defs>
      <rect width="1200" height="800" fill="url(#bg)" rx="48" />
      <circle cx="980" cy="160" r="220" fill="${accent}" fill-opacity="0.15" />
      <circle cx="180" cy="650" r="180" fill="#7df9ff" fill-opacity="0.09" />
      <path d="M170 550C340 410 460 450 625 300C760 176 910 185 1080 120" fill="none" stroke="url(#glow)" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 18" />
      <path d="M130 240C300 150 470 180 615 320C750 452 905 500 1110 420" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="2" />
      <g filter="url(#shadow)">
        <rect x="90" y="120" width="1020" height="560" rx="36" fill="#0e1728" fill-opacity="0.82" stroke="rgba(255,255,255,0.12)" />
      </g>
      <rect x="138" y="166" width="280" height="18" rx="9" fill="${accent}" fill-opacity="0.9" />
      <rect x="138" y="204" width="620" height="14" rx="7" fill="#d9e6ff" fill-opacity="0.16" />
      <rect x="138" y="232" width="500" height="14" rx="7" fill="#d9e6ff" fill-opacity="0.1" />
      <rect x="138" y="290" width="368" height="368" rx="32" fill="#081120" stroke="rgba(255,255,255,0.08)" />
      <circle cx="322" cy="404" r="104" fill="${accent}" fill-opacity="0.18" />
      <circle cx="322" cy="378" r="66" fill="#d9e6ff" fill-opacity="0.16" />
      <path d="M270 487c19-40 44-60 52-60s33 20 52 60" fill="none" stroke="#d9e6ff" stroke-opacity="0.2" stroke-width="18" stroke-linecap="round" />
      <rect x="576" y="290" width="430" height="68" rx="22" fill="#132238" />
      <rect x="576" y="380" width="368" height="22" rx="11" fill="#d9e6ff" fill-opacity="0.14" />
      <rect x="576" y="422" width="406" height="22" rx="11" fill="#d9e6ff" fill-opacity="0.12" />
      <rect x="576" y="464" width="332" height="22" rx="11" fill="#d9e6ff" fill-opacity="0.1" />
      <rect x="576" y="540" width="212" height="56" rx="18" fill="${accent}" fill-opacity="0.92" />
      <text x="642" y="577" fill="#07111d" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700">${escapeSvg(label)}</text>
      <text x="138" y="708" fill="#ffffff" fill-opacity="0.86" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700">${escapeSvg(title)}</text>
      <text x="138" y="748" fill="#d9e6ff" fill-opacity="0.7" font-family="Arial, Helvetica, sans-serif" font-size="20">${escapeSvg(subtitle)}</text>
      <text x="1018" y="710" fill="#ffffff" fill-opacity="0.42" font-family="Arial, Helvetica, sans-serif" font-size="18" text-anchor="end">${escapeSvg(signature)}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

function createProjectVisual(title: string, subtitle: string, accent: string, label: string) {
  return createArtwork(title, subtitle, accent, label, 'CYBER SECURITY')
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

function App() {
  const shouldReduceMotion = useReducedMotion() ?? false
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const savedTheme = window.localStorage.getItem('portfolio-theme') as Theme | null
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All')
  const [visitorCount] = useState(() => {
    if (typeof window === 'undefined') {
      return 0
    }

    const currentVisits = Number(window.localStorage.getItem('portfolio-visits') ?? '0') + 1
    window.localStorage.setItem('portfolio-visits', String(currentVisits))
    return currentVisits
  })
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [typedText, setTypedText] = useState(phrases[0])
  const [deleting, setDeleting] = useState(false)
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    // Batch scroll updates with requestAnimationFrame to avoid layout thrash
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 420)
          ticking = false
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (shouldReduceMotion) return

    const currentPhrase = phrases[phraseIndex]
    const nextLength = deleting ? typedText.length - 1 : typedText.length + 1
    const timer = window.setTimeout(() => {
      setTypedText(currentPhrase.slice(0, nextLength))

      if (!deleting && nextLength === currentPhrase.length) {
        window.setTimeout(() => setDeleting(true), 900)
      }

      if (deleting && nextLength === 0) {
        setDeleting(false)
        setPhraseIndex((value) => (value + 1) % phrases.length)
      }
    }, deleting ? 34 : 52)

    return () => window.clearTimeout(timer)
  }, [deleting, phraseIndex, shouldReduceMotion, typedText])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  const heroArt = useMemo(
    () =>
      createArtwork(
        profile.name,
        profile.role,
        '#8df2ff',
        'CYBER READY',
        profile.location,
      ),
    [],
  )

  const bgRef = useRef<HTMLDivElement | null>(null)

  // Parallax background: move the fixed background layer subtly on scroll
  useEffect(() => {
    let rafId = 0
    let lastY = 0

    const update = (y: number) => {
      if (!bgRef.current) return
      // move background upward slightly for parallax (negative translateY)
      const offset = Math.round(y * 0.22)
      bgRef.current.style.transform = `translateX(-50%) translate3d(0, -${offset}px, 0)`
    }

    const handleScroll = () => {
      lastY = window.scrollY
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        update(lastY)
        rafId = 0
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    // set initial position
    update(window.scrollY)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const themeLabel = theme === 'dark' ? 'Light mode' : 'Dark mode'
  const themeIcon = theme === 'dark' ? SunMedium : MoonStar
  const ThemeIcon = themeIcon

  const validateForm = () => {
    const nextErrors: FormErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Name is required.'
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.'
    if (!form.message.trim()) nextErrors.message = 'Message is required.'
    if (form.message.trim().length < 20) nextErrors.message = 'Tell me a little more so I can respond well.'

    return nextErrors
  }

  const handleResumeDownload = async () => {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const margin = 44
    const contentWidth = pageWidth - margin * 2
    let cursorY = 56

    const ensureSpace = (requiredHeight: number) => {
      if (cursorY + requiredHeight > pageHeight - margin) {
        doc.addPage()
        cursorY = 52
      }
    }

    const addSectionTitle = (title: string) => {
      ensureSpace(42)
      doc.setFillColor(12, 22, 35)
      doc.roundedRect(margin, cursorY - 20, contentWidth, 28, 10, 10, 'F')
      doc.setTextColor(11, 28, 45)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(12)
      doc.text(title.toUpperCase(), margin + 16, cursorY)
      cursorY += 26
    }

    const addParagraph = (text: string, fontSize = 11) => {
      doc.setTextColor(19, 31, 48)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(fontSize)
      const lines = doc.splitTextToSize(text, contentWidth)
      ensureSpace(lines.length * (fontSize + 4) + 10)
      doc.text(lines, margin, cursorY)
      cursorY += lines.length * (fontSize + 4) + 6
    }

    const addBullets = (items: string[]) => {
      doc.setTextColor(19, 31, 48)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(11)
      items.forEach((item) => {
        const lines = doc.splitTextToSize(`• ${item}`, contentWidth)
        ensureSpace(lines.length * 15 + 6)
        doc.text(lines, margin, cursorY)
        cursorY += lines.length * 15 + 3
      })
      cursorY += 6
    }

    doc.setFillColor(7, 17, 29)
    doc.rect(0, 0, pageWidth, 98, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(24)
    doc.text(profile.name, margin, 42)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(12)
    doc.text(profile.role, margin, 63, { maxWidth: contentWidth })
    doc.setFontSize(10)
    doc.setTextColor(180, 197, 222)
    doc.text(`${profile.location} | ${profile.email} | ${profile.phone}`, margin, 84, { maxWidth: contentWidth })

    cursorY = 126
    addSectionTitle('Professional Summary')
    addParagraph(profile.focus)

    addSectionTitle('Skills')
    addBullets([
      'Cyber security, ethical hacking, penetration testing, and network defence',
      'Python, Java, JavaScript, HTML/CSS, and responsive interface design',
      'Linux, Cisco networking, database management, and cloud fundamentals',
    ])

    addSectionTitle('Selected Projects')
    filteredProjects.forEach((project) => {
      addParagraph(`${project.title} - ${project.description}`)
      addBullets(project.tech.map((tech) => tech))
    })

    addSectionTitle('Education and Experience')
    addBullets([
      `${profile.university} - ${profile.degree}`,
      'Academic labs and team projects in networking, security, and software design',
      'Volunteer support, peer mentoring, and project leadership in student activities',
    ])

    addSectionTitle('Contact')
    addParagraph(`${profile.email} | ${profile.linkedin} | ${profile.github}`)

    doc.save(`${profile.name.toLowerCase().replace(/\s+/g, '-')}-resume.pdf`)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState('idle')
      return
    }

    setSubmitState('sending')

    // Prefer a configured server endpoint, otherwise fall back to Formspree
    const env = (import.meta as unknown as { env: { VITE_CONTACT_ENDPOINT?: string; VITE_FORMSPREE_ENDPOINT?: string } }).env
    const endpoint = env.VITE_CONTACT_ENDPOINT || env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/yourFormId'

    try {
      const payload = {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setSubmitState('sent')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setSubmitState('error')
      }
    } catch (error) {
      console.error('Form submit error', error)
      setSubmitState('error')
    }
  }

  return (
    <>
      <Helmet>
        <title>{profile.name} | IT Undergraduate & Cyber Security Enthusiast</title>
        <meta
          name="description"
          content="Professional cyber security portfolio for an IT undergraduate with featured projects, certifications, and contact details."
        />
        <meta
          name="keywords"
          content="cyber security portfolio, IT undergraduate, penetration testing, network security, Sri Lanka, security analyst"
        />
        <meta property="og:title" content={`${profile.name} | Cyber Security Portfolio`} />
        <meta
          property="og:description"
          content="A modern, responsive portfolio for a security-focused IT student ready for internships and graduate roles."
        />
      </Helmet>

      {/* fixed background layer that scrolls slightly for parallax */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="page-bg-layer"
        style={{ backgroundImage: `url(${heroArt})` }}
      >
      </div>

      <div className="page-shell">
        <header className="site-header">
          <a className="brand" href="#home" aria-label={`${profile.name} home`}>
            <span className="brand-mark">
              <ShieldCheck size={18} />
            </span>
            <span>
              <strong>{profile.name}</strong>
              <small>{profile.role}</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="ghost-button theme-toggle"
              aria-label={themeLabel}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <ThemeIcon size={18} />
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              className="ghost-button mobile-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMobileMenuOpen((value) => !value)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </motion.div>
        )}

        <main>
          <section id="home" className="hero section-grid">
            <motion.div
              className="hero-copy glass-card"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-120px' }}
            >
              <span className="eyebrow">COMPUTER SCIENCE STUDENT</span>
              <h1 style={{ fontSize: '3.5rem', lineHeight: '1.1', marginBottom: '1.5rem' }}>
                Avishka Madusanka
              </h1>
              <p className="hero-text" style={{ fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                Aspiring software engineer passionate about building innovative solutions. Focused on full-stack development, cybersecurity, and machine learning. Ready to transform ideas into scalable applications.
              </p>

              <div className="hero-actions">
                <a className="primary-button" href="#projects">
                  View My Work
                </a>
                <a className="secondary-button" href="#contact">
                  Get In Touch
                </a>
              </div>
            </motion.div>


          </section>

          <section id="about" className="content-section">
            <div className="about-layout">
              <div className="about-header">
                <span className="eyebrow">ABOUT ME</span>
                <h2>Who I Am</h2>
              </div>
              <div className="about-content">
                <div className="about-image-card glass-card">
                  <div className="about-image-placeholder">
                    <span style={{ fontSize: '4rem' }}>🧑‍💻</span>
                  </div>
                </div>
                <div className="about-text">
                  <p>
                    I'm a dedicated Computer Science student with a passion for solving complex problems through code. My journey in tech began with curiosity about how applications work, and it has evolved into a commitment to building <strong style={{ color: 'var(--accent-strong)' }}>meaningful, user-focused solutions</strong>.
                  </p>
                  <p>
                    I thrive in collaborative environments and enjoy tackling challenges that push my technical boundaries. Whether it's developing full-stack applications, exploring cybersecurity vulnerabilities, or experimenting with AI models, I approach every project with <strong style={{ color: 'var(--accent-strong)' }}>enthusiasm and precision</strong>.
                  </p>
                  <p>
                    Beyond coding, I'm an advocate for open-source collaboration, continuous learning, and leveraging technology to create positive impact. My goal is to contribute to innovative projects that shape the future.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="education" className="content-section">
            <SectionTitle
              eyebrow="Academic Background"
              title="My Educational Journey"
              description="Focused on building a strong foundation in information technology and cybersecurity."
            />

            <div className="timeline-layout">
              <div className="timeline-column">
                {timeline.map((item) => {
                  const Icon = item.icon
                  return (
                    <motion.article
                      key={item.title}
                      className="glass-card timeline-card"
                      variants={sectionVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-80px' }}
                    >
                      <div className="timeline-marker">
                        <Icon size={18} />
                      </div>
                      <div>
                        <span className="timeline-period">{item.period}</span>
                        <h3>{item.title}</h3>
                        <strong>{item.institution}</strong>
                        <ul>
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </section>

          <section id="projects" className="content-section">
            <SectionTitle
              eyebrow="Projects"
              title="Featured work with filtering, links, and clear technical storytelling"
              description="These cards present security, networking, and dashboard projects in a polished format that can be reused for internships or personal branding."
            />

            <div className="project-filter-bar" aria-label="Project categories">
              {(['All', 'Security', 'Networking', 'Dashboard', 'Web'] as ProjectCategory[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={item === activeFilter ? 'filter-button active' : 'filter-button'}
                  onClick={() => setActiveFilter(item)}
                >
                  <Filter size={16} />
                  {item}
                </button>
              ))}
            </div>

            <div className="project-grid">
              {filteredProjects.map((project) => {
                const projectVisual = createProjectVisual(
                  project.title,
                  project.description,
                  project.accent,
                  project.visualLabel,
                )

                return (
                  <motion.article
                    key={project.title}
                    className="glass-card project-card"
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                  >
                    <img
                      className="project-image"
                      src={project.image || projectVisual}
                      alt={`${project.title} preview image`}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="project-body">
                      <div className="project-heading-row">
                        <span className="project-tag">{project.category}</span>
                        <span className="project-link-hint">
                          <BadgeCheck size={14} />
                          Ready to demo
                        </span>
                      </div>

                      <h3>{project.title}</h3>
                      <p>{project.description}</p>

                      <div className="chip-row">
                        {project.tech.map((tech) => (
                          <span key={tech} className="mini-chip">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions">
                        <a href={project.github} target="_blank" rel="noreferrer">
                          <Code2 size={16} />
                          GitHub
                          <ExternalLink size={14} />
                        </a>
                        <a href={project.live} target="_blank" rel="noreferrer">
                          <Globe size={16} />
                          Live demo
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </section>

          <section id="certifications" className="content-section">
            <SectionTitle
              eyebrow="Certifications"
              title="Professional Credentials"
              description="Certifications and courses that enhance my technical skills and knowledge."
            />

            <div className="cert-grid">
              {certificationGroups.map((group) => {
                const Icon = group.icon
                return (
                  <motion.article
                    key={group.title}
                    className="glass-card cert-card"
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                  >
                    <Icon size={22} />
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                    <ul>
                      {group.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </motion.article>
                )
              })}
            </div>
          </section>

          <section id="skills" className="content-section">
            <SectionTitle
              eyebrow="Skills"
              title="Technical Skills & Expertise"
              description="A comprehensive overview of my technical abilities and knowledge areas."
            />

            <div className="skills-categories">
              <div className="skill-category">
                <h3 className="category-title">Cybersecurity</h3>
                <div className="skill-tags">
                  {skills.filter(s => ['Cyber Security', 'Ethical Hacking', 'Network Security', 'Penetration Testing'].includes(s.name)).map((skill) => {
                    const SkillIcon = skill.icon
                    return (
                      <motion.span
                        key={skill.name}
                        className="skill-tag glass-card"
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                      >
                        <SkillIcon size={16} />
                        {skill.name}
                      </motion.span>
                    )
                  })}
                </div>
              </div>

              <div className="skill-category">
                <h3 className="category-title">Programming</h3>
                <div className="skill-tags">
                  {skills.filter(s => ['Python', 'Java', 'JavaScript', 'HTML/CSS'].includes(s.name)).map((skill) => {
                    const SkillIcon = skill.icon
                    return (
                      <motion.span
                        key={skill.name}
                        className="skill-tag glass-card"
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                      >
                        <SkillIcon size={16} />
                        {skill.name}
                      </motion.span>
                    )
                  })}
                </div>
              </div>

              <div className="skill-category">
                <h3 className="category-title">Tools & Technologies</h3>
                <div className="skill-tags">
                  {skills.filter(s => ['Linux', 'Cisco Networking', 'Database Management', 'Cloud Computing'].includes(s.name)).map((skill) => {
                    const SkillIcon = skill.icon
                    return (
                      <motion.span
                        key={skill.name}
                        className="skill-tag glass-card"
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                      >
                        <SkillIcon size={16} />
                        {skill.name}
                      </motion.span>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>

          <section id="experience" className="content-section">
            <SectionTitle
              eyebrow="Experience"
              title="Volunteer work, team leadership, and hands-on academic projects"
              description="Even as a student, it helps to show initiative, teamwork, and real responsibility."
            />

            <div className="experience-grid">
              {experienceItems.map((item) => {
                const Icon = item.icon
                return (
                  <motion.article
                    key={item.title}
                    className="glass-card experience-card"
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                  >
                    <div className="experience-top">
                      <span className="experience-period">{item.period}</span>
                      <Icon size={18} />
                    </div>
                    <h3>{item.title}</h3>
                    <strong>{item.institution}</strong>
                    <ul>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </motion.article>
                )
              })}
            </div>
          </section>

          <section id="contact" className="content-section contact-section">
            <SectionTitle
              eyebrow="Contact"
              title="Ready for internships, collaborations, and technical conversations"
              description="Use the form or the direct links to reach out. Client-side validation keeps the form polished even without a backend."
            />

            <div className="contact-layout">
              <motion.div
                className="glass-card contact-details"
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
              >
                <h3>Direct contact</h3>
                <p>
                  I am based in {profile.location} and available for internship opportunities,
                  student collaborations, and security-focused projects.
                </p>

                <div className="contact-list">
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={18} />
                    <span>
                      <strong>Email</strong>
                      <small>{profile.email}</small>
                    </span>
                  </a>
                  <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
                    <Phone size={18} />
                    <span>
                      <strong>Phone</strong>
                      <small>{profile.phone}</small>
                    </span>
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <ArrowUpRight size={18} />
                    <span>
                      <strong>LinkedIn</strong>
                      <small>{profile.linkedin.replace(/^https?:\/\//, '')}</small>
                    </span>
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Globe size={18} />
                    <span>
                      <strong>GitHub</strong>
                      <small>{profile.github.replace(/^https?:\/\//, '')}</small>
                    </span>
                  </a>
                  <div>
                    <MapPin size={18} />
                    <span>
                      <strong>Location</strong>
                      <small>{profile.location}</small>
                    </span>
                  </div>
                </div>

                <div className="social-row">
                  {socialLinks.map((item) => {
                    const Icon = item.icon
                    return (
                      <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                        <Icon size={16} />
                        {item.label}
                      </a>
                    )
                  })}
                </div>
              </motion.div>

              <motion.form
                className="glass-card contact-form"
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                onSubmit={handleSubmit}
              >
                <h3>Send a message</h3>
                <div className="field-grid">
                  <label>
                    <span>Your name</span>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                      placeholder="Enter your name"
                    />
                    {errors.name && <small>{errors.name}</small>}
                  </label>
                  <label>
                    <span>Your email</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                      placeholder="Enter your email"
                    />
                    {errors.email && <small>{errors.email}</small>}
                  </label>
                </div>

                <label>
                  <span>Subject</span>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
                    placeholder="Internship or project enquiry"
                  />
                  {errors.subject && <small>{errors.subject}</small>}
                </label>

                <label>
                  <span>Message</span>
                  <textarea
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    placeholder="Tell me about your role, project, or collaboration idea"
                    rows={6}
                  />
                  {errors.message && <small>{errors.message}</small>}
                </label>

                <div className="form-footer">
                  <button type="submit" className="primary-button" disabled={submitState === 'sending'}>
                    <Send size={18} />
                    {submitState === 'sending' ? 'Sending...' : 'Send message'}
                  </button>
                  <p>
                    {submitState === 'sent' && 'Message sent — thanks! I will reply as soon as I can.'}
                    {submitState === 'error' && 'There was a problem sending your message. Please try again or email directly.'}
                    {submitState === 'idle' && 'Messages are validated before sending — no data is stored here.'}
                  </p>
                </div>
              </motion.form>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.role}</p>
          </div>

          <div className="footer-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer-social">
            {socialLinks.map((item) => {
              const Icon = item.icon
              return (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                  <Icon size={18} />
                </a>
              )
            })}
          </div>

          <p className="copyright">
            © {new Date().getFullYear()} {profile.name}. Built for internships, interviews, and
            security-focused opportunities.
          </p>
        </footer>

        <button
          type="button"
          className={showBackToTop ? 'back-to-top visible' : 'back-to-top'}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <ChevronUp size={18} />
        </button>
      </div>
    </>
  )
}

export default App
