'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { ArrowDown, Mail, MapPin, Phone, ExternalLink, Menu, X } from 'lucide-react'
import clsx from 'clsx'

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Contact', href: '#contact' },
]

const STATS: { value: number; suffix: string; label: string }[] = [
  { value: 50, suffix: '+', label: 'Disciplines' },
  { value: 12, suffix: '', label: 'Global Campuses' },
  { value: 1000, suffix: '+', label: 'Students' },
  { value: 98, suffix: '%', label: 'Innovation Index' },
]

const PRINCIPLES: { number: string; title: string; description: string }[] = [
  {
    number: '01',
    title: 'Hidden Intelligence',
    description:
      'Every material carries latent computational potential. We decode the intelligence embedded in physical form and spatial relationships.',
  },
  {
    number: '02',
    title: 'Architecture of Thought',
    description:
      'Structures are not merely built -- they are thought into existence. We cultivate the intellectual frameworks that precede form.',
  },
  {
    number: '03',
    title: 'Predictive Design',
    description:
      'The only way to predict the future is to design it. Our methodology anticipates emergent behaviors in built environments.',
  },
  {
    number: '04',
    title: 'Mass as Metaphor',
    description:
      'Heavy mass is not weight alone. It is the gravity of ideas, the density of purpose, the substance of vision made tangible.',
  },
  {
    number: '05',
    title: 'Computational Matter',
    description:
      'Materials are code. Every surface, joint, and void is a line in the program of inhabitation. We write architecture.',
  },
  {
    number: '06',
    title: 'Emergent Systems',
    description:
      'Complex spatial intelligence arises from simple rules. We study the emergent properties of architectural systems at every scale.',
  },
]

const DISCIPLINES: {
  name: string
  description: string
  image: string
}[] = [
  {
    name: 'Generative Structures',
    description: 'Algorithmic design systems that evolve architectural form through computational processes.',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&q=80',
  },
  {
    name: 'Material Intelligence',
    description: 'Research into responsive materials that encode behavior and adapt to environmental stimuli.',
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f77?w=600&q=80',
  },
  {
    name: 'Spatial Computing',
    description: 'Merging physical architecture with digital computation to create intelligent environments.',
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600&q=80',
  },
  {
    name: 'Predictive Environments',
    description: 'Designing spaces that anticipate and respond to human behavior before it occurs.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
  },
  {
    name: 'Tectonic Systems',
    description: 'Structural innovation through the integration of engineering, fabrication, and design thinking.',
    image: 'https://images.unsplash.com/photo-1513097633097-329a3a64e0d4?w=600&q=80',
  },
  {
    name: 'Urban Metabolism',
    description: 'Understanding cities as living organisms with flows of energy, matter, and information.',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80',
  },
]

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 5,
  opacity: Math.random() * 0.3 + 0.1,
}))

/* 3D scene orbiting particles -- 12 total with varying sizes and colors */
const ORBIT_PARTICLES: { id: number; size: number; color: string; animation: string; delay: number }[] = [
  { id: 0, size: 4, color: 'rgba(45, 212, 191, 0.7)', animation: 'orbit 8s linear infinite', delay: 0 },
  { id: 1, size: 3, color: 'rgba(45, 212, 191, 0.5)', animation: 'orbit 8s linear infinite', delay: 2 },
  { id: 2, size: 6, color: 'rgba(45, 212, 191, 0.8)', animation: 'orbit 8s linear infinite', delay: 4 },
  { id: 3, size: 2, color: 'rgba(255, 255, 255, 0.5)', animation: 'orbit-reverse 12s linear infinite', delay: 0 },
  { id: 4, size: 5, color: 'rgba(255, 255, 255, 0.4)', animation: 'orbit-reverse 12s linear infinite', delay: 4 },
  { id: 5, size: 8, color: 'rgba(45, 212, 191, 0.6)', animation: 'orbit-slow 15s linear infinite', delay: 0 },
  { id: 6, size: 3, color: 'rgba(255, 255, 255, 0.6)', animation: 'orbit-slow 15s linear infinite', delay: 5 },
  { id: 7, size: 4, color: 'rgba(45, 212, 191, 0.5)', animation: 'orbit-ellipse 10s linear infinite', delay: 0 },
  { id: 8, size: 2, color: 'rgba(255, 255, 255, 0.3)', animation: 'orbit-ellipse 10s linear infinite', delay: 3.3 },
  { id: 9, size: 7, color: 'rgba(45, 212, 191, 0.4)', animation: 'orbit-ellipse 10s linear infinite', delay: 6.6 },
  { id: 10, size: 3, color: 'rgba(255, 255, 255, 0.5)', animation: 'orbit 10s linear infinite', delay: 1 },
  { id: 11, size: 5, color: 'rgba(45, 212, 191, 0.6)', animation: 'orbit-reverse 9s linear infinite', delay: 2 },
]

