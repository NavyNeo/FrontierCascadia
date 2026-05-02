import React, { useEffect, useState, useRef } from 'react'
import { IPadScrollReveal } from './components/IPadScrollReveal'

/* ── countdown ─────────────────────────────────────────── */
function useCountdown(target: Date) {
  const [t, setT] = useState({ d: '--', h: '--', m: '--', s: '--' })
  useEffect(() => {
    const tick = () => {
      const diff = target.getTime() - Date.now()
      if (diff <= 0) { setT({ d:'00',h:'00',m:'00',s:'00' }); return }
      const pad = (n: number) => String(n).padStart(2,'0')
      setT({ d:pad(Math.floor(diff/86400000)), h:pad(Math.floor((diff%86400000)/3600000)), m:pad(Math.floor((diff%3600000)/60000)), s:pad(Math.floor((diff%60000)/1000)) })
    }
    tick(); const id = setInterval(tick,1000); return () => clearInterval(id)
  },[target])
  return t
}

/* ── count-up ──────────────────────────────────────────── */
function useCountUp(end: number) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min((now-start)/1800, 1)
        setVal(Math.round(p*p*end))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, { threshold:0.3 })
    obs.observe(el); return () => obs.disconnect()
  },[end])
  return { ref, val }
}

/* ── Nav ───────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  useEffect(() => {
    const h = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      setHidden(y > 120 && y > lastY.current)
      lastY.current = y
    }
    window.addEventListener('scroll', h, { passive:true })
    return () => window.removeEventListener('scroll', h)
  },[])
  const links = [['#about','About'],['#schedule','Schedule'],['#faq','FAQ'],['#apply','Apply']]
  return (
    <nav style={{ position:'fixed',top:0,left:0,right:0,zIndex:100,transition:'transform 0.35s cubic-bezier(0.4,0,0.2,1), background 0.3s, border-color 0.3s', transform: hidden ? 'translateY(-100%)' : 'translateY(0)', background: scrolled ? 'rgba(5,36,36,0.92)' : 'transparent', backdropFilter: scrolled ? 'blur(16px)' : 'none', borderBottom: scrolled ? '1px solid rgba(171,255,2,0.1)':'none' }}>
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 32px', height:60, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <a href="#top" style={{ fontFamily:'Space Mono,monospace', fontSize:12, fontWeight:700, letterSpacing:'0.15em', color:'#abff02', textDecoration:'none' }}>FRONTIER CASCADIA</a>
        <div style={{ display:'flex', alignItems:'center', gap:32 }}>
          {links.map(([href,label]) => (
            <a key={href} href={href} style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:14, fontWeight:500, color:'#6b9a7a', textDecoration:'none' }}
              onMouseEnter={e=>(e.currentTarget.style.color='#e8f5e8')}
              onMouseLeave={e=>(e.currentTarget.style.color='#6b9a7a')}>{label}</a>
          ))}
          <a href="#apply" style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:13, fontWeight:700, padding:'9px 20px', borderRadius:10, background:'#abff02', color:'#052424', textDecoration:'none' }}>Apply Now</a>
        </div>
      </div>
    </nav>
  )
}

/* ── stat block ────────────────────────────────────────── */
function Stat({ end, prefix='', suffix='', label }: { end:number; prefix?:string; suffix?:string; label:string }) {
  const { ref, val } = useCountUp(end)
  return (
    <div ref={ref} style={{ textAlign:'center' }}>
      <div style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:44, fontWeight:700, color:'#abff02', letterSpacing:'-1px', lineHeight:1 }}>
        {end===0 ? '$0' : `${prefix}${val.toLocaleString()}${suffix}`}
      </div>
      <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, letterSpacing:'0.15em', color:'#6b9a7a', marginTop:8, textTransform:'uppercase' }}>{label}</div>
    </div>
  )
}

