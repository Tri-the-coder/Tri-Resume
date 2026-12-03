import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, MotionConfig, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import SiteHeader from './ui/SiteHeader'
import Resume from './ui/Resume'
import Works from './ui/Works'
import Contact from './ui/Contact'
import LoadingScreen from './ui/LoadingScreen'
import { RESUME } from './data/resume'

const BASE = import.meta.env.BASE_URL
const { person, cta } = RESUME

function Hero({ cueOpacity }: { cueOpacity: MotionValue<number> }) {
  const { scrollY } = useScroll()
  const fadeDist = typeof window !== 'undefined' ? window.innerHeight * 0.4 : 360
  const blur = useTransform(scrollY, [0, fadeDist], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollY, [0, fadeDist], [1, 0])
  const titleY = useTransform(scrollY, [0, fadeDist], [0, -96])
  const bodyY = useTransform(scrollY, [0, fadeDist], [0, -52])
  const titleSpacing = useTransform(scrollY, [0, fadeDist], ['0.01em', '0.42em'])
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <motion.div className="about" style={{ filter: blur, opacity }}>
                <div className="about-intro">
          <motion.h1 id="hero-name" className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            About Tri
          </motion.h1>
          <motion.div className="about-panel" style={{ y: bodyY }}>
            <p className="about-body">{person.intro}</p>
          </motion.div>
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">SCROLL</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

export default function App() {
  const { scrollY } = useScroll()
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(worksProgress, [0, 1], ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.41)'])
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <MotionConfig reducedMotion="user">
            <LoadingScreen />

            <div className="scene-bg" aria-hidden="true">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0a0e16']} />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

            <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />

            <motion.div className="stage-fog" style={{ background: fogBg }} aria-hidden="true" />

            <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      <SiteHeader />

            <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-right">{person.location}</div>
      </motion.div>

            <NoiseOverlay />

            <main className="content" id="main">
        <Hero cueOpacity={cueOpacity} />
        <Resume />
        <Works innerRef={worksRef} />
        <Contact />
      </main>
    </MotionConfig>
  )
}
