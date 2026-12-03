"use client"

import { memo, useEffect, useRef, useState } from "react"
import type { CSSProperties, RefObject } from "react"

const sections = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "tech-stack", label: "Stack" },
  { id: "projects", label: "Work" },
  { id: "now", label: "Now" },
  { id: "build-log", label: "Build" },
  { id: "learning", label: "Growth" },
  { id: "contact", label: "Contact" },
]

const floatingWords = [
  { text: "BUILD", left: "4%", top: "17%", delay: "-2s", duration: "24s", rotate: "-8deg" },
  { text: "SHIP", left: "67%", top: "13%", delay: "-10s", duration: "28s", rotate: "7deg" },
  { text: "VUE", left: "10%", top: "58%", delay: "-16s", duration: "26s", rotate: "10deg" },
  { text: "GO", left: "77%", top: "52%", delay: "-6s", duration: "22s", rotate: "-11deg" },
  { text: "API", left: "43%", top: "76%", delay: "-13s", duration: "30s", rotate: "5deg" },
]

const runningRows = [
  "VUE GO FIBER ORACLE REST UI BUILD SHIP LEARN",
  "PORTFOLIO DEVELOPER FULL STACK CAMBODIA CLEAN CODE NOW",
]

const typedPopWords = [
  { text: "const builder", left: "13%", top: "29%", delay: "-1s", width: "13ch", rotate: "-5deg" },
  { text: "deploy()", left: "71%", top: "27%", delay: "-7s", width: "8ch", rotate: "6deg" },
  { text: "UI motion", left: "23%", top: "72%", delay: "-12s", width: "9ch", rotate: "4deg" },
  { text: "api.ready", left: "63%", top: "68%", delay: "-17s", width: "9ch", rotate: "-7deg" },
  { text: "ship today", left: "47%", top: "44%", delay: "-22s", width: "10ch", rotate: "2deg" },
]

const popLetters = [
  { text: "L", left: "6%", top: "39%", delay: "-3s" },
  { text: "H", left: "87%", top: "18%", delay: "-8s" },
  { text: "{ }", left: "81%", top: "74%", delay: "-13s" },
  { text: "<>", left: "32%", top: "13%", delay: "-18s" },
  { text: "01", left: "52%", top: "86%", delay: "-23s" },
]

const signalNodes = [
  { id: "frontend", label: "UI", left: "16%", top: "21%", delay: "-1s" },
  { id: "api", label: "API", left: "34%", top: "34%", delay: "-5s" },
  { id: "database", label: "DB", left: "58%", top: "25%", delay: "-9s" },
  { id: "motion", label: "FX", left: "78%", top: "39%", delay: "-13s" },
  { id: "deploy", label: "GO", left: "70%", top: "69%", delay: "-17s" },
  { id: "learn", label: "01", left: "42%", top: "74%", delay: "-21s" },
  { id: "ship", label: "UP", left: "21%", top: "62%", delay: "-25s" },
]

const signalLines = [
  { left: "17%", top: "25%", width: "22vw", rotate: "24deg", delay: "-3s" },
  { left: "35%", top: "31%", width: "25vw", rotate: "-14deg", delay: "-8s" },
  { left: "58%", top: "29%", width: "23vw", rotate: "28deg", delay: "-12s" },
  { left: "62%", top: "60%", width: "20vw", rotate: "-37deg", delay: "-16s" },
  { left: "40%", top: "70%", width: "30vw", rotate: "-10deg", delay: "-20s" },
  { left: "21%", top: "58%", width: "24vw", rotate: "31deg", delay: "-24s" },
]

