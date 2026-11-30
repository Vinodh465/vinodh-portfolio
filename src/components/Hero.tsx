import { motion } from 'framer-motion'
import { ArrowDown, Download, ExternalLink, GitFork } from 'lucide-react'
import { profile } from '../config/profile'

const CODE_LINES = [
  { n: '01', code: 'const vinodh = new Engineer();',       color: '#E76A45' },
  { n: '02', code: 'vinodh.skills.push("SAP ABAP");',     color: '#252A42' },
  { n: '03', code: 'vinodh.build("enterprise portals");', color: '#E76A45' },
  { n: '04', code: 'return vinodh.deliver(); // ✓',       color: '#C94A28' },
]

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  delay: Math.random() * 4,
  dur: Math.random() * 4 + 5,
}))

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay } },
})

export default function Hero() {
  const goto = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden grid-bg"
      style={{ backgroundColor: '#F1EFF9', paddingTop: '68px' }}
    >
      {/* Soft radial blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position:'absolute', top:'10%', left:'-5%', width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle, rgba(216,210,240,0.5) 0%, transparent 70%)' }} />
        <div style={{ position:'absolute', bottom:'5%', right:'-5%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(231,106,69,0.08) 0%, transparent 70%)' }} />
      </div>

      {/* Floating particles */}
      {PARTICLES.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{ left:`${p.x}%`, top:`${p.y}%`, width:p.size, height:p.size, background:'rgba(231,106,69,0.2)' }}
          animate={{ y:[0,-18,0], opacity:[0.2,0.6,0.2] }}
          transition={{ duration:p.dur, delay:p.delay, repeat:Infinity }}
        />
      ))}

      {/* ── Main content ── */}
      <div className="section-container relative z-10 w-full" style={{ paddingTop:'4rem', paddingBottom:'5rem' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:'3rem', alignItems:'center' }} className="lg:hero-grid">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center', maxWidth:'100%' }}
            className="hero-inner">

            {/* ── LEFT: Text ── */}
            <div style={{ display:'flex', flexDirection:'column', maxWidth: 580 }}>

              {/* Badge */}
              <motion.div
                variants={fadeUp(0)} initial="hidden" animate="visible"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '8px 16px', borderRadius: 999, marginBottom: 24, alignSelf: 'flex-start',
                  background:'rgba(231,106,69,0.1)', border:'1.5px solid rgba(231,106,69,0.3)',
                }}
              >
                <span style={{ width:8, height:8, borderRadius:'50%', background:'#E76A45', flexShrink:0 }} className="animate-pulse" />
                <span style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', fontWeight:600, letterSpacing:'0.15em', color:'#E76A45' }}>
                  HELLO, I'M
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1
                variants={fadeUp(0.1)} initial="hidden" animate="visible"
                style={{
                  fontFamily:'Space Grotesk, sans-serif',
                  fontSize:'clamp(2.8rem,7vw,5.2rem)',
                  fontWeight:700,
                  lineHeight:1.0,
                  letterSpacing:'-0.03em',
                  color:'#252A42',
                  marginBottom: 20,
                }}
              >
                Peruvayila{' '}
                <span className="gradient-text">Vinodh</span>
              </motion.h1>

              {/* Sub-title */}
              <motion.div
                variants={fadeUp(0.2)} initial="hidden" animate="visible"
                style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:12, marginBottom:20 }}
              >
                <span style={{ fontSize:'1.05rem', fontWeight:600, color:'#252A42', fontFamily:'Space Grotesk, sans-serif' }}>
                  Software Engineer
                </span>
                <span style={{ color:'#D8D2F0', fontSize:18, lineHeight:1 }}>·</span>
                <span style={{ fontSize:'0.9rem', fontFamily:'JetBrains Mono, monospace', fontWeight:600, color:'#E76A45' }}>
                  SAP & Full Stack
                </span>
              </motion.div>

              {/* Description */}
              <motion.p
                variants={fadeUp(0.28)} initial="hidden" animate="visible"
                style={{ fontSize:'1rem', lineHeight:1.65, color:'#62647A', marginBottom:10, maxWidth:480 }}
              >
                Building meaningful digital experiences through enterprise technology and modern software engineering.
              </motion.p>
              <motion.p
                variants={fadeUp(0.33)} initial="hidden" animate="visible"
                style={{ fontSize:'0.875rem', lineHeight:1.65, color:'#9496A8', marginBottom:36, maxWidth:480 }}
              >
                I transform complex business requirements into practical, scalable, and elegant digital solutions.
              </motion.p>

              {/* Buttons */}
              <motion.div
                variants={fadeUp(0.42)} initial="hidden" animate="visible"
                style={{ display:'flex', flexWrap:'wrap', gap:12, marginBottom:28 }}
              >
                <button className="btn-primary" onClick={() => goto('projects')}>
                  Explore My Work
                </button>
                <a href={profile.resumeUrl} download="Peruvayila_Vinodh_Resume.pdf" className="btn-outline">
                  <Download size={15} /> Download Resume
                </a>
                <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <ExternalLink size={15} /> LinkedIn
                </a>
              </motion.div>

              {/* Social quick row */}
              <motion.div
                variants={fadeUp(0.5)} initial="hidden" animate="visible"
                style={{ display:'flex', alignItems:'center', gap:12 }}
              >
                <span style={{ fontSize:'0.75rem', color:'#9496A8' }}>Find me on</span>
                <div style={{ height:1, width:24, background:'#D8D2F0' }} />
                {[
                  { href: profile.githubUrl,   icon: <GitFork size={15} />,  label:'GitHub' },
                  { href: profile.linkedinUrl, icon: <span style={{ fontSize:'0.7rem', fontWeight:700 }}>in</span>, label:'LinkedIn' },
                  { href: profile.leetcodeUrl, icon: <span style={{ fontSize:'0.7rem', fontFamily:'monospace', fontWeight:700 }}>LC</span>, label:'LeetCode' },
                ].map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    style={{
                      padding: 8, borderRadius: 8, color:'#9496A8',
                      border:'1px solid transparent', display:'flex', alignItems:'center', justifyContent:'center',
                      transition:'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      const a = e.currentTarget as HTMLAnchorElement
                      a.style.color='#E76A45'; a.style.borderColor='rgba(231,106,69,0.25)'; a.style.background='rgba(231,106,69,0.08)'
                    }}
                    onMouseLeave={e => {
                      const a = e.currentTarget as HTMLAnchorElement
                      a.style.color='#9496A8'; a.style.borderColor='transparent'; a.style.background='transparent'
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT: Terminal card ── */}
            <motion.div
              initial={{ opacity: 0, x: 48, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ display:'flex', justifyContent:'center', alignItems:'center' }}
              className="hidden lg:flex"
            >
              <div style={{ position:'relative', width:'100%', maxWidth:340 }}>
                {/* Main terminal */}
                <motion.div
                  style={{
                    borderRadius:16, overflow:'hidden',
                    background:'#FFFFFF', border:'1.5px solid #E2DFF3',
                    boxShadow:'0 20px 60px rgba(37,42,66,0.10)',
                  }}
                  animate={{ y:[0,-8,0] }}
                  transition={{ duration:6, repeat:Infinity, ease:'easeInOut' }}
                >
                  {/* Title bar */}
                  <div style={{ display:'flex', alignItems:'center', gap:6, padding:'10px 14px', background:'#FAF9FD', borderBottom:'1px solid #E2DFF3' }}>
                    <div style={{ width:12, height:12, borderRadius:'50%', background:'#FF5F57' }} />
                    <div style={{ width:12, height:12, borderRadius:'50%', background:'#FEBC2E' }} />
                    <div style={{ width:12, height:12, borderRadius:'50%', background:'#28C840' }} />
                    <span style={{ marginLeft:8, fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', color:'#9496A8' }}>vinodh ~ engineer.ts</span>
                  </div>
                  {/* Code body */}
                  <div style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:10 }}>
                    {CODE_LINES.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity:0, x:-8 }}
                        animate={{ opacity:1, x:0 }}
                        transition={{ delay: 1 + i * 0.3, duration: 0.4 }}
                        style={{ display:'flex', alignItems:'center', gap:12 }}
                      >
                        <span style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', color:'#D8D2F0', width:20, flexShrink:0 }}>{line.n}</span>
                        <span style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', color: line.color }}>{line.code}</span>
                      </motion.div>
                    ))}
                    <motion.div
                      animate={{ opacity:[0,1,0] }}
                      transition={{ delay:2.5, duration:1, repeat:Infinity }}
                      style={{ display:'flex', alignItems:'center', gap:12 }}
                    >
                      <span style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', color:'#D8D2F0', width:20, flexShrink:0 }}>05</span>
                      <span style={{ display:'inline-block', width:8, height:16, borderRadius:2, background:'#E76A45' }} />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Stat chips */}
                <motion.div
                  className="card"
                  style={{ position:'absolute', left:-60, top:40, padding:'12px 16px' }}
                  animate={{ y:[0,-5,0] }}
                  transition={{ duration:4.5, repeat:Infinity, ease:'easeInOut', delay:0.8 }}
                >
                  <div className="gradient-text" style={{ fontSize:'1.4rem', fontWeight:700, fontFamily:'Space Grotesk, sans-serif' }}>335+</div>
                  <div style={{ fontSize:'0.7rem', marginTop:2, color:'#62647A' }}>LeetCode Problems</div>
                </motion.div>

                <motion.div
                  className="card"
                  style={{ position:'absolute', right:-55, bottom:55, padding:'12px 16px' }}
                  animate={{ y:[0,5,0] }}
                  transition={{ duration:5, repeat:Infinity, ease:'easeInOut', delay:0.3 }}
                >
                  <div className="gradient-text" style={{ fontSize:'1.4rem', fontWeight:700, fontFamily:'Space Grotesk, sans-serif' }}>6+</div>
                  <div style={{ fontSize:'0.7rem', marginTop:2, color:'#62647A' }}>Projects Built</div>
                </motion.div>

                {/* SAP badge */}
                <motion.div
                  style={{
                    position:'absolute', top:-20, right:20,
                    display:'flex', alignItems:'center', gap:6,
                    padding:'6px 12px', borderRadius:999,
                    background:'rgba(231,106,69,0.1)', border:'1.5px solid rgba(231,106,69,0.3)',
                  }}
                  animate={{ y:[0,-3,0] }}
                  transition={{ duration:4, repeat:Infinity, ease:'easeInOut', delay:1.5 }}
                >
                  <span style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', fontWeight:600, color:'#E76A45' }}>SAP Certified</span>
                  <span style={{ color:'#E76A45', fontSize:'0.65rem' }}>✓</span>
                </motion.div>
              </div>
            </motion.div>

          </div>{/* hero-inner */}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        style={{ position:'absolute', bottom:28, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:4, cursor:'pointer' }}
        initial={{ opacity:0, y:8 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:1.5 }}
        onClick={() => goto('about')}
      >
        <span style={{ fontSize:'0.65rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'#9496A8' }}>Scroll</span>
        <motion.div animate={{ y:[0,5,0] }} transition={{ duration:1.3, repeat:Infinity }}>
          <ArrowDown size={15} style={{ color:'#E76A45' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
