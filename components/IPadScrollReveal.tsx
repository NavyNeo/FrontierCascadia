import React, { useRef, useEffect, useState } from 'react'
import { useScroll, useTransform, motion, useMotionValue, useSpring } from 'framer-motion'

/* ─────────────────────────────────────────────────────────────
   IPadScrollReveal

   Phase 1 (0 → animFrac): iPad grows + rotates into viewport fill
   Phase 2 (animFrac → 1): iPad stays full-screen, inner content
                            is translated upward by the outer scroll

   Total section height = ANIM_VH + measured content height
   ───────────────────────────────────────────────────────────── */

const ANIM_VH = 150   // vh consumed purely by the grow animation

interface Props { children: React.ReactNode }

export function IPadScrollReveal({ children }: Props) {
  const sectionRef  = useRef<HTMLDivElement>(null)
  const contentRef  = useRef<HTMLDivElement>(null)
  const [totalH,  setTotalH]  = useState(9000)  // px, recalculated after mount
  const [animFrac, setAnimFrac] = useState(0.25) // fraction of scroll for anim phase

  /* Measure inner content height after first render */
  useEffect(() => {
    const measure = () => {
      const el = contentRef.current
      if (!el) return
      const vh = window.innerHeight
      const animPx = ANIM_VH * vh / 100
      const contentH = el.scrollHeight
      const total = animPx + contentH - vh + 40  // 40 = status bar + home bar
      setTotalH(Math.max(total, 4000))
      setAnimFrac(animPx / total)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  /* Phase 1 — iPad flies up from below + grows */
  const slideY  = useTransform(scrollYProgress, [0, animFrac * 0.55], ['110vh', '0vh'], { clamp: true })
  const rotateX = useTransform(scrollYProgress, [0, animFrac * 0.7],  [18, 0], { clamp: true })
  const scale   = useTransform(scrollYProgress, [0, animFrac],         [0.45, 0.91], { clamp: true })

  /* Phase 2 — inner content scroll (raw value, no spring for accuracy) */
  const contentY = useTransform(
    scrollYProgress,
    [animFrac, 1],
    [0, -(totalH - ANIM_VH * (typeof window !== 'undefined' ? window.innerHeight : 900) / 100)],
    { clamp: true }
  )

  /* Ambient glow intensity */
  const glowOp = useTransform(scrollYProgress, [animFrac * 0.6, animFrac], [0, 1], { clamp: true })

  return (
    <div ref={sectionRef} style={{ height: totalH, position: 'relative' }}>
      {/* Sticky viewport */}
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden',
        background: '#052424',
        perspective: '1400px',
        perspectiveOrigin: '50% 46%',
      }}>
        {/* Ambient glow */}
        <motion.div style={{ opacity: glowOp, position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(171,255,2,0.055) 0%, transparent 70%)', pointerEvents:'none' }} />

        {/* iPad (flies up, grows, rotates into full view) */}
        <motion.div style={{ scale, rotateX, translateY: slideY, transformOrigin: 'center center', transformStyle: 'preserve-3d', width: '100vw', height: '100vh', willChange: 'transform' }}>
          <IPadFrame>
            {/* Inner content — driven by outer scroll during phase 2 */}
            <motion.div
              ref={contentRef}
              style={{ translateY: contentY, willChange: 'transform' }}
            >
              {children}
            </motion.div>
          </IPadFrame>
        </motion.div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   iPad Pro full-viewport frame — Space Black
   ───────────────────────────────────────────────────────────── */
function IPadFrame({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      width: '100vw', height: '100vh',
      position: 'relative',
      borderRadius: 28,
      overflow: 'hidden',
      background: 'linear-gradient(160deg, #2d2d2f 0%, #1e1e20 55%, #161618 100%)',
      boxShadow: [
        'inset 0 0 0 1px rgba(255,255,255,0.09)',
        'inset 0 1px 0 rgba(255,255,255,0.17)',
        'inset 0 -1px 0 rgba(0,0,0,0.5)',
        '0 0 0 1px rgba(0,0,0,0.85)',
        '0 60px 140px rgba(0,0,0,0.95)',
        '0 0 100px rgba(171,255,2,0.09)',
      ].join(', '),
    }}>
      {/* ── Top camera / sensor bar ── */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 190, height: 21,
        background: 'linear-gradient(180deg,#111113,#1b1b1d)',
        borderRadius: '0 0 16px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
        zIndex: 30,
        boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.05)',
      }}>
        {/* FaceID camera cluster */}
        <div style={{ width:9.5,height:9.5,borderRadius:'50%',background:'#090909',border:'1px solid rgba(255,255,255,0.07)',display:'flex',alignItems:'center',justifyContent:'center' }}>
          <div style={{ width:4.5,height:4.5,borderRadius:'50%',background:'#040404' }} />
        </div>
        <div style={{ display:'flex',gap:3 }}>
          <div style={{ width:5,height:5,borderRadius:'50%',background:'#181818' }} />
          <div style={{ width:3.5,height:3.5,borderRadius:'50%',background:'#222',marginTop:0.75 }} />
        </div>
      </div>

      {/* ── Side buttons ── */}
      {/* Power (right) */}
      <div style={{ position:'absolute',right:-3.5,top:'48%',transform:'translateY(-50%)',width:4.5,height:64,background:'linear-gradient(90deg,#232325,#313133)',borderRadius:'0 2.5px 2.5px 0',boxShadow:'1.5px 0 0 rgba(255,255,255,0.07)',zIndex:30 }} />
      {/* Volume (left) */}
      {[{ top:'38%', h:52 }, { top:'51%', h:52 }].map((b,i) => (
        <div key={i} style={{ position:'absolute',left:-3.5,top:b.top,transform:'translateY(-50%)',width:4.5,height:b.h,background:'linear-gradient(270deg,#232325,#313133)',borderRadius:'2.5px 0 0 2.5px',boxShadow:'-1.5px 0 0 rgba(255,255,255,0.06)',zIndex:30 }} />
      ))}

      {/* ── Edge chamfer highlights ── */}
      <div style={{ position:'absolute',top:0,left:20,right:20,height:1.5,background:'linear-gradient(90deg,transparent,rgba(255,255,255,0.22)30%,rgba(255,255,255,0.3)50%,rgba(255,255,255,0.22)70%,transparent)',zIndex:25,pointerEvents:'none' }} />
      <div style={{ position:'absolute',left:0,top:16,bottom:16,width:1.5,background:'linear-gradient(180deg,transparent,rgba(255,255,255,0.14)30%,rgba(255,255,255,0.2)50%,rgba(255,255,255,0.14)70%,transparent)',zIndex:25,pointerEvents:'none' }} />
      <div style={{ position:'absolute',right:0,top:16,bottom:16,width:1.5,background:'linear-gradient(180deg,transparent,rgba(255,255,255,0.14)30%,rgba(255,255,255,0.2)50%,rgba(255,255,255,0.14)70%,transparent)',zIndex:25,pointerEvents:'none' }} />

      {/* ── Screen area (clips content) ── */}
      <div style={{ position:'absolute', top:19, left:6, right:6, bottom:17, background:'#050f0f', overflow:'hidden' }}>
        {/* Glass sheen */}
        <div style={{ position:'absolute',inset:0,background:'linear-gradient(150deg,rgba(255,255,255,0.028)0%,transparent 38%)',pointerEvents:'none',zIndex:15 }} />
        <StatusBar />
        {/* Content window — clips translateY motion */}
        <div style={{ position:'absolute',top:28,left:0,right:0,bottom:0,overflow:'hidden' }}>
          {children}
        </div>
      </div>

      {/* ── Home indicator ── */}
      <div style={{ position:'absolute',bottom:6,left:'50%',transform:'translateX(-50%)',width:130,height:4,background:'rgba(255,255,255,0.2)',borderRadius:2,zIndex:30 }} />
    </div>
  )
}

