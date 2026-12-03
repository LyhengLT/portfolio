"use client"

import { useEffect, useRef } from "react"
import type { CSSProperties, MouseEvent } from "react"
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers3,
  Lock,
  Rocket,
  Sparkles,
  Star,
} from "lucide-react"

const projects = [
  {
    title: "MindEase",
    tagline: "AI-powered mental wellness app",
    description:
      "Thesis project built with Vue.js 3, Go Fiber v3, Oracle DB, and Google Gemini Flash API. Features AI-driven mood tracking, journaling, and personalized wellness insights — deployed on AWS EC2 and Oracle Cloud Free Tier.",
    tech: ["Vue.js 3", "Go", "Fiber v3", "Oracle DB", "Gemini API", "AWS EC2"],
    role: "Full-stack + AI integration",
    timeline: "Thesis project",
    highlights: ["AI mood analysis via Gemini Flash", "Secure auth & user sessions", "Deployed on AWS EC2"],
    metrics: [
      { label: "AI", value: "Gemini" },
      { label: "Deploy", value: "AWS" },
      { label: "Stack", value: "Full" },
    ],
    result: "A production-deployed wellness app combining Vue 3 frontend, Go Fiber API, Oracle persistence, and Google Gemini AI in one cohesive product.",
    gradient: "from-[#5b7fa6] to-[#7eb8c9]",
    previewColor: "#5b7fa6",
    image: "/portfolio/projects/mindease.svg",
    featured: true,
    number: "01",
    githubUrl: "https://github.com/LyhengLT/mindease-frontend",
    demoUrl: "https://mindease.vercel.app",
  },
  {
    title: "Nomads Go",
    tagline: "Full-stack Nomads.com clone",
    description:
      "Built with Vue.js and Go Fiber v3. Features user authentication, listing management, search & filter, and a responsive design backed by Oracle Database.",
    tech: ["Vue.js", "Go", "Fiber v3", "Oracle DB"],
    role: "Full-stack build",
    timeline: "Core clone + polish",
    highlights: ["Auth flow", "Search and filtering", "Listing dashboard"],
    metrics: [
      { label: "Flow", value: "Auth" },
      { label: "Data", value: "Oracle" },
      { label: "UI", value: "Responsive" },
    ],
    result: "A full product-style clone with frontend, backend, and database pieces working together.",
    gradient: "from-[#9b5f3d] to-[#caa26a]",
    previewColor: "#9b5f3d",
    image: "/portfolio/projects/nomads-go.svg",
    featured: false,
    number: "02",
    githubUrl: "https://github.com/LyhengLT/nomads-clone",
    demoUrl: "https://lyhenglt.github.io/nomads-clone/",
  },
  {
    title: "WIP Clone",
    tagline: "Pixel-perfect HTML/CSS/JS",
    description:
      "A meticulous WIP.co clone in vanilla HTML, CSS, and JS. Demonstrates mastery of core web fundamentals without reaching for a framework.",
    tech: ["HTML", "CSS", "JavaScript"],
    role: "Frontend recreation",
    timeline: "UI precision sprint",
    highlights: ["Responsive layout", "Interactive states", "Clean vanilla structure"],
    metrics: [
      { label: "Layout", value: "Pixel" },
      { label: "Motion", value: "Native" },
      { label: "Stack", value: "Vanilla" },
    ],
    result: "A focused exercise in spacing, typography, and browser-native JavaScript without framework help.",
    gradient: "from-[#a65f4a] to-[#d6a071]",
    previewColor: "#a65f4a",
    image: "/portfolio/projects/wip-clone.svg",
    featured: false,
    number: "03",
    githubUrl: "https://github.com/LyhengLT/wip-clone",
    demoUrl: "https://lyhenglt.github.io/wip-clone/",
  },
  {
    title: "BongThom Clone",
    tagline: "Full-stack Vue + Go Fiber",
    description:
      "Cambodian jobs & classifieds site clone with a modular REST API architecture built in Go Fiber v3 and a Vue.js frontend.",
    tech: ["Vue.js", "Go", "Fiber v3", "REST API"],
    role: "Full-stack architecture",
    timeline: "API-first build",
    highlights: ["Job-style data models", "REST endpoints", "Vue component views"],
    metrics: [
      { label: "API", value: "REST" },
      { label: "Model", value: "Jobs" },
      { label: "View", value: "Vue" },
    ],
    result: "A Cambodia-focused product clone shaped around practical listing and browsing flows.",
    gradient: "from-[#68795d] to-[#a4a86f]",
    previewColor: "#68795d",
    image: "/portfolio/projects/bongthom-clone.svg",
    featured: false,
    number: "04",
    githubUrl: "https://github.com/LyhengLT/bongthom-clone",
    demoUrl: "https://lyhenglt.github.io/bongthom-clone/",
  },
  {
    title: "RemoteOK Clone",
    tagline: "Modular vanilla JS",
    description:
      "Remote jobs board built with clean, modular vanilla JS — separation of concerns, reusable components, and REST API integration from scratch.",
    tech: ["JavaScript", "HTML", "CSS", "REST API"],
    role: "Frontend systems",
    timeline: "Modular JS build",
    highlights: ["Reusable modules", "API rendering", "Job board filtering"],
    metrics: [
      { label: "Logic", value: "Modules" },
      { label: "Render", value: "API" },
      { label: "Browse", value: "Filters" },
    ],
    result: "A clean vanilla app that keeps logic, state, and UI behavior separated.",
    gradient: "from-[#374151] to-[#8f6b45]",
    previewColor: "#374151",
    image: "/portfolio/projects/remoteok-clone.svg",
    featured: false,
    number: "05",
    githubUrl: "https://github.com/LyhengLT/remoteok-clone",
    demoUrl: "https://lyhenglt.github.io/remoteok-clone/",
  },
]