/* ── FAQ item ──────────────────────────────────────────── */
function FAQ({ q, a }: { q:string; a:string }) {
  const [open, setOpen] = useState(false)
  return (
    <div onClick={()=>setOpen(o=>!o)} style={{ background: open ? 'rgba(13,46,46,0.9)':'rgba(7,31,31,0.6)', border:`1px solid ${open?'rgba(171,255,2,0.22)':'rgba(171,255,2,0.07)'}`, borderRadius:14, cursor:'pointer', transition:'all 0.2s' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 22px', gap:16 }}>
        <span style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:15, fontWeight:600, color:'#e8f5e8' }}>{q}</span>
        <span style={{ color:'#abff02', fontSize:22, flexShrink:0, transition:'transform 0.2s', transform: open?'rotate(45deg)':'none', lineHeight:1 }}>+</span>
      </div>
      {open && <div style={{ padding:'0 22px 18px', fontSize:14, lineHeight:1.7, color:'#6b9a7a', fontFamily:'Space Grotesk,sans-serif' }}>{a}</div>}
    </div>
  )
}

const FAQS: [string,string][] = [
  ['Who can participate?', "Any high school student in grades 9–12 in the Seattle metro area and broader Pacific Northwest. You don't need to know how to code yet — just be ready to learn fast."],
  ['Do I need a team?', "No. Come solo and find teammates at the event, bring friends, or hack alone. Teams can be up to 4 people."],
  ['What should I bring?', "Your laptop, a charger, and any hardware you want to use. We provide food, drinks, wifi, and power strips."],
  ['Is it really free?', "Yes. Completely free. Meals, snacks, swag, cloud credits, all of it. We want cost to be zero barrier to showing up."],
  ['What can I build?', "Anything that runs. Web apps, mobile apps, hardware, games, AI tools, browser extensions. If it works, it counts."],
  ['Do I need coding experience?', "Some helps, but we've seen beginners build incredible things with determination and mentors available all day. Don't count yourself out."],
]

/* ══════════════════════════════════════════════════════
   IPAD INNER CONTENT — everything that lives inside the screen
   ══════════════════════════════════════════════════════ */
