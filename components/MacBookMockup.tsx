import React from 'react'

/* ─────────────────────────────────────────────────────────────
   Photo-realistic MacBook Pro 14" CSS mockup
   Viewed from slight above-front angle
   ───────────────────────────────────────────────────────────── */
export function MacBookMockup({ scale = 1 }: { scale?: number }) {
  return (
    <div style={{
      display: 'inline-block',
      transform: `scale(${scale})`,
      transformOrigin: 'center bottom',
      filter: [
        'drop-shadow(0 60px 40px rgba(0,0,0,0.8))',
        'drop-shadow(0 20px 20px rgba(0,0,0,0.6))',
        'drop-shadow(0 0 60px rgba(171,255,2,0.07))',
      ].join(' '),
    }}>
      {/* ── perspective wrapper ── */}
      <div style={{
        transform: 'perspective(1800px) rotateX(4deg) rotateY(-6deg)',
        transformStyle: 'preserve-3d',
      }}>

        {/* ════ LID ════ */}
        <div style={{
          width: 600,
          height: 378,
          position: 'relative',
          background: 'linear-gradient(170deg, #424242 0%, #323232 40%, #2c2c2c 100%)',
          borderRadius: '14px 14px 3px 3px',
          boxShadow: [
            'inset 0 0 0 1.5px rgba(255,255,255,0.08)',
            'inset 0 1px 0 rgba(255,255,255,0.12)',
            '0 -1px 0 rgba(0,0,0,0.5)',
          ].join(', '),
        }}>

          {/* Lid chamfer edge top */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, #505050, #606060 20%, #686868 50%, #606060 80%, #505050)',
            borderRadius: '14px 14px 0 0',
          }} />

          {/* Screen outer bezel */}
          <div style={{
            position: 'absolute',
            inset: '10px 12px 6px',
            background: '#161616',
            borderRadius: '10px 10px 2px 2px',
            boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.9)',
            overflow: 'hidden',
          }}>
            {/* ── Screen glass surface ── */}
            <div style={{
              position: 'absolute', inset: 0,
              background: '#0a0a0a',
              borderRadius: 9,
              overflow: 'hidden',
            }}>
              {/* Screen glow/ambient */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(171,255,2,0.09) 0%, transparent 65%)',
                pointerEvents: 'none', zIndex: 2,
              }} />

              {/* Glass sheen top-left */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '45%',
                background: 'linear-gradient(160deg, rgba(255,255,255,0.035) 0%, transparent 60%)',
                borderRadius: '9px 9px 0 0',
                pointerEvents: 'none', zIndex: 3,
              }} />

              {/* ── Notch ── */}
              <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: 160, height: 28,
                background: '#0a0a0a',
                borderRadius: '0 0 14px 14px',
                zIndex: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                {/* Face ID sensors */}
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#1a1a1a', border: '1px solid #222' }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1e1e1e' }} />
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#252525' }} />
              </div>

              {/* ── macOS menu bar ── */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 26,
                background: 'rgba(20,20,20,0.92)',
                backdropFilter: 'blur(20px)',
                display: 'flex', alignItems: 'center', padding: '0 14px',
                gap: 12, zIndex: 5,
              }}>
                {/* Apple logo */}
                <svg width="12" height="15" viewBox="0 0 56 68" fill="#c8c8c8">
                  <path d="M47.5 35.8c-.1-8.2 6.7-12.1 7-12.3-3.8-5.6-9.7-6.3-11.9-6.4-5-.5-9.9 3-12.5 3-2.5 0-6.4-2.9-10.6-2.8-5.4.1-10.5 3.2-13.3 8.2-5.7 9.9-1.5 24.5 4.1 32.5 2.7 3.9 5.9 8.3 10.1 8.1 4.1-.1 5.6-2.6 10.6-2.6 4.9 0 6.4 2.6 10.6 2.5 4.4-.1 7.2-3.9 9.8-7.9 3.1-4.5 4.4-8.9 4.5-9.1-.1 0-8.4-3.2-8.4-13.3z"/>
                  <path d="M39.5 12.2c2.3-2.8 3.8-6.6 3.4-10.5-3.3.2-7.4 2.3-9.7 5.1-2.1 2.5-4 6.4-3.5 10.1 3.7.3 7.5-1.9 9.8-4.7z"/>
                </svg>
                {['File','Edit','View','Terminal','Help'].map(m => (
                  <span key={m} style={{ fontSize: 10, color: 'rgba(255,255,255,0.75)', fontFamily: 'system-ui, sans-serif' }}>{m}</span>
                ))}
                {/* Right side */}
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontFamily: 'Space Mono, monospace' }}>Sat 19 Sep</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[0,1,2].map(i => (
                      <div key={i} style={{ width: 12, height: 12, borderRadius: 2, background: 'rgba(255,255,255,0.12)' }} />
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Terminal window ── */}
              <div style={{
                position: 'absolute', top: 32, left: 14, right: 14, bottom: 10,
                background: 'rgba(8,8,8,0.97)',
                borderRadius: 8,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.06)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.8)',
              }}>
                {/* Terminal title bar */}
                <div style={{
                  height: 30, background: 'linear-gradient(180deg,#2d2d2d,#252525)',
                  borderBottom: '1px solid #1a1a1a',
                  display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8,
                }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['#ff5f57','#febc2e','#28c840'].map(c => (
                      <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, boxShadow: `0 0 4px ${c}66` }} />
                    ))}
                  </div>
                  <span style={{ flex: 1, textAlign: 'center', fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'system-ui' }}>
                    frontier-cascadia — bash — 80×24
                  </span>
                </div>

                {/* Terminal body */}
                <div style={{
                  padding: '12px 16px',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 11.5,
                  lineHeight: 1.85,
                  height: 'calc(100% - 30px)',
                  overflow: 'hidden',
                }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span style={{ color: '#abff02' }}>❯</span>
                    <span style={{ color: '#c8e6c8' }}>./hackathon --pnw --year=2026</span>
                  </div>
                  <div style={{ color: '#4a7a5a', marginTop: 4 }}>Booting Frontier Cascadia…</div>
                  <div style={{ marginTop: 8 }}>
                    {[
                      ['DATE    ', 'September 19, 2026',  '#b0ccb0'],
                      ['LOCATION', 'Seattle, WA',          '#b0ccb0'],
                      ['FORMAT  ', '12 hours · HS only',  '#b0ccb0'],
                      ['PRIZES  ', '$10,000+',             '#abff02'],
                      ['COST    ', 'FREE',                 '#abff02'],
                      ['STATUS  ', '● APPLICATIONS OPEN', '#abff02'],
                    ].map(([k, v, color]) => (
                      <div key={k} style={{ display: 'flex', gap: 12, marginBottom: 1 }}>
                        <span style={{ color: '#4a7a5a', minWidth: 72, flexShrink: 0 }}>{k}</span>
                        <span style={{ color: color as string, fontWeight: (color === '#abff02') ? 700 : 400 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                    <span style={{ color: '#abff02' }}>❯</span>
                    <span style={{ display: 'inline-block', width: 8, height: 14, background: '#abff02', animation: 'blink 1.1s step-end infinite', verticalAlign: 'middle' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Apple logo on lid back — subtle */}
          <div style={{
            position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)',
            opacity: 0.12,
          }}>
            <svg width="30" height="37" viewBox="0 0 56 68" fill="white">
              <path d="M47.5 35.8c-.1-8.2 6.7-12.1 7-12.3-3.8-5.6-9.7-6.3-11.9-6.4-5-.5-9.9 3-12.5 3-2.5 0-6.4-2.9-10.6-2.8-5.4.1-10.5 3.2-13.3 8.2-5.7 9.9-1.5 24.5 4.1 32.5 2.7 3.9 5.9 8.3 10.1 8.1 4.1-.1 5.6-2.6 10.6-2.6 4.9 0 6.4 2.6 10.6 2.5 4.4-.1 7.2-3.9 9.8-7.9 3.1-4.5 4.4-8.9 4.5-9.1-.1 0-8.4-3.2-8.4-13.3z"/>
              <path d="M39.5 12.2c2.3-2.8 3.8-6.6 3.4-10.5-3.3.2-7.4 2.3-9.7 5.1-2.1 2.5-4 6.4-3.5 10.1 3.7.3 7.5-1.9 9.8-4.7z"/>
            </svg>
          </div>
        </div>

        {/* ════ HINGE ════ */}
        <div style={{
          width: 600, height: 5,
          background: 'linear-gradient(180deg, #2a2a2a 0%, #1e1e1e 100%)',
          boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.06), 0 2px 0 rgba(0,0,0,0.6)',
          position: 'relative', zIndex: 2,
        }} />

        {/* ════ BASE / KEYBOARD ════ */}
        <div style={{
          width: 600, height: 116,
          background: 'linear-gradient(180deg, #383838 0%, #2e2e2e 30%, #282828 100%)',
          borderRadius: '0 0 10px 10px',
          position: 'relative',
          boxShadow: [
            'inset 0 0 0 1px rgba(255,255,255,0.06)',
            'inset 0 1px 0 rgba(255,255,255,0.1)',
          ].join(', '),
          overflow: 'hidden',
        }}>
          {/* Subtle metal grain overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'repeating-linear-gradient(90deg, transparent 0, transparent 2px, rgba(255,255,255,0.008) 2px, rgba(255,255,255,0.008) 4px)',
            pointerEvents: 'none',
          }} />

          {/* Touch Bar */}
          <div style={{
            position: 'absolute', top: 7, left: '50%', transform: 'translateX(-50%)',
            width: 420, height: 16,
            background: 'linear-gradient(180deg, #1e1e1e, #171717)',
            borderRadius: 4,
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 10px',
            overflow: 'hidden',
          }}>
            {/* Brightness slider */}
            <div style={{ display: 'flex', gap: 3 }}>
              {Array.from({length: 6}).map((_,i) => (
                <div key={i} style={{ width: 16, height: 8, borderRadius: 2, background: `rgba(255,255,255,${0.06 + i*0.04})` }} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 3 }}>
              {Array.from({length: 4}).map((_,i) => (
                <div key={i} style={{ width: 14, height: 8, borderRadius: 2, background: 'rgba(255,255,255,0.08)' }} />
              ))}
            </div>
          </div>

          {/* Touch ID */}
          <div style={{
            position: 'absolute', top: 7, right: 14,
            width: 28, height: 16,
            background: 'linear-gradient(135deg, #3a3a3a, #2e2e2e)',
            borderRadius: 3,
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
          }} />

          {/* ── Keyboard ── */}
          <div style={{
            position: 'absolute', top: 30, left: 16, right: 16,
            display: 'flex', flexDirection: 'column', gap: 3,
          }}>
            {[
              // Function row
              { keys: 14, wide: false, height: 14 },
              // Number row
              { keys: 13, wide: false, height: 18 },
              // QWERTY
              { keys: 13, wide: false, height: 18 },
              // ASDF
              { keys: 11, wide: true, height: 18 },
              // ZXCV
              { keys: 10, wide: true, height: 18 },
              // Space row
              { keys: 0, space: true, height: 18 },
            ].map((row, ri) => (
              <div key={ri} style={{ display: 'flex', gap: 2.5, justifyContent: 'center', alignItems: 'center' }}>
                {row.space ? (
                  <>
                    {[40, 34, 34].map((w, i) => (
                      <Key key={i} width={w} height={row.height} />
                    ))}
                    <Key width={220} height={row.height} />
                    {[34, 34, 34, 34].map((w, i) => (
                      <Key key={i + 3} width={w} height={row.height} />
                    ))}
                  </>
                ) : (
                  <>
                    {ri === 3 && <Key width={46} height={row.height} />}
                    {ri === 4 && <Key width={58} height={row.height} />}
                    {Array.from({ length: row.keys }).map((_, i) => (
                      <Key key={i} width={ri === 0 ? 30 : 34} height={row.height} />
                    ))}
                    {ri === 1 && <Key width={46} height={row.height} />}
                    {ri === 2 && <Key width={38} height={row.height} />}
                    {ri === 3 && <Key width={46} height={row.height} />}
                    {ri === 4 && <Key width={58} height={row.height} />}
                  </>
                )}
              </div>
            ))}
          </div>

          {/* ── Trackpad ── */}
          <div style={{
            position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)',
            width: 130, height: 42,
            background: 'linear-gradient(180deg, #2e2e2e, #282828)',
            borderRadius: 7,
            border: '1px solid rgba(255,255,255,0.07)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
          }} />
        </div>

        {/* ════ BOTTOM LIP ════ */}
        <div style={{
          width: 618, height: 6, marginLeft: -9,
          background: 'linear-gradient(180deg, #222, #181818)',
          borderRadius: '0 0 5px 5px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.9)',
        }} />

        {/* ════ DESK REFLECTION ════ */}
        <div style={{
          width: 618, height: 40, marginLeft: -9,
          background: 'linear-gradient(180deg, rgba(171,255,2,0.03) 0%, transparent 100%)',
          borderRadius: '0 0 2px 2px',
          transform: 'scaleY(-1)',
          filter: 'blur(3px)',
          opacity: 0.4,
        }} />
      </div>
    </div>
  )
}

function Key({ width, height }: { width: number; height: number }) {
  return (
    <div style={{
      width, height,
      background: 'linear-gradient(180deg, #3c3c3c 0%, #323232 60%, #2c2c2c 100%)',
      borderRadius: 3,
      border: '1px solid rgba(0,0,0,0.5)',
      boxShadow: [
        'inset 0 1px 0 rgba(255,255,255,0.1)',
        '0 2px 0 rgba(0,0,0,0.6)',
        '0 2px 3px rgba(0,0,0,0.4)',
      ].join(', '),
      flexShrink: 0,
    }} />
  )
}