const projectSignals = [
  {
    label: "AI-powered thesis",
    value: "MindEase",
    detail: "Vue 3 + Go Fiber + Oracle DB + Gemini Flash API, deployed live on AWS EC2.",
    icon: Sparkles,
    color: "#5b7fa6",
  },
  {
    label: "Full-stack flow",
    value: "3 builds",
    detail: "Vue screens connected to Go Fiber APIs and database-backed project logic.",
    icon: Layers3,
    color: "#68795d",
  },
  {
    label: "UI precision",
    value: "4 clones",
    detail: "Real product layouts recreated with responsive spacing, states, and motion.",
    icon: BarChart3,
    color: "#9b5f3d",
  },
]

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const handleTiltMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const rotateY = ((x / rect.width) - 0.5) * 9
    const rotateX = ((y / rect.height) - 0.5) * -9

    card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`)
    card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`)
    card.style.setProperty("--mx", `${((x / rect.width) * 100).toFixed(2)}%`)
    card.style.setProperty("--my", `${((y / rect.height) * 100).toFixed(2)}%`)
  }

  const resetTilt = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget
    card.style.setProperty("--rx", "0deg")
    card.style.setProperty("--ry", "0deg")
    card.style.setProperty("--mx", "50%")
    card.style.setProperty("--my", "50%")
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const cards = section.querySelectorAll(".reveal")
    const observers: IntersectionObserver[] = []
    cards.forEach((el, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add("visible"), i * 100)
            observer.disconnect()
          }
        },
        { threshold: 0.08 }
      )
      observer.observe(el)
      observers.push(observer)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="section-shell px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p className="reveal section-kicker text-primary font-mono uppercase mb-4">
            03. Work
          </p>
          <h2 className="reveal section-title font-black mb-6 text-foreground">
            Projects
          </h2>
          <p className="reveal section-subtitle text-muted-foreground">
            Real-world clones built from scratch — no tutorials, just code
          </p>
        </div>

        <div className="project-signal-board reveal mb-10 md:mb-12">
          <div className="project-signal-copy">
            <span className="section-kicker text-primary font-mono uppercase">June 3 project pulse</span>
            <h3>Proof that the builds connect.</h3>
            <p>
              A quick scan of what the project section shows: product thinking, frontend polish,
              backend structure, and the habit of shipping visible improvements.
            </p>
          </div>
          <div className="project-signal-list">
            {projectSignals.map((signal, index) => (
              <article
                key={signal.label}
                className="project-signal-item"
                style={
                  {
                    "--signal-color": signal.color,
                    "--signal-delay": `${index * 0.18}s`,
                  } as CSSProperties
                }
              >
                <div className="project-signal-icon">
                  <signal.icon className="h-5 w-5" />
                </div>
                <div>
                  <span>{signal.label}</span>
                  <strong>{signal.value}</strong>
                  <p>{signal.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="reveal group"
              style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
            >
              <div
                className="modern-card tilt-card bg-card border border-border rounded-2xl p-5 md:p-6 h-full transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-black/20"
                onMouseMove={handleTiltMove}
                onMouseLeave={resetTilt}
              >
                <div
                  className="project-preview mb-7"
                  style={{ color: project.previewColor } as CSSProperties}
                  aria-hidden="true"
                >
                  <div className="project-preview-bar">
                    <span className="project-preview-dot" />
                    <span className="project-preview-dot opacity-70" />
                    <span className="project-preview-dot opacity-40" />
                  </div>
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="project-preview-image"
                    loading="lazy"
                  />
                  <span className="project-preview-label">{project.tagline}</span>
                  <span className="project-preview-status">
                    <Activity className="h-3.5 w-3.5" />
                    Build signal
                  </span>
                  <span className="project-preview-wire project-preview-wire-a" />
                  <span className="project-preview-wire project-preview-wire-b" />
                  <span className="project-preview-orbit project-preview-orbit-a" />
                  <span className="project-preview-orbit project-preview-orbit-b" />
                  <span className="project-preview-shape" />
                </div>

                {/* Top row */}
                <div className="flex items-start justify-between mb-6">
                  <span className={`text-6xl md:text-7xl font-black bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent opacity-40 group-hover:opacity-80 transition-opacity leading-none`}>
                    {project.number}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span className="flex items-center gap-1 px-3 py-1.5 bg-[#b4833f]/10 border border-[#b4833f]/20 rounded-full text-[#8f6b45] text-sm font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & tagline */}
                <h3 className="text-3xl md:text-4xl font-black text-foreground mb-2 leading-tight">
                  {project.title}
                </h3>
                <p className={`text-lg md:text-xl font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent mb-5`}>
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  <div className="rounded-lg border border-border/60 bg-background/45 px-4 py-3">
                    <span className="mb-1 flex items-center gap-2 text-xs font-black uppercase text-muted-foreground">
                      <Layers3 className="h-3.5 w-3.5 text-primary" />
                      Role
                    </span>
                    <p className="text-base font-black text-foreground">{project.role}</p>
                  </div>
                  <div className="rounded-lg border border-border/60 bg-background/45 px-4 py-3">
                    <span className="mb-1 flex items-center gap-2 text-xs font-black uppercase text-muted-foreground">
                      <Star className="h-3.5 w-3.5 text-[#8f6b45]" />
                      Focus
                    </span>
                    <p className="text-base font-black text-foreground">{project.timeline}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="mb-3 text-sm font-black uppercase text-muted-foreground">
                    Key Details
                  </p>
                  <div className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-2 text-base font-semibold text-foreground/80">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#68795d]" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mb-6 rounded-lg border border-primary/15 bg-primary/8 px-4 py-3 text-base font-semibold leading-relaxed text-foreground/75">
                  {project.result}
                </p>

                <div className="project-metric-grid mb-6">
                  {project.metrics.map((metric, metricIndex) => (
                    <div
                      key={`${project.title}-${metric.label}`}
                      className="project-metric-card"
                      style={{ "--metric-delay": `${metricIndex * 0.22}s` } as CSSProperties}
                    >
                      <span className="project-metric-line" />
                      <span className="project-metric-label">
                        <Sparkles className="h-3.5 w-3.5" />
                        {metric.label}
                      </span>
                      <span className="project-metric-value">{metric.value}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-sm font-semibold rounded-md bg-secondary text-secondary-foreground border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action links */}
                <div className="flex items-center gap-4 pt-5 border-t border-border/40">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="w-5 h-5" />
                      Source Code
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-base text-muted-foreground/40 cursor-not-allowed select-none">
                      <Lock className="w-4 h-4" />
                      Private
                    </span>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-base text-muted-foreground/40 cursor-not-allowed select-none">
                      <ExternalLink className="w-4 h-4" />
                      No Demo
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