const grains = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 9) % 100}%`,
  top: `${(i * 29 + 13) % 100}%`,
  delay: `${i * -0.7}s`,
  size: `${10 + (i % 5) * 4}px`,
}))

// Purely decorative and static: memoised so section changes never re-render
// its ~60 animated nodes. Mouse parallax is applied via CSS variables on the ref.
const AmbientStage = memo(function AmbientStage({ stageRef }: { stageRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div className="ambient-stage" aria-hidden="true" ref={stageRef}>
      <div className="ambient-beam ambient-beam-a" />
      <div className="ambient-beam ambient-beam-b" />
      <div className="ambient-wash ambient-wash-a" />
      <div className="ambient-wash ambient-wash-b" />
      <div className="ambient-wash ambient-wash-c" />
      <div className="ambient-type-layer">
        <span className="ambient-mega-word ambient-mega-word-a">DEVELOPER</span>
        <span className="ambient-mega-word ambient-mega-word-b">FULL STACK</span>
        <span className="ambient-mega-word ambient-mega-word-c">LYHENG</span>
        {floatingWords.map((word) => (
          <span
            key={word.text}
            className="ambient-floating-word"
            style={
              {
                "--word-left": word.left,
                "--word-top": word.top,
                "--word-delay": word.delay,
                "--word-duration": word.duration,
                "--word-rotate": word.rotate,
              } as CSSProperties
            }
          >
            {word.text}
          </span>
        ))}
        {runningRows.map((row, index) => (
          <div key={row} className={`ambient-word-runner ambient-word-runner-${index + 1}`}>
            <div className="ambient-word-track">
              {Array.from({ length: 3 }, (_, repeatIndex) => (
                <span key={`${row}-${repeatIndex}`}>{row}</span>
              ))}
            </div>
          </div>
        ))}
        {typedPopWords.map((word) => (
          <span
            key={word.text}
            className="ambient-type-pop"
            style={
              {
                "--type-left": word.left,
                "--type-top": word.top,
                "--type-delay": word.delay,
                "--type-width": word.width,
                "--type-rotate": word.rotate,
              } as CSSProperties
            }
          >
            <span className="ambient-type-pop-text">{word.text}</span>
          </span>
        ))}
        {popLetters.map((letter) => (
          <span
            key={letter.text}
            className="ambient-letter-pop"
            style={
              {
                "--letter-left": letter.left,
                "--letter-top": letter.top,
                "--letter-delay": letter.delay,
              } as CSSProperties
            }
          >
            {letter.text}
          </span>
        ))}
      </div>
      <div className="ambient-signal-map">
        {signalLines.map((line) => (
          <span
            key={`${line.left}-${line.top}`}
            className="ambient-signal-line"
            style={
              {
                "--signal-left": line.left,
                "--signal-top": line.top,
                "--signal-width": line.width,
                "--signal-rotate": line.rotate,
                "--signal-delay": line.delay,
              } as CSSProperties
            }
          />
        ))}
        {signalNodes.map((node) => (
          <span
            key={node.id}
            className="ambient-signal-node"
            style={
              {
                "--signal-left": node.left,
                "--signal-top": node.top,
                "--signal-delay": node.delay,
              } as CSSProperties
            }
          >
            {node.label}
          </span>
        ))}
      </div>
      <div className="paper-grain">
        {grains.map((grain) => (
          <span
            key={grain.id}
            style={
              {
                "--grain-left": grain.left,
                "--grain-top": grain.top,
                "--grain-delay": grain.delay,
                "--grain-size": grain.size,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  )
})

export function AmbientEffects() {
  const [activeSection, setActiveSection] = useState("hero")
  const stageRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const dockRef = useRef<HTMLDivElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)

  // Cursor glow + parallax: written to element-scoped CSS variables once per
  // animation frame. No React state, so mouse movement never re-renders.
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!finePointer.matches || reducedMotion.matches) return

    let frame = 0
    let x = 0
    let y = 0
    const apply = () => {
      frame = 0
      const cursor = cursorRef.current
      if (cursor) cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      const stage = stageRef.current
      if (stage) {
        stage.style.setProperty("--mouse-pan-x", `${((x / window.innerWidth) - 0.5) * 24}px`)
        stage.style.setProperty("--mouse-pan-y", `${((y / window.innerHeight) - 0.5) * 24}px`)
      }
    }
    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      cursorRef.current?.classList.add("is-visible")
      if (!frame) frame = window.requestAnimationFrame(apply)
    }
    const onLeave = () => cursorRef.current?.classList.remove("is-visible")

    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // Scroll progress for the dock: also frame-throttled and written directly to the DOM.
  useEffect(() => {
    let frame = 0
    let last = -1
    const update = () => {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0
      const percent = Math.round(progress * 100)
      if (percent === last) return
      last = percent
      dockRef.current?.style.setProperty("--dock-progress", `${percent}%`)
      if (percentRef.current) percentRef.current.textContent = `${percent}%`
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    // The dock floats over the content, so only show it while the user is
    // scrolling; at rest it fades out and never covers a card.
    let idleTimer = 0
    const onScroll = () => {
      schedule()
      dockRef.current?.classList.add("is-active")
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => dockRef.current?.classList.remove("is-active"), 1200)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", schedule)
      window.clearTimeout(idleTimer)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (!element) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(section.id)
        },
        { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 }
      )
      observer.observe(element)
      observers.push(observer)
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  // Pause every animation inside sections that are off screen (see
  // .section-shell.is-offscreen in globals.css), so only visible sections animate.
  useEffect(() => {
    const shells = Array.from(document.querySelectorAll<HTMLElement>(".section-shell, #hero"))
    shells.forEach((el) => el.classList.add("is-offscreen"))
    const hero = document.getElementById("hero")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting)
          // The fixed background only animates while the hero is on screen.
          if (entry.target === hero) stageRef.current?.classList.toggle("is-offscreen", !entry.isIntersecting)
        })
      },
      { rootMargin: "200px 0px" }
    )
    shells.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const activeLabel = sections.find((section) => section.id === activeSection)?.label

  return (
    <>
      <AmbientStage stageRef={stageRef} />

      <div ref={cursorRef} className="cursor-orbit" aria-hidden="true" />

      <div ref={dockRef} className="live-action-dock" aria-label={`Current section: ${activeLabel}`}>
        <span className="live-action-dot" />
        <span className="live-action-section">{activeLabel}</span>
        <span className="live-action-track">
          <span className="live-action-fill" />
        </span>
        <span ref={percentRef} className="live-action-percent">0%</span>
      </div>

      <aside className="section-rail" aria-label="Section navigation">
        <div className="section-rail-line" />
        {sections.map((section, index) => {
          const isActive = activeSection === section.id
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`section-rail-item ${isActive ? "is-active" : ""}`}
              style={{ "--rail-index": index } as CSSProperties}
              aria-label={section.label}
            >
              <span className="section-rail-dot" />
              <span className="section-rail-label">{section.label}</span>
            </a>
          )
        })}
      </aside>
    </>
  )
}