function IPadContent() {
  const hackDate = new Date('2026-09-19T08:30:00-07:00')
  const cd = useCountdown(hackDate)

  return (
    <div style={{ background:'#052424', color:'#e8f5e8', minHeight:'100%' }}>

      {/* ── HERO SPLASH ─────────────────────────────── */}
      <section id="about" style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'60px 48px 40px', position:'relative', overflow:'hidden' }}>
        {/* Background radial */}
        <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(171,255,2,0.09) 0%, transparent 70%)',pointerEvents:'none' }} />

        {/* Mountain silhouettes */}
        <div style={{ position:'absolute',bottom:0,left:0,right:0,height:220,pointerEvents:'none',opacity:0.3 }}>
          <svg viewBox="0 0 1440 220" preserveAspectRatio="none" style={{ width:'100%',height:'100%' }}>
            <path d="M0,160 C80,130 160,150 260,108 C360,66 440,120 560,86 C680,52 760,108 880,76 C1000,44 1080,110 1200,78 C1320,46 1380,96 1440,68 L1440,220 L0,220Z" fill="#071f1f"/>
            <path d="M0,185 C100,160 190,178 300,142 C410,106 490,158 620,124 C750,90 830,148 960,114 C1090,80 1180,134 1310,102 L1440,80 L1440,220 L0,220Z" fill="#0a2a2a"/>
          </svg>
        </div>

        <div style={{ position:'relative', zIndex:1, maxWidth:720, width:'100%' }}>
          {/* Eyebrow */}
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 16px', borderRadius:100, marginBottom:22, background:'rgba(171,255,2,0.08)', border:'1px solid rgba(171,255,2,0.22)' }}>
            <span style={{ width:7,height:7,borderRadius:'50%',background:'#abff02',display:'inline-block',boxShadow:'0 0 8px #abff02' }} />
            <span style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.14em', color:'#abff02' }}>SEATTLE · PACIFIC NORTHWEST · 2026</span>
          </div>

          <h1 style={{ margin:'0 0 16px', lineHeight:0.95, letterSpacing:'-2px' }}>
            <span style={{ display:'block', fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(52px,8vw,88px)', color:'#e8f5e8' }}>Frontier</span>
            <span style={{ display:'block', fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(52px,8vw,88px)', color:'#abff02' }}>Cascadia</span>
          </h1>

          <p style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:17, color:'#6b9a7a', maxWidth:460, margin:'0 auto 28px', lineHeight:1.65 }}>
            The Pacific Northwest's largest one-day high school hackathon.<br/>12 hours · $10,000+ in prizes · Completely free.
          </p>

          {/* Countdown */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:4, marginBottom:30 }}>
            {([['d','DAYS'],['h','HRS'],['m','MIN'],['s','SEC']] as const).map(([k,lbl], i) => (
              <React.Fragment key={lbl}>
                {i>0 && <span style={{ fontFamily:'Space Mono,monospace', fontSize:28, color:'rgba(171,255,2,0.3)', margin:'0 4px', lineHeight:1 }}>:</span>}
                <div style={{ textAlign:'center', minWidth:62 }}>
                  <div style={{ fontFamily:'Space Mono,monospace', fontSize:'clamp(28px,4vw,40px)', fontWeight:700, color:'#abff02', lineHeight:1 }}>{cd[k]}</div>
                  <div style={{ fontFamily:'Space Mono,monospace', fontSize:9, letterSpacing:'0.16em', color:'#6b9a7a', marginTop:5 }}>{lbl}</div>
                </div>
              </React.Fragment>
            ))}
          </div>

          <div style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center' }}>
            <a href="#apply" style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:13, fontWeight:700, letterSpacing:'0.08em', padding:'14px 30px', borderRadius:12, background:'#abff02', color:'#052424', textDecoration:'none' }}>APPLY — IT'S FREE</a>
            <a href="#schedule" style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:13, fontWeight:600, letterSpacing:'0.06em', padding:'14px 30px', borderRadius:12, border:'1px solid rgba(171,255,2,0.28)', color:'#abff02', textDecoration:'none' }}>VIEW SCHEDULE ↓</a>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────── */}
      <div style={{ overflow:'hidden', borderTop:'1px solid rgba(171,255,2,0.1)', borderBottom:'1px solid rgba(171,255,2,0.1)', background:'rgba(171,255,2,0.03)' }}>
        <div style={{ display:'flex', whiteSpace:'nowrap', animation:'marquee 28s linear infinite' }}>
          {[0,1,2,3].map(i=>(
            <span key={i} style={{ display:'inline-block', padding:'10px 0', fontSize:11, fontWeight:700, letterSpacing:'0.15em', color:'#abff02', fontFamily:'Space Mono,monospace', flexShrink:0, paddingRight:60 }}>
              Sept 19, 2026  ·  Seattle, WA  ·  12 Hours  ·  $10,000+  ·  High School  ·  Real Software. Real Judges.  ·
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ───────────────────────────────────── */}
      <section style={{ padding:'80px 48px', background:'#052424' }}>
        <div style={{ maxWidth:800, margin:'0 auto' }}>
          <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.18em', color:'#abff02', marginBottom:18 }}>// ABOUT</div>
          <h2 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(26px,3.5vw,42px)', color:'#e8f5e8', margin:'0 0 28px', lineHeight:1.2, letterSpacing:'-0.4px' }}>
            We think high school students can build software that matters.
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:28 }}>
            {["Frontier Cascadia is one day — September 19, 2026 — where the next generation of Pacific Northwest builders stop watching and start shipping. Not a classroom exercise. Real software, real judges, real stakes.",
              "We started this because we believe the next Stripe, the next GitHub will be built by someone who's 16 and hasn't been told it's too hard yet. We're here to give them the room to try."
            ].map((p,i) => <p key={i} style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:15, lineHeight:1.75, color:'#6b9a7a', margin:0 }}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────── */}
      <div style={{ padding:'60px 48px', background:'rgba(7,31,31,0.7)', borderTop:'1px solid rgba(171,255,2,0.08)', borderBottom:'1px solid rgba(171,255,2,0.08)' }}>
        <div style={{ maxWidth:800, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))', gap:40 }}>
          <Stat end={10000} prefix="$" suffix="+" label="In Prizes" />
          <Stat end={12} suffix=" hrs" label="Hacking" />
          <Stat end={150} suffix="+" label="Hackers" />
          <Stat end={0} label="Cost to Enter" />
        </div>
      </div>

      {/* ── FORMAT ──────────────────────────────────── */}
      <section style={{ padding:'80px 48px', background:'#052424' }}>
        <div style={{ maxWidth:900, margin:'0 auto' }}>
          <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.18em', color:'#abff02', marginBottom:18 }}>// FORMAT</div>
          <h2 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(24px,3vw,38px)', color:'#e8f5e8', margin:'0 0 40px', letterSpacing:'-0.4px' }}>How it works</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:18 }}>
            {[{ n:'01',title:'Arrive & Team Up',body:"Check in at 7:45 AM. Find your team or solo-queue. Breakfast and coffee ready. Sponsors set up booths, mentors mingle." },
              { n:'02',title:'Build for 12 Hours',body:"Hacking starts at 8:30 AM sharp. Workshops, mentors, and API credits available all day. Lunch at 12:30 PM." },
              { n:'03',title:'Demo & Win',body:"Submissions close at 6:00 PM. Live demos to industry judges. Awards ceremony at 8:30 PM." }
            ].map(({n,title,body})=>(
              <div key={n} style={{ padding:'26px', borderRadius:16, background:'rgba(13,46,46,0.55)', border:'1px solid rgba(171,255,2,0.08)' }}>
                <div style={{ fontFamily:'Space Mono,monospace', fontSize:36, fontWeight:700, color:'rgba(171,255,2,0.2)', marginBottom:14, lineHeight:1 }}>{n}</div>
                <h3 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:17, color:'#e8f5e8', margin:'0 0 8px' }}>{title}</h3>
                <p style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:14, color:'#6b9a7a', lineHeight:1.7, margin:0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE ────────────────────────────────── */}
      <section id="schedule" style={{ padding:'80px 48px', background:'rgba(7,31,31,0.5)' }}>
        <div style={{ maxWidth:680, margin:'0 auto' }}>
          <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.18em', color:'#abff02', marginBottom:18 }}>// SCHEDULE</div>
          <h2 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(24px,3vw,38px)', color:'#e8f5e8', margin:'0 0 36px', letterSpacing:'-0.4px' }}>September 19, 2026</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
            {[['7:45 AM','Doors Open — Check-in & Breakfast',false],
              ['8:30 AM','Opening Ceremony — Hacking Begins',true],
              ['12:30 PM','Lunch + Sponsor Workshops',false],
              ['3:00 PM','Mentorship Hours',false],
              ['6:00 PM','Submissions Close',true],
              ['6:30 PM','Dinner + Judging',false],
              ['8:30 PM','Demo Night — Awards Ceremony',true],
            ].map(([t,ev,hi])=>(
              <div key={t as string} style={{ display:'flex', alignItems:'center', gap:22, padding:'13px 18px', borderRadius:12, background: hi ? 'rgba(171,255,2,0.07)':'rgba(13,46,46,0.4)', border:`1px solid ${hi?'rgba(171,255,2,0.2)':'rgba(171,255,2,0.05)'}` }}>
                <span style={{ fontFamily:'Space Mono,monospace', fontSize:11, color:'#6b9a7a', minWidth:72, flexShrink:0 }}>{t as string}</span>
                <span style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:14, fontWeight: hi?600:400, color: hi?'#abff02':'#e8f5e8', flex:1 }}>{ev as string}</span>
                {hi && <span style={{ fontFamily:'Space Mono,monospace', fontSize:9, padding:'2px 8px', borderRadius:100, background:'rgba(171,255,2,0.12)', color:'#abff02', flexShrink:0 }}>KEY</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRIZES ──────────────────────────────────── */}
      <section style={{ padding:'80px 48px', background:'#052424' }}>
        <div style={{ maxWidth:900, margin:'0 auto' }}>
          <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.18em', color:'#abff02', marginBottom:18 }}>// PRIZES</div>
          <h2 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(24px,3vw,38px)', color:'#e8f5e8', margin:'0 0 40px', letterSpacing:'-0.4px' }}>$10,000+ up for grabs</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:18 }}>
            {[
              {place:'1st Place',amount:'$5,000',perks:['Grand Prize Trophy','AWS / GCP Credits','Internship Intros','Exclusive Swag'],grand:true},
              {place:'2nd Place',amount:'$2,500',perks:['Runner-Up Trophy','Cloud Credits','Swag Pack'],grand:false},
              {place:'3rd Place',amount:'$1,000',perks:['Third Place Trophy','Cloud Credits','Swag Pack'],grand:false},
            ].map(({place,amount,perks,grand})=>(
              <div key={place} style={{ padding:'26px', borderRadius:18, position:'relative', background: grand?'linear-gradient(135deg,rgba(171,255,2,0.1),rgba(13,46,46,0.85))':'rgba(13,46,46,0.55)', border:`1px solid ${grand?'rgba(171,255,2,0.3)':'rgba(171,255,2,0.08)'}`, boxShadow: grand?'0 0 40px rgba(171,255,2,0.07)':'none' }}>
                {grand && <div style={{ position:'absolute', top:14, right:14, fontSize:9, fontWeight:700, letterSpacing:'0.1em', padding:'3px 8px', borderRadius:100, background:'#abff02', color:'#052424' }}>GRAND</div>}
                <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.14em', color:'#6b9a7a', marginBottom:8 }}>{place}</div>
                <div style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:40, fontWeight:700, color:'#abff02', letterSpacing:'-1px', marginBottom:18, lineHeight:1 }}>{amount}</div>
                <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
                  {perks.map(p=>(
                    <div key={p} style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ color:'#abff02', fontSize:13 }}>✓</span>
                      <span style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:13, color:'#e8f5e8' }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:13, color:'#6b9a7a', textAlign:'center', marginTop:24 }}>+ Category prizes, sponsor awards, special recognition tracks. Total $10,000+.</p>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────── */}
      <section id="faq" style={{ padding:'80px 48px', background:'rgba(7,31,31,0.5)' }}>
        <div style={{ maxWidth:660, margin:'0 auto' }}>
          <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.18em', color:'#abff02', marginBottom:18 }}>// FAQ</div>
          <h2 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(24px,3vw,38px)', color:'#e8f5e8', margin:'0 0 32px', letterSpacing:'-0.4px' }}>Questions</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {FAQS.map(([q,a])=><FAQ key={q} q={q} a={a}/>)}
          </div>
        </div>
      </section>

    </div>
  )
}

