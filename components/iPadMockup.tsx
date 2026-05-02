import React from 'react'

/* ─────────────────────────────────────────────────────────────
   Photo-realistic iPad Pro 12.9" CSS mockup
   Portrait orientation, Space Gray
   ───────────────────────────────────────────────────────────── */
export function IPadMockup({ scale = 1 }: { scale?: number }) {
  return (
    <div style={{
      display: 'inline-block',
      transform: `scale(${scale})`,
      transformOrigin: 'center bottom',
      filter: [
        'drop-shadow(0 40px 30px rgba(0,0,0,0.9))',
        'drop-shadow(0 10px 12px rgba(0,0,0,0.6))',
        'drop-shadow(0 0 30px rgba(171,255,2,0.08))',
      ].join(' '),
    }}>
      <div style={{
        transform: 'perspective(900px) rotateX(2deg) rotateY(8deg)',
        transformStyle: 'preserve-3d',
      }}>
        {/* ── Body ── */}
        <div style={{
          width: 272,
          height: 374,
          position: 'relative',
          background: 'linear-gradient(160deg, #3d3d3f 0%, #2e2e30 50%, #28282a 100%)',
          borderRadius: 26,
          boxShadow: [
            'inset 0 0 0 1px rgba(255,255,255,0.1)',
            'inset 0 1px 0 rgba(255,255,255,0.15)',
            'inset 0 -1px 0 rgba(0,0,0,0.4)',
          ].join(', '),
        }}>

          {/* Chamfer top edge */}
          <div style={{
            position: 'absolute', top: 0, left: 14, right: 14, height: 1.5,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25) 30%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.25) 70%, transparent)',
            borderRadius: '26px 26px 0 0',
          }} />

          {/* Chamfer left edge */}
          <div style={{
            position: 'absolute', left: 0, top: 14, bottom: 14, width: 1.5,
            background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0.15) 70%, transparent)',
          }} />

          {/* Top camera bar */}
          <div style={{
            position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
            width: 140, height: 22,
            background: 'linear-gradient(180deg, #1e1e20, #242426)',
            borderRadius: '0 0 10px 10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, zIndex: 10,
          }}>
            {/* TrueDepth camera */}
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#111', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#0a0a0a' }} />
            </div>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1a1a1a' }} />
            <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#222' }} />
          </div>

          {/* Power / Touch ID (top right) */}
          <div style={{
            position: 'absolute', top: 18, right: -3,
            width: 3.5, height: 32,
            background: 'linear-gradient(90deg, #2a2a2c, #3a3a3c)',
            borderRadius: '0 2px 2px 0',
            boxShadow: '1px 0 0 rgba(255,255,255,0.07)',
          }} />

          {/* Volume buttons left */}
          {[80, 126].map((top, i) => (
            <div key={i} style={{
              position: 'absolute', left: -3, top,
              width: 3.5, height: 38,
              background: 'linear-gradient(270deg, #2a2a2c, #3a3a3c)',
              borderRadius: '2px 0 0 2px',
              boxShadow: '-1px 0 0 rgba(255,255,255,0.06)',
            }} />
          ))}

          {/* Apple Pencil attachment strip (right edge) */}
          <div style={{
            position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
            width: 3, height: 160,
            background: 'linear-gradient(180deg, #f5f5f7, #e8e8ea 50%, #f0f0f2)',
            borderRadius: '0 2px 2px 0',
            boxShadow: '2px 0 6px rgba(0,0,0,0.4)',
            zIndex: 5,
          }}>
            {/* Pencil ring */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
              width: 3, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.15)',
            }} />
          </div>

          {/* ── Screen bezel ── */}
          <div style={{
            position: 'absolute',
            inset: '8px 6px',
            background: '#0a0a0a',
            borderRadius: 20,
            overflow: 'hidden',
          }}>
            {/* Screen background */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(155deg, #0c1a2e 0%, #06101e 100%)',
            }} />

            {/* Glass sheen */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(145deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
              borderRadius: 20,
              pointerEvents: 'none', zIndex: 20,
            }} />

            {/* ── iOS Status bar ── */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 28,
              background: 'rgba(6,16,30,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0 16px', zIndex: 10,
            }}>
              <span style={{ fontFamily: 'system-ui, sans-serif', fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>9:41</span>
              <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                {/* Signal */}
                {[3,5,7,9].map((h,i) => <div key={i} style={{ width: 3, height: h, background: `rgba(255,255,255,${i < 3 ? 0.9 : 0.3})`, borderRadius: 1 }} />)}
                {/* Wifi */}
                <svg width="13" height="10" viewBox="0 0 24 18" fill="rgba(255,255,255,0.85)">
                  <path d="M12 4C8.22 4 4.77 5.38 2.12 7.73L0 5.61C3.22 2.71 7.42 1 12 1s8.78 1.71 11.88 4.61L21.76 7.73C19.11 5.38 15.66 4 12 4z"/>
                  <path d="M12 10c-2.35 0-4.47.9-6.05 2.37L4.07 10.5C6.16 8.61 8.96 7.5 12 7.5s5.84 1.11 7.93 3L18.05 12.37C16.47 10.9 14.35 10 12 10z"/>
                  <circle cx="12" cy="17" r="2"/>
                </svg>
                {/* Battery */}
                <div style={{ position: 'relative', width: 20, height: 11, border: '1.5px solid rgba(255,255,255,0.8)', borderRadius: 2 }}>
                  <div style={{ position: 'absolute', inset: '1.5px', background: 'rgba(255,255,255,0.85)', borderRadius: 1, width: '80%' }} />
                  <div style={{ position: 'absolute', right: -4, top: '50%', transform: 'translateY(-50%)', width: 2.5, height: 5, background: 'rgba(255,255,255,0.6)', borderRadius: '0 1px 1px 0' }} />
                </div>
              </div>
            </div>

            {/* ── App content area ── */}
            <div style={{
              position: 'absolute', top: 28, left: 0, right: 0, bottom: 20,
              overflowY: 'hidden',
              padding: '12px 14px 10px',
              display: 'flex', flexDirection: 'column', gap: 10,
            }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: 8, fontWeight: 700, letterSpacing: '0.15em', color: '#abff02' }}>FRONTIER CASCADIA</div>
                  <div style={{ fontFamily: 'system-ui', fontSize: 9, color: 'rgba(255,255,255,0.4)', marginTop: 1 }}>2026 Hackathon</div>
                </div>
                <div style={{
                  fontSize: 8, fontWeight: 700, letterSpacing: '0.1em',
                  padding: '3px 8px', borderRadius: 100,
                  background: 'rgba(171,255,2,0.15)', color: '#abff02',
                  border: '1px solid rgba(171,255,2,0.3)',
                  fontFamily: 'Space Mono, monospace',
                }}>OPEN</div>
              </div>

              {/* Hero card */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(171,255,2,0.12), rgba(5,36,36,0.9))',
                border: '1px solid rgba(171,255,2,0.25)',
                borderRadius: 14, padding: '12px 14px',
              }}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: 22, color: '#fff', letterSpacing: '-0.5px', lineHeight: 1 }}>Sept 19</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: 22, color: '#abff02', letterSpacing: '-0.5px', lineHeight: 1.1 }}>2026</div>
                <div style={{ fontFamily: 'system-ui', fontSize: 9, color: 'rgba(255,255,255,0.5)', marginTop: 5 }}>Seattle, WA · 12 Hours · Free</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {['12 HRS','$10K+','FREE'].map(tag => (
                    <span key={tag} style={{ fontFamily: 'Space Mono, monospace', fontSize: 7, fontWeight: 700, padding: '2px 6px', borderRadius: 100, background: 'rgba(171,255,2,0.15)', color: '#abff02', border: '1px solid rgba(171,255,2,0.2)' }}>{tag}</span>
                  ))}
                </div>
              </div>

              {/* Schedule section */}
              <div>
                <div style={{ fontFamily: 'Space Mono, monospace', fontSize: 7, fontWeight: 700, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.3)', marginBottom: 6, textTransform: 'uppercase' }}>Schedule</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[
                    ['7:45', 'Check-in & Breakfast',    false],
                    ['8:30', 'Hacking Begins',          true ],
                    ['12:30','Lunch + Workshops',        false],
                    ['6:00', 'Submissions Close',        true ],
                    ['8:30', 'Awards Ceremony',          true ],
                  ].map(([t, ev, hi]) => (
                    <div key={t as string} style={{
                      display: 'flex', gap: 8, alignItems: 'center',
                      padding: '5px 8px', borderRadius: 8,
                      background: hi ? 'rgba(171,255,2,0.07)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${hi ? 'rgba(171,255,2,0.16)' : 'rgba(255,255,255,0.05)'}`,
                    }}>
                      <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 7, color: '#4a7a5a', minWidth: 28 }}>{t as string}</span>
                      <span style={{ fontFamily: 'system-ui', fontSize: 9, color: hi ? '#abff02' : 'rgba(255,255,255,0.7)', fontWeight: hi ? 600 : 400 }}>{ev as string}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div style={{
                marginTop: 'auto',
                background: '#abff02',
                color: '#052424',
                borderRadius: 12,
                padding: '10px 0',
                textAlign: 'center',
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 800,
                fontSize: 11,
                letterSpacing: '0.08em',
              }}>
                APPLY NOW — FREE →
              </div>
            </div>

            {/* Home indicator */}
            <div style={{
              position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)',
              width: 80, height: 3, borderRadius: 2,
              background: 'rgba(255,255,255,0.25)',
            }} />
          </div>
        </div>
      </div>
    </div>
  )
}
