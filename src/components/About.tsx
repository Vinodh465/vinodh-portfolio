import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { containerVariants, itemVariants } from '../utils/animations'
import { profile } from '../config/profile'
import { Code2, Database, Cpu, Lightbulb } from 'lucide-react'

const interests = [
  { icon: <Cpu size={14} />,       label: 'SAP Enterprise Development' },
  { icon: <Code2 size={14} />,     label: 'Java & Spring Boot' },
  { icon: <Database size={14} />,  label: 'Full Stack Engineering' },
  { icon: <Lightbulb size={14} />, label: 'Generative AI' },
]

const stats = [
  { value: profile.cgpa,             label: 'CGPA',      sub: 'Panimalar Engineering College' },
  { value: profile.leetcodeProblems, label: 'LeetCode',  sub: 'Problems Solved' },
  { value: '6+',                      label: 'Projects',  sub: 'Built & Shipped' },
  { value: '1',                       label: 'SAP Cert',  sub: 'Generative AI Developer' },
]

const journey = [
  { year:'2020', label:'SSLC — 99%',              place:'Tirupati' },
  { year:'2022', label:'HSC — 89%',               place:'Nellore' },
  { year:'2022', label:'B.E CSE Begins',           place:'Chennai' },
  { year:'2024', label:'Java + DSA Training',      place:'Visiontranz IT' },
  { year:'2025', label:'SAP GenAI Certified',      place:'SAP' },
  { year:'2026', label:'B.E Graduation (Expected)',place:'Panimalar' },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once:true, margin:'-80px' })

  return (
    <section id="about" ref={ref} className="section-spacing section-alt">
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView?'visible':'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} className="section-header">
            <div className="section-label"><span>01. About</span></div>
            <h2 style={{ fontFamily:'Space Grotesk, sans-serif', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, letterSpacing:'-0.02em', color:'#252A42', lineHeight:1.1 }}>
              Who I <span className="gradient-text">Am</span>
            </h2>
          </motion.div>

          {/* ── Two-column content ── */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '2.5rem',
            alignItems: 'start',
          }}
          className="about-grid"
          >

            {/* Left column */}
            <motion.div variants={itemVariants} style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
              <p style={{ fontSize:'1rem', lineHeight:1.7, color:'#252A42' }}>
                I'm a software engineer who enjoys solving real-world problems through technology.
              </p>
              <p style={{ fontSize:'0.9rem', lineHeight:1.7, color:'#62647A' }}>
                My journey includes building full-stack applications, exploring enterprise SAP development, and working with technologies that connect business processes with software solutions.
              </p>
              <p style={{ fontSize:'0.9rem', lineHeight:1.7, color:'#62647A' }}>
                I believe great software is not just about writing code. It is about understanding the problem, designing the right solution, and delivering something meaningful.
              </p>

              {/* Interests */}
              <div style={{ paddingTop:'0.5rem' }}>
                <p style={{ fontSize:'0.7rem', fontWeight:600, marginBottom:'0.75rem', textTransform:'uppercase', letterSpacing:'0.12em', color:'#9496A8' }}>
                  Areas of Interest
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem' }}>
                  {interests.map(item => (
                    <span
                      key={item.label}
                      style={{
                        display:'flex', alignItems:'center', gap:6,
                        padding:'6px 12px', borderRadius:8, fontSize:'0.78rem', fontWeight:500,
                        background:'rgba(231,106,69,0.08)', border:'1px solid rgba(231,106,69,0.2)', color:'#E76A45',
                      }}
                    >
                      {item.icon}{item.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education card */}
              <div className="card" style={{ padding:'1.25rem' }}>
                <p style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', textTransform:'uppercase', letterSpacing:'0.1em', color:'#E76A45', marginBottom:'0.75rem' }}>
                  Education
                </p>
                <p style={{ fontWeight:600, fontSize:'0.9rem', color:'#252A42', fontFamily:'Space Grotesk, sans-serif' }}>
                  B.E — Computer Science Engineering
                </p>
                <p style={{ fontSize:'0.875rem', marginTop:4, color:'#62647A' }}>Panimalar Engineering College, Anna University, Chennai</p>
                <p style={{ fontSize:'0.875rem', marginTop:4, fontWeight:600, color:'#E76A45' }}>2022 – 2026 · {profile.cgpa} CGPA</p>
              </div>
            </motion.div>

            {/* Right column */}
            <motion.div variants={itemVariants} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>

              {/* Stats 2×2 grid */}
              <div className="card-grid-2">
                {stats.map(stat => (
                  <motion.div
                    key={stat.label}
                    className="card"
                    style={{ padding:'1.25rem' }}
                    whileHover={{ borderColor:'rgba(231,106,69,0.4)', y:-2 }}
                    transition={{ duration:0.2 }}
                  >
                    <div className="gradient-text" style={{ fontSize:'2rem', fontWeight:700, fontFamily:'Space Grotesk, sans-serif', lineHeight:1 }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize:'0.875rem', fontWeight:600, color:'#252A42', marginTop:6 }}>{stat.label}</div>
                    <div style={{ fontSize:'0.75rem', color:'#9496A8', marginTop:2 }}>{stat.sub}</div>
                  </motion.div>
                ))}
              </div>

              {/* Journey timeline */}
              <div className="card" style={{ padding:'1.25rem' }}>
                <p style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', textTransform:'uppercase', letterSpacing:'0.1em', color:'#E76A45', marginBottom:'1rem' }}>
                  My Journey
                </p>
                <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                  {journey.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display:'grid',
                        gridTemplateColumns:'44px 1fr',
                        gap:'0.75rem',
                        alignItems:'flex-start',
                        paddingBottom: i < journey.length - 1 ? '0.9rem' : 0,
                        marginBottom: i < journey.length - 1 ? '0.9rem' : 0,
                        borderBottom: i < journey.length - 1 ? '1px solid #F0EDF8' : 'none',
                      }}
                    >
                      <span style={{
                        fontSize:'0.72rem', fontFamily:'JetBrains Mono, monospace',
                        fontWeight:700, color:'#E76A45',
                        paddingTop: 2, textAlign:'right',
                      }}>
                        {item.year}
                      </span>
                      <div>
                        <span style={{ fontSize:'0.875rem', fontWeight:600, color:'#252A42', display:'block', lineHeight:1.3 }}>{item.label}</span>
                        <span style={{ fontSize:'0.75rem', color:'#9496A8', display:'block', marginTop:3 }}>{item.place}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