/* ── iOS status bar ─────────────────────────────────────────── */
function StatusBar() {
  const [time, setTime] = useState('09:41')
  useEffect(() => {
    const upd = () => {
      const d = new Date()
      setTime(d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}))
    }
    upd(); const id = setInterval(upd,30000); return () => clearInterval(id)
  },[])
  return (
    <div style={{ position:'absolute',top:0,left:0,right:0,height:28,background:'rgba(5,12,12,0.88)',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 22px',zIndex:20,backdropFilter:'blur(24px)' }}>
      <span style={{ fontFamily:'system-ui,-apple-system,sans-serif',fontSize:11.5,fontWeight:600,color:'rgba(255,255,255,0.88)',letterSpacing:'0.01em' }}>{time}</span>
      <div style={{ display:'flex',gap:7,alignItems:'center' }}>
        {/* Signal */}
        <div style={{ display:'flex',gap:2,alignItems:'flex-end' }}>
          {[5,7,9.5,12].map((h,i)=><div key={i} style={{ width:3,height:h,background:i<3?'rgba(255,255,255,0.88)':'rgba(255,255,255,0.22)',borderRadius:1 }} />)}
        </div>
        {/* WiFi */}
        <svg width="15" height="12" viewBox="0 0 24 18">
          <path d="M12 3C8.07 3 4.49 4.47 1.72 6.92L0 5.2C3.23 2.09 7.42 0.2 12 0.2s8.77 1.89 12 5L22.28 6.92C19.51 4.47 15.93 3 12 3z" fill="rgba(255,255,255,0.88)"/>
          <path d="M12 8.5c-2.43 0-4.62.93-6.25 2.44L4.23 9.42C6.35 7.49 9.04 6.3 12 6.3s5.65 1.19 7.77 3.12L18.25 10.94C16.62 9.43 14.43 8.5 12 8.5z" fill="rgba(255,255,255,0.88)"/>
          <circle cx="12" cy="16.5" r="2.3" fill="rgba(255,255,255,0.88)"/>
        </svg>
        {/* Battery */}
        <div style={{ position:'relative',width:22,height:12,border:'1.5px solid rgba(255,255,255,0.72)',borderRadius:3.5 }}>
          <div style={{ position:'absolute',inset:1.5,background:'rgba(255,255,255,0.88)',borderRadius:2,width:'80%' }} />
          <div style={{ position:'absolute',right:-5,top:'50%',transform:'translateY(-50%)',width:3.5,height:6,background:'rgba(255,255,255,0.55)',borderRadius:'0 2px 2px 0' }} />
        </div>
      </div>
    </div>
  )
}