/* ══════════════════════════════════════════════════════
   APPLY SECTION — lives outside the iPad on the normal page
   ══════════════════════════════════════════════════════ */
function ApplySection() {
  const [notifyEmail, setNotifyEmail] = useState('')
  const [notifySent, setNotifySent] = useState(false)
  const [form, setForm] = useState({ name:'',email:'',school:'',grade:'',experience:'' })
  const [sent, setSent] = useState(false)

  const submitNotify = async (e: React.FormEvent) => {
    e.preventDefault()
    try { await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'notify',email:notifyEmail}).toString()}) } catch {}
    setNotifySent(true)
  }
  const submitApply = async (e: React.FormEvent) => {
    e.preventDefault()
    try { await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'apply',...form}).toString()}) } catch {}
    setSent(true)
  }

  const inp: React.CSSProperties = { width:'100%', padding:'12px 16px', borderRadius:12, fontSize:14, background:'rgba(13,46,46,0.9)', border:'1px solid rgba(171,255,2,0.15)', color:'#e8f5e8', outline:'none', fontFamily:'Space Grotesk,sans-serif' }
  const lbl: React.CSSProperties = { display:'block', fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.14em', color:'#6b9a7a', marginBottom:7 }

  return (
    <div style={{ background:'#052424' }}>
      {/* ── APPLY ── */}
      <section id="apply" style={{ padding:'100px 48px 80px', background:'#052424' }}>
        <div style={{ maxWidth:500, margin:'0 auto', textAlign:'center' }}>
          <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.18em', color:'#abff02', marginBottom:18 }}>// APPLY</div>
          <h2 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(32px,4vw,52px)', color:'#e8f5e8', margin:'0 0 10px', letterSpacing:'-0.6px' }}>Ready to build?</h2>
          <p style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:15, color:'#6b9a7a', marginBottom:36 }}>Applications are open. Spots are limited. It's free — no reason not to apply.</p>
          {sent ? (
            <div style={{ padding:'48px 32px', borderRadius:20, background:'rgba(171,255,2,0.07)', border:'1px solid rgba(171,255,2,0.22)', textAlign:'center' }}>
              <div style={{ fontSize:44, marginBottom:14 }}>🎉</div>
              <div style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:20, color:'#abff02', marginBottom:8 }}>Application received!</div>
              <p style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:14, color:'#6b9a7a', margin:0 }}>We'll be in touch. Get ready to build something real.</p>
            </div>
          ) : (
            <form name="apply" method="POST" data-netlify="true" onSubmit={submitApply} style={{ textAlign:'left', display:'flex', flexDirection:'column', gap:18 }}>
              <input type="hidden" name="form-name" value="apply" />
              {[{name:'name',label:'FULL NAME',type:'text',ph:'Your name'},{name:'email',label:'EMAIL',type:'email',ph:'you@email.com'},{name:'school',label:'SCHOOL',type:'text',ph:'Your high school'}].map(({name,label,type,ph})=>(
                <div key={name}>
                  <label style={lbl}>{label}</label>
                  <input type={type} name={name} required placeholder={ph} value={form[name as keyof typeof form]} onChange={e=>setForm(f=>({...f,[name]:e.target.value}))} style={inp}
                    onFocus={e=>(e.target.style.borderColor='rgba(171,255,2,0.4)')} onBlur={e=>(e.target.style.borderColor='rgba(171,255,2,0.15)')}/>
                </div>
              ))}
              <div>
                <label style={lbl}>GRADE</label>
                <select name="grade" required value={form.grade} onChange={e=>setForm(f=>({...f,grade:e.target.value}))} style={{...inp,appearance:'none' as any}}>
                  <option value="">Select grade</option>
                  {['9th','10th','11th','12th'].map(g=><option key={g} value={g}>{g} Grade</option>)}
                </select>
              </div>
              <div>
                <label style={lbl}>EXPERIENCE (OPTIONAL)</label>
                <select name="experience" value={form.experience} onChange={e=>setForm(f=>({...f,experience:e.target.value}))} style={{...inp,appearance:'none' as any}}>
                  <option value="">Select level</option>
                  {['Beginner','Some experience','Intermediate','Advanced'].map(l=><option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <button type="submit" style={{ width:'100%', padding:'15px', borderRadius:12, border:'none', cursor:'pointer', fontFamily:'Space Grotesk,sans-serif', fontSize:13, fontWeight:700, letterSpacing:'0.1em', background:'#abff02', color:'#052424', marginTop:4 }}>
                SUBMIT APPLICATION →
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── NOTIFY STRIP ── */}
      <div style={{ padding:'56px 48px', background:'rgba(7,31,31,0.7)', borderTop:'1px solid rgba(171,255,2,0.08)' }}>
        <div style={{ maxWidth:440, margin:'0 auto', textAlign:'center' }}>
          <h3 style={{ fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:20, color:'#e8f5e8', margin:'0 0 8px' }}>Not ready to apply yet?</h3>
          <p style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:14, color:'#6b9a7a', marginBottom:22 }}>Drop your email and we'll let you know when registration officially opens.</p>
          {notifySent ? (
            <p style={{ fontFamily:'Space Mono,monospace', fontWeight:700, color:'#abff02' }}>✓ You're on the list.</p>
          ) : (
            <form name="notify" method="POST" data-netlify="true" onSubmit={submitNotify} style={{ display:'flex', gap:10 }}>
              <input type="hidden" name="form-name" value="notify" />
              <input type="email" required placeholder="you@email.com" value={notifyEmail} onChange={e=>setNotifyEmail(e.target.value)} style={{...inp,flex:1}}
                onFocus={e=>(e.target.style.borderColor='rgba(171,255,2,0.4)')} onBlur={e=>(e.target.style.borderColor='rgba(171,255,2,0.15)')}/>
              <button type="submit" style={{ flexShrink:0, padding:'12px 18px', borderRadius:12, border:'none', cursor:'pointer', fontFamily:'Space Grotesk,sans-serif', fontSize:12, fontWeight:700, letterSpacing:'0.08em', background:'#abff02', color:'#052424' }}>NOTIFY ME</button>
            </form>
          )}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ padding:'32px 48px', borderTop:'1px solid rgba(171,255,2,0.07)' }}>
        <div style={{ maxWidth:900, margin:'0 auto', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:14 }}>
          <span style={{ fontFamily:'Space Mono,monospace', fontSize:11, fontWeight:700, letterSpacing:'0.16em', color:'#abff02' }}>FRONTIER CASCADIA</span>
          <span style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:13, color:'#6b9a7a' }}>September 19, 2026 · Seattle, WA</span>
          <a href="mailto:hello@frontiercascadia.com" style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:13, color:'#6b9a7a', textDecoration:'none' }}>hello@frontiercascadia.com</a>
        </div>
      </footer>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   ROOT APP
   ══════════════════════════════════════════════════════ */
