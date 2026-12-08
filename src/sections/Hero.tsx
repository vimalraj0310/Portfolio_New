import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { Fragment, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '@/animations/gsap'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { HeroVisualFallback } from '@/components/HeroVisualFallback'
import { SectionLink } from '@/components/SectionLink'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { profile } from '@/data/profile'
import { useIsVisible } from '@/hooks/useIsVisible'
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { onAppReady } from '@/utils/appReady'
import { cn } from '@/utils/cn'
import { getDeviceTier, supportsWebGL, whenIdle } from '@/utils/device'
import { experienceLabelTitle } from '@/utils/experience'

// three.js + React Three Fiber are only downloaded once the page is idle.
const HeroScene = lazy(() => import('@/three/HeroScene'))

type SceneState = 'idle' | 'loading' | 'ready' | 'failed'

/** Roughly when the hero entrance timeline below has settled. */
const INTRO_DURATION_MS = 1900

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const visible = useIsVisible(sectionRef)
  const [sceneState, setSceneState] = useState<SceneState>('idle')
  const [tier] = useState(() => getDeviceTier())
  const handleSceneReady = useCallback(() => setSceneState('ready'), [])

  useEffect(() => {
    if (tier === 'low') return
    let cancelIdle = () => {}
    let timer = 0
    const unsubscribe = onAppReady(() => {
      // WebGL start-up (context creation, shader compilation) is main-thread heavy: let the
      // entrance animation finish first, then wait for an idle moment. The static visual shows meanwhile.
      timer = window.setTimeout(
        () => {
          cancelIdle = whenIdle(() => {
            if (supportsWebGL()) setSceneState((state) => (state === 'idle' ? 'loading' : state))
          }, 2500)
        },
        reducedMotion ? 0 : INTRO_DURATION_MS,
      )
    })
    return () => {
      unsubscribe()
      window.clearTimeout(timer)
      cancelIdle()
    }
  }, [tier, reducedMotion])

  useGSAP(
    () => {
      if (reducedMotion) return
      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } })
      timeline
        .from('[data-hero="badge"]', { autoAlpha: 0, y: 14, duration: 0.6 })
        .from('[data-hero-line]', { yPercent: 115, duration: 1.1, stagger: 0.12 }, '-=0.3')
        .from('[data-hero="role"]', { autoAlpha: 0, y: 18, duration: 0.7 }, '-=0.7')
        .from('[data-hero="experience"]', { autoAlpha: 0, y: 18, duration: 0.7 }, '-=0.55')
        .from('[data-hero="description"]', { autoAlpha: 0, y: 18, duration: 0.7 }, '-=0.55')
        .from('[data-hero="cta"]', { autoAlpha: 0, y: 18, duration: 0.7 }, '-=0.5')
        .from('[data-hero="meta"]', { autoAlpha: 0, duration: 0.6 }, '-=0.35')
        .from('[data-hero="visual"]', { autoAlpha: 0, scale: 0.95, duration: 1.6, ease: 'power2.out' }, 0.15)
        .from('[data-hero="scroll"]', { autoAlpha: 0, y: -8, duration: 0.6 }, '-=0.9')
      const unsubscribe = onAppReady(() => timeline.play())

      // Gentle parallax as the hero scrolls away.
      gsap.to('[data-hero="content"]', {
        yPercent: -8,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-hero="visual-parallax"]', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      return () => unsubscribe()
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  const showScene = sceneState === 'loading' || sceneState === 'ready'

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pb-24 pt-28 sm:pb-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <div className="absolute -top-48 left-[20%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2),transparent_62%)]" />
        <div className="absolute -bottom-56 -right-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.13),transparent_60%)]" />
      </div>

      <div data-hero="visual-parallax" aria-hidden="true" className="absolute inset-0 -z-10">
        {/* GSAP animates this wrapper; responsive opacity lives on the inner element so inline styles never pin it. */}
        <div data-hero="visual" className="absolute inset-0">
          <div className="absolute inset-0 opacity-45 sm:opacity-55 lg:opacity-100">
            <HeroVisualFallback className={cn('transition-opacity duration-1000', sceneState === 'ready' ? 'opacity-0' : 'opacity-100')} />
            {showScene ? (
              <ErrorBoundary fallback={null} onError={() => setSceneState('failed')}>
                <Suspense fallback={null}>
                  <HeroScene
                    active={visible}
                    reducedMotion={reducedMotion}
                    tier={tier === 'high' ? 'high' : 'mid'}
                    showLabels={isDesktop}
                    eventSource={sectionRef}
                    onReady={handleSceneReady}
                    className={cn('transition-opacity duration-1000', sceneState === 'ready' ? 'opacity-100' : 'opacity-0')}
                  />
                </Suspense>
              </ErrorBoundary>
            ) : null}
          </div>
        </div>
      </div>
      {/* Keeps copy readable where the scene sits behind it on small screens. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-night via-night/70 to-transparent lg:via-night/30" />

      <div data-hero="content" className="container-page relative">
        <div className="max-w-2xl lg:max-w-[42rem]">
          <p
            data-hero="badge"
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-xs text-fg/80 backdrop-blur-sm sm:text-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </p>

          <h1 id="hero-title" className="mt-7 text-[clamp(2.9rem,9vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero-line className="block">
                Hi, I&rsquo;m
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.14em]">
              <span data-hero-line className="text-gradient block">
                {profile.name}.
              </span>
            </span>
          </h1>

          <p data-hero="role" className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-sm sm:text-base">
            {profile.headline.map((item, index) => (
              <Fragment key={item}>
                {index > 0 ? (
                  <span aria-hidden="true" className="text-primary/70">
                    |
                  </span>
                ) : null}
                {index > 0 ? <span className="sr-only">, </span> : null}
                <span className={index === 0 ? 'text-fg' : 'text-secondary-soft'}>{item}</span>
              </Fragment>
            ))}
          </p>

          <p data-hero="experience" className="mt-5 text-lg font-medium text-fg sm:text-xl">
            {experienceLabelTitle} of Experience Building Web Applications.
          </p>

          <p data-hero="description" className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}
          </p>

          <div data-hero="cta" className="mt-9 flex flex-wrap gap-3">
            <SectionLink to="projects" className={buttonClasses('primary', 'lg')}>
              View My Projects
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </SectionLink>
            <a href={profile.resume.href} download={profile.resume.fileName} className={buttonClasses('secondary', 'lg')}>
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>
            <SectionLink to="contact" className={buttonClasses('accent', 'lg')}>
              Hire Me
            </SectionLink>
          </div>

          <ul data-hero="meta" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li className="inline-flex items-center gap-2">
              <MapPin size={15} aria-hidden="true" className="text-secondary" />
              {profile.location.short}
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
                <Mail size={15} aria-hidden="true" className="text-secondary" />
                {profile.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-7 hidden justify-center sm:flex [@media(max-height:760px)]:hidden">
        <SectionLink
          data-hero="scroll"
          to="about"
          aria-label="Scroll to the About section"
          className="flex flex-col items-center gap-2.5 rounded-full p-2 text-muted transition-colors hover:text-fg"
        >
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.32em]">Scroll</span>
          <span aria-hidden="true" className="flex h-9 w-5 justify-center rounded-full border border-line-strong">
            <span className="mt-1.5 h-1.5 w-1 rounded-full bg-secondary motion-safe:animate-scroll-dot" />
          </span>
        </SectionLink>
      </div>
    </section>
  )
}