const TYPEWRITER_TEXT = 'School Architecture for the Age of Hidden Intelligence'

/* ------------------------------------------------------------------ */
/*  TYPEWRITER HOOK                                                    */
/* ------------------------------------------------------------------ */

function useTypewriter(text: string, speed: number = 50, startDelay: number = 1000): { displayed: string; done: boolean } {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let idx = 0
    let timeout: ReturnType<typeof setTimeout>

    const startTimeout = setTimeout(() => {
      const type = () => {
        if (idx < text.length) {
          idx++
          setDisplayed(text.slice(0, idx))
          timeout = setTimeout(type, speed)
        } else {
          setDone(true)
        }
      }
      type()
    }, startDelay)

    return () => {
      clearTimeout(startTimeout)
      clearTimeout(timeout)
    }
  }, [text, speed, startDelay])

  return { displayed, done }
}

/* ------------------------------------------------------------------ */
/*  COUNTER HOOK                                                       */
/* ------------------------------------------------------------------ */

function useCountUp(target: number, duration: number = 2000, start: boolean = false): { count: number; finished: boolean } {
  const [count, setCount] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (!start) return

    let startTime: number | null = null
    let rafId: number

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setCount(Math.floor(eased * target))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setFinished(true)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [target, duration, start])

  return { count, finished }
}

/* ------------------------------------------------------------------ */
/*  STAT CARD                                                          */
/* ------------------------------------------------------------------ */