export default function App() {
  return (
    <div id="top" style={{ background:'#052424', minHeight:'100vh' }}>
      <Nav />

      {/* Floating title above the iPad before it expands */}
      <div style={{
        position:'relative', zIndex:2,
        paddingTop:100, paddingBottom:0,
        textAlign:'center',
        background:'linear-gradient(180deg, #052424 80%, transparent 100%)',
        pointerEvents:'none',
      }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 16px', borderRadius:100, marginBottom:18, background:'rgba(171,255,2,0.07)', border:'1px solid rgba(171,255,2,0.18)' }}>
          <span style={{ width:7,height:7,borderRadius:'50%',background:'#abff02',display:'inline-block',boxShadow:'0 0 8px #abff02' }} />
          <span style={{ fontFamily:'Space Mono,monospace', fontSize:10, fontWeight:700, letterSpacing:'0.14em', color:'#abff02' }}>SEATTLE · PACIFIC NORTHWEST · 2026</span>
        </div>
        <h1 style={{ margin:'0 0 12px', lineHeight:0.95, letterSpacing:'-2px', pointerEvents:'auto' }}>
          <span style={{ display:'block', fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(52px,8vw,90px)', color:'#e8f5e8' }}>Frontier</span>
          <span style={{ display:'block', fontFamily:'Space Grotesk,sans-serif', fontWeight:700, fontSize:'clamp(52px,8vw,90px)', color:'#abff02' }}>Cascadia</span>
        </h1>
        <p style={{ fontFamily:'Space Grotesk,sans-serif', fontSize:17, color:'#6b9a7a', maxWidth:420, margin:'0 auto 10px', lineHeight:1.6, pointerEvents:'auto' }}>
          Scroll down to explore ↓
        </p>
      </div>

      {/* iPad scroll reveal — site content up to FAQ lives inside */}
      <IPadScrollReveal>
        <IPadContent />
      </IPadScrollReveal>

      {/* Apply section — normal page, iPad has scrolled away by here */}
      <ApplySection />
    </div>
  )
}