function StatCard({
  value,
  suffix,
  label,
  started,
}: {
  value: number
  suffix: string
  label: string
  started: boolean
}) {
  const { count: displayed, finished } = useCountUp(value, 2200, started)

  return (
    <div className="text-center py-8">
      <div
        className={clsx(
          'text-6xl md:text-7xl font-black text-white tracking-tight',
          finished && 'stat-glow-flash'
        )}
        style={{
          fontFamily: 'var(--font-heading)',
          textShadow: '0 0 10px rgba(255, 255, 255, 0.15)',
        }}
      >
        {displayed}
        <span className="text-[#5eead4]">{suffix}</span>
      </div>
      <div className="mt-3 text-sm uppercase tracking-[0.25em] text-[#c4bdb6]">
        {label}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [statsVisible, setStatsVisible] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const cursorGlowRef = useRef<HTMLDivElement>(null)

  const { displayed: typewriterText, done: typewriterDone } = useTypewriter(TYPEWRITER_TEXT, 45, 800)

  /* -- Scroll listener for nav background -- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* -- Magnetic cursor glow on hero -- */
  useEffect(() => {
    const hero = heroRef.current
    const glow = cursorGlowRef.current
    if (!hero || !glow) return

    const handleMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      glow.style.left = `${x}px`
      glow.style.top = `${y}px`
      glow.style.opacity = '1'
    }

    const handleLeave = () => {
      glow.style.opacity = '0'
    }

    hero.addEventListener('mousemove', handleMove)
    hero.addEventListener('mouseleave', handleLeave)

    return () => {
      hero.removeEventListener('mousemove', handleMove)
      hero.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  /* -- Intersection Observer for animate-on-scroll + line-reveal -- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    const elements = document.querySelectorAll('.animate-on-scroll, .line-reveal')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  /* -- Intersection Observer for stats counter -- */
  useEffect(() => {
    if (!statsRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((href: string) => {
    setMobileMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <main className="relative overflow-x-hidden">
      {/* ============================================================ */}
      {/*  NAVIGATION                                                   */}
      {/* ============================================================ */}
      <nav
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'glass-nav py-4' : 'py-6 bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <button
            onClick={() => scrollToSection('#hero')}
            className="text-xl font-bold tracking-[0.3em] uppercase text-[#f5f0eb] hover:text-[#2dd4bf] transition-colors"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Heavy Mass
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-sm uppercase tracking-[0.2em] text-[#c4bdb6] hover:text-[#2dd4bf] transition-colors duration-300"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#f5f0eb]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-nav mt-2 mx-4 rounded-xl p-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left text-sm uppercase tracking-[0.2em] text-[#c4bdb6] hover:text-[#2dd4bf] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ============================================================ */}
      {/*  HERO SECTION                                                 */}
      {/* ============================================================ */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Cursor follow glow */}
        <div ref={cursorGlowRef} className="cursor-glow" style={{ opacity: 0 }} />

        {/* Floating Particles */}
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              top: `${p.top}%`,
              background: p.id % 3 === 0 ? 'rgba(45, 212, 191, 0.4)' : 'rgba(245, 240, 235, 0.15)',
              opacity: p.opacity,
              ['--duration' as string]: `${p.duration}s`,
              ['--delay' as string]: `${p.delay}s`,
            }}
          />
        ))}

        {/* Floating geometric shapes -- higher opacity and more dynamic */}
        <svg className="absolute w-20 h-20 opacity-25" style={{ top: '12%', left: '6%', animation: 'floatSlow 12s ease-in-out infinite' }} viewBox="0 0 100 100">
          <polygon points="50,5 95,95 5,95" fill="none" stroke="rgba(45,212,191,0.6)" strokeWidth="1.5" />
        </svg>
        <svg className="absolute w-24 h-24 opacity-20" style={{ top: '20%', right: '8%', animation: 'floatMedium 10s ease-in-out infinite 2s' }} viewBox="0 0 100 100">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="none" stroke="rgba(45,212,191,0.5)" strokeWidth="1.5" />
        </svg>
        <svg className="absolute w-16 h-16 opacity-20" style={{ bottom: '18%', left: '12%', animation: 'floatMedium 14s ease-in-out infinite 4s' }} viewBox="0 0 100 100">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="rgba(245,240,235,0.35)" strokeWidth="1.5" transform="rotate(45 50 50)" />
        </svg>
        <svg className="absolute w-28 h-28 opacity-15" style={{ bottom: '25%', right: '10%', animation: 'floatSlow 16s ease-in-out infinite 1s' }} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(45,212,191,0.4)" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(45,212,191,0.3)" strokeWidth="0.8" />
        </svg>
        <svg className="absolute w-14 h-14 opacity-20" style={{ top: '55%', left: '4%', animation: 'floatSlow 18s ease-in-out infinite 3s' }} viewBox="0 0 100 100">
          <polygon points="50,10 90,90 10,90" fill="none" stroke="rgba(245,240,235,0.3)" strokeWidth="1" />
          <polygon points="50,90 90,10 10,10" fill="none" stroke="rgba(245,240,235,0.2)" strokeWidth="1" />
        </svg>
        <svg className="absolute w-10 h-10 opacity-25" style={{ top: '40%', right: '5%', animation: 'floatMedium 11s ease-in-out infinite 6s' }} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(45,212,191,0.5)" strokeWidth="1" strokeDasharray="10 5" />
        </svg>

        {/* Morphing background blob */}
        <div className="morph-blob" style={{ width: '600px', height: '600px', top: '-20%', right: '-10%' }} />
        <div className="morph-blob" style={{ width: '400px', height: '400px', bottom: '-10%', left: '-5%', animationDelay: '5s' }} />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.04)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          {/* Enhanced 3D Scene: Cube + Octahedron + Particles + Rings + Scan line */}
          <div className="relative w-[420px] h-[420px] mx-auto mb-12 max-w-full">
            {/* Glow backdrop */}
            <div className="cube-glow" />

            {/* Energy rings */}
            <div className="energy-ring" style={{ width: '320px', height: '320px', animationDelay: '0s' }} />
            <div className="energy-ring" style={{ width: '320px', height: '320px', animationDelay: '1s' }} />
            <div className="energy-ring" style={{ width: '320px', height: '320px', animationDelay: '2s' }} />

            {/* Scan line */}
            <div className="scan-line" />

            {/* Orbiting dots -- 12 particles */}
            {ORBIT_PARTICLES.map((op) => (
              <div
                key={op.id}
                className="orbit-dot"
                style={{
                  width: op.size,
                  height: op.size,
                  marginLeft: -(op.size / 2),
                  marginTop: -(op.size / 2),
                  background: op.color,
                  animation: op.animation,
                  animationDelay: `${op.delay}s`,
                  boxShadow: `0 0 ${op.size * 2}px ${op.color}`,
                }}
              />
            ))}

            {/* Cube scene -- 350px */}
            <div className="cube-scene" style={{ width: '350px', height: '350px', position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
              {/* Outer cube */}
              <div className="cube relative" style={{ width: '350px', height: '350px' }}>
                <div className="cube-face front" style={{ width: 350, height: 350 }} />
                <div className="cube-face back" style={{ width: 350, height: 350 }} />
                <div className="cube-face right" style={{ width: 350, height: 350 }} />
                <div className="cube-face left" style={{ width: 350, height: 350 }} />
                <div className="cube-face top" style={{ width: 350, height: 350 }} />
                <div className="cube-face bottom" style={{ width: 350, height: 350 }} />

                {/* Inner cube */}
                <div className="cube-inner relative" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 120, height: 120 }}>
                  <div className="cube-face front" />
                  <div className="cube-face back" />
                  <div className="cube-face right" />
                  <div className="cube-face left" />
                  <div className="cube-face top" />
                  <div className="cube-face bottom" />
                </div>
              </div>
            </div>

            {/* Wireframe Octahedron -- positioned offset from cube */}
            <div
              className="octahedron-scene"
              style={{
                position: 'absolute',
                width: '120px',
                height: '120px',
                right: '-20px',
                top: '20px',
              }}
            >
              <div className="wireframe-octa" style={{ width: '120px', height: '120px', position: 'relative' }}>
                {/* SVG wireframe octahedron */}
                <svg
                  viewBox="-60 -60 120 120"
                  style={{
                    width: '120px',
                    height: '120px',
                    animation: 'octaRotate 25s linear infinite',
                  }}
                >
                  {/* Top pyramid edges */}
                  <line x1="0" y1="-50" x2="40" y2="0" stroke="rgba(45,212,191,0.4)" strokeWidth="0.8" />
                  <line x1="0" y1="-50" x2="-40" y2="0" stroke="rgba(45,212,191,0.4)" strokeWidth="0.8" />
                  <line x1="0" y1="-50" x2="0" y2="-10" stroke="rgba(45,212,191,0.25)" strokeWidth="0.5" />
                  {/* Bottom pyramid edges */}
                  <line x1="0" y1="50" x2="40" y2="0" stroke="rgba(45,212,191,0.4)" strokeWidth="0.8" />
                  <line x1="0" y1="50" x2="-40" y2="0" stroke="rgba(45,212,191,0.4)" strokeWidth="0.8" />
                  <line x1="0" y1="50" x2="0" y2="10" stroke="rgba(45,212,191,0.25)" strokeWidth="0.5" />
                  {/* Equator */}
                  <line x1="-40" y1="0" x2="40" y2="0" stroke="rgba(45,212,191,0.35)" strokeWidth="0.8" />
                  {/* Diagonal struts */}
                  <line x1="-20" y1="-25" x2="20" y2="25" stroke="rgba(45,212,191,0.15)" strokeWidth="0.5" />
                  <line x1="20" y1="-25" x2="-20" y2="25" stroke="rgba(45,212,191,0.15)" strokeWidth="0.5" />
                </svg>
              </div>
            </div>

            {/* Second small octahedron on the other side */}
            <div
              className="octahedron-scene"
              style={{
                position: 'absolute',
                width: '80px',
                height: '80px',
                left: '-10px',
                bottom: '30px',
              }}
            >
              <svg
                viewBox="-40 -40 80 80"
                style={{
                  width: '80px',
                  height: '80px',
                  animation: 'octaRotate 18s linear infinite reverse',
                }}
              >
                <line x1="0" y1="-30" x2="25" y2="0" stroke="rgba(45,212,191,0.35)" strokeWidth="0.7" />
                <line x1="0" y1="-30" x2="-25" y2="0" stroke="rgba(45,212,191,0.35)" strokeWidth="0.7" />
                <line x1="0" y1="30" x2="25" y2="0" stroke="rgba(45,212,191,0.35)" strokeWidth="0.7" />
                <line x1="0" y1="30" x2="-25" y2="0" stroke="rgba(45,212,191,0.35)" strokeWidth="0.7" />
                <line x1="-25" y1="0" x2="25" y2="0" stroke="rgba(45,212,191,0.25)" strokeWidth="0.7" />
              </svg>
            </div>
          </div>

          {/* Main heading */}
          <h1
            className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black uppercase tracking-[0.15em] text-[#f5f0eb] leading-[0.85]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Heavy
            <br />
            <span
              className="text-transparent bg-clip-text hero-gradient-text"
              style={{
                backgroundImage: 'linear-gradient(135deg, #2dd4bf 0%, #5eead4 25%, #14b8a6 50%, #99f6e4 75%, #2dd4bf 100%)',
              }}
            >
              Mass
            </span>
          </h1>

          {/* Subtitle -- typewriter effect */}
          <p className="mt-8 text-lg md:text-xl text-[#c4bdb6] tracking-[0.15em] uppercase max-w-2xl mx-auto h-8">
            {typewriterText}
            {!typewriterDone && <span className="typewriter-cursor" />}
          </p>

          {/* Tagline */}
          <p className="mt-4 text-sm md:text-base text-[#2dd4bf] tracking-[0.25em] uppercase italic text-glow">
            The only way to predict the future
          </p>

          {/* Scroll indicator */}
          <button
            onClick={() => scrollToSection('#about')}
            className="mt-16 inline-flex flex-col items-center gap-2 text-[#c4bdb6] hover:text-[#2dd4bf] transition-colors animate-bounce"
            aria-label="Scroll down"
          >
            <span className="text-xs uppercase tracking-[0.3em]">Explore</span>
            <ArrowDown size={18} />
          </button>
        </div>
      </section>

      {/* Separator */}
      <div className="section-separator max-w-5xl mx-auto" />

      {/* ============================================================ */}
      {/*  ABOUT SECTION                                                */}
      {/* ============================================================ */}
      <section id="about" className="py-28 md:py-36 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Left -- text */}
          <div className="animate-on-scroll fade-left">
            <p className="text-xs uppercase tracking-[0.3em] text-[#2dd4bf] mb-4">
              About the School
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#f5f0eb] leading-tight section-header-breathe"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Where Architecture
              <br />
              Meets Intelligence
            </h2>
            <div className="mt-8 space-y-5 text-[#c4bdb6] leading-relaxed text-base md:text-lg">
              <p className="line-reveal line-stagger-1">
                Heavy Mass is a radical school of architecture that treats built
                environments as vessels of hidden intelligence. We do not simply
                design buildings -- we design systems of thought that manifest
                as space, structure, and material.
              </p>
              <p className="line-reveal line-stagger-2">
                Our curriculum bridges computational design, material science,
                and philosophical inquiry. Students learn to read the latent
                code embedded in every surface, to decode the spatial algorithms
                that govern how people inhabit the world.
              </p>
              <p className="line-reveal line-stagger-3">
                Founded on the principle that the only way to predict the future
                is to architect it, Heavy Mass prepares the next generation of
                spatial thinkers for a world where intelligence is distributed
                across every surface and every void.
              </p>
            </div>
          </div>

          {/* Right -- image */}
          <div className="animate-on-scroll fade-right">
            <div className="relative rounded-lg overflow-hidden aspect-[4/5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80"
                alt="Architectural detail"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-xs uppercase tracking-[0.3em] text-[#2dd4bf]">
                  Est. 2019
                </div>
                <div className="text-sm text-[#c4bdb6] mt-1">
                  Redefining architectural education
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="section-separator max-w-5xl mx-auto" />

      {/* ============================================================ */}
      {/*  STATS SECTION                                                */}
      {/* ============================================================ */}
      <section ref={statsRef} className="py-24 md:py-32 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={clsx('animate-on-scroll', `stagger-${i + 1}`)}
              >
                <StatCard
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  started={statsVisible}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="section-separator max-w-5xl mx-auto" />

      {/* ============================================================ */}
      {/*  MANIFESTO SECTION                                            */}
      {/* ============================================================ */}
      <section id="manifesto" className="py-28 md:py-36 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-on-scroll">
            <p className="text-xs uppercase tracking-[0.3em] text-[#2dd4bf] mb-4">
              Our Manifesto
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#f5f0eb] section-header-breathe"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Six Principles of Mass
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.number}
                className={clsx(
                  'animate-on-scroll scale-in',
                  `stagger-${i + 1}`,
                  'card-glow card-sweep card-tilt group relative p-8 rounded-xl border border-[rgba(245,240,235,0.06)] bg-[#111111]/50 hover:bg-[#161616]/80'
                )}
              >
                <span
                  className="block text-5xl font-black text-[#5eead4] manifesto-number group-hover:text-[#99f6e4] transition-colors"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {p.number}
                </span>
                <h3
                  className="mt-4 text-xl font-bold text-[#f5f0eb]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#c4bdb6]">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="section-separator max-w-5xl mx-auto" />

      {/* ============================================================ */}
      {/*  DISCIPLINES SECTION                                          */}
      {/* ============================================================ */}
      <section id="disciplines" className="py-28 md:py-36 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-on-scroll">
            <p className="text-xs uppercase tracking-[0.3em] text-[#2dd4bf] mb-4">
              Areas of Study
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#f5f0eb] section-header-breathe"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Disciplines
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISCIPLINES.map((d, i) => (
              <div
                key={d.name}
                className={clsx(
                  'animate-on-scroll flip-in',
                  `stagger-${i + 1}`,
                  'card-glow card-sweep card-tilt group relative rounded-xl overflow-hidden border border-[rgba(245,240,235,0.06)] bg-[#111111]'
                )}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-lg font-bold text-[#f5f0eb]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {d.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#c4bdb6] leading-relaxed">
                    {d.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="section-separator max-w-5xl mx-auto" />

      {/* ============================================================ */}
      {/*  FEATURED QUOTE                                               */}
      {/* ============================================================ */}
      <section className="relative py-32 md:py-40 px-6 overflow-hidden">
        {/* Parallax Background */}
        <div
          className="parallax-bg absolute inset-0"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=1400&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/85" />

        <div className="relative z-10 max-w-4xl mx-auto text-center animate-on-scroll">
          {/* Decorative quotation mark */}
          <span
            className="block text-8xl md:text-9xl text-[#2dd4bf] opacity-20 leading-none select-none"
            style={{ fontFamily: 'var(--font-heading)' }}
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote
            className="-mt-10 text-2xl md:text-3xl lg:text-4xl font-normal italic text-[#f5f0eb] leading-snug"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Architecture is the learned game, correct and magnificent,
            of forms assembled in the light. But beyond light, there is
            intelligence -- hidden in mass, encoded in void, waiting to
            be discovered by those who dare to look.
          </blockquote>
          <span
            className="block text-8xl md:text-9xl text-[#2dd4bf] opacity-20 leading-none rotate-180 mt-4 select-none"
            style={{ fontFamily: 'var(--font-heading)' }}
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-[#c4bdb6]">
            -- Heavy Mass Manifesto
          </p>
        </div>
      </section>

      {/* Separator */}
      <div className="section-separator max-w-5xl mx-auto" />

      {/* ============================================================ */}
      {/*  CONTACT / FOOTER                                             */}
      {/* ============================================================ */}
      <section id="contact" className="py-28 md:py-36 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-on-scroll">
            <p className="text-xs uppercase tracking-[0.3em] text-[#2dd4bf] mb-4">
              Connect
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#f5f0eb] section-header-breathe"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Get in Touch
            </h2>
            <p className="mt-6 text-[#c4bdb6] text-lg max-w-xl mx-auto leading-relaxed">
              Ready to explore the architecture of hidden intelligence?
              We welcome inquiries from students, researchers, and practitioners
              who share our vision.
            </p>
          </div>

          <div className="mt-12 animate-on-scroll stagger-2">
            <a
              href="mailto:max@heavymass.com"
              className="inline-flex items-center gap-3 text-2xl md:text-3xl text-[#f5f0eb] hover:text-[#2dd4bf] transition-colors duration-300 group"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <Mail size={28} className="text-[#2dd4bf]" />
              max@heavymass.com
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-8 animate-on-scroll stagger-3">
            <div className="flex items-center gap-2 text-sm text-[#c4bdb6]">
              <MapPin size={16} className="text-[#2dd4bf]" />
              Global Campuses
            </div>
            <div className="flex items-center gap-2 text-sm text-[#c4bdb6]">
              <Phone size={16} className="text-[#2dd4bf]" />
              By Appointment
            </div>
          </div>

          {/* Social links */}
          <div className="mt-12 flex items-center justify-center gap-6 animate-on-scroll stagger-4">
            {['Instagram', 'Twitter', 'LinkedIn', 'Vimeo'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#c4bdb6] hover:text-[#2dd4bf] transition-colors duration-300"
              >
                {platform}
                <ExternalLink size={10} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FOOTER                                                       */}
      {/* ============================================================ */}
      <footer className="border-t border-[rgba(245,240,235,0.06)] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#c4bdb6] tracking-wider">
            &copy; {new Date().getFullYear()} Heavy Mass. All rights reserved.
          </p>
          <p className="text-xs text-[#c4bdb6]/50 tracking-wider">
            School Architecture for the Age of Hidden Intelligence
          </p>
        </div>
      </footer>
    </main>
  )
}
