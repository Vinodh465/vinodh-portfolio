import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Download, Eye, FileText } from 'lucide-react'
import { profile } from '../config/profile'
import { containerVariants, itemVariants } from '../utils/animations'

export default function Resume() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })

  return (
    <section id="resume" ref={ref} className="section-spacing" style={{ background:'#F1EFF9' }}>
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView?'visible':'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} className="section-header">
            <div className="section-label"><span>07. Resume</span></div>
            <h2 style={{ fontFamily:'Space Grotesk, sans-serif', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, letterSpacing:'-0.02em', color:'#252A42', lineHeight:1.1, marginBottom:12 }}>
              My <span className="gradient-text">Resume</span>
            </h2>
            <p style={{ fontSize:'0.95rem', color:'#62647A', maxWidth:480 }}>
              Explore my professional journey, technical skills, experience, and achievements.
            </p>
          </motion.div>

          <div className="content-grid">
            {/* Resume preview card */}
            <motion.div variants={itemVariants} style={{ borderRadius:16, overflow:'hidden', background:'#FFFFFF', border:'1.5px solid #E2DFF3', boxShadow:'0 8px 30px rgba(37,42,66,0.07)' }}>
              {/* Preview area */}
              <div
                style={{
                  height:220, display:'flex', alignItems:'center', justifyContent:'center', position:'relative',
                  background:'#FAF9FD',
                  backgroundImage:'radial-gradient(circle at 30% 50%, rgba(231,106,69,0.08) 0%, transparent 60%), radial-gradient(circle at 70% 50%, rgba(216,210,240,0.4) 0%, transparent 50%)',
                }}
              >
                <div style={{ textAlign:'center' }}>
                  <div
                    style={{
                      width:72, height:72, borderRadius:16, margin:'0 auto 16px',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      background:'rgba(231,106,69,0.1)', border:'1.5px solid rgba(231,106,69,0.3)',
                    }}
                  >
                    <FileText size={32} style={{ color:'#E76A45' }} />
                  </div>
                  <h3 style={{ fontSize:'0.95rem', fontWeight:700, color:'#252A42', fontFamily:'Space Grotesk, sans-serif', marginBottom:4 }}>{profile.name}</h3>
                  <p style={{ fontSize:'0.825rem', color:'#62647A' }}>{profile.title} · {profile.subtitle}</p>
                  <span
                    style={{
                      display:'inline-block', marginTop:10, padding:'3px 12px', borderRadius:999, fontSize:'0.72rem', fontFamily:'JetBrains Mono, monospace',
                      background:'rgba(231,106,69,0.1)', border:'1px solid rgba(231,106,69,0.25)', color:'#E76A45',
                    }}
                  >
                    PDF Format
                  </span>
                </div>
              </div>
              {/* Action buttons */}
              <div style={{ padding:'1.1rem', display:'flex', gap:'0.75rem' }}>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ flex:1, justifyContent:'center', padding:'0.65rem 1rem', fontSize:'0.875rem' }}>
                  <Eye size={15} /> View Resume
                </a>
                <a href={profile.resumeUrl} download="Peruvayila_Vinodh_Resume.pdf" className="btn-primary" style={{ flex:1, justifyContent:'center', padding:'0.65rem 1rem', fontSize:'0.875rem' }}>
                  <Download size={15} /> Download
                </a>
              </div>
            </motion.div>

            {/* Info column */}
            <motion.div variants={itemVariants} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
              <div className="card" style={{ padding:'1.25rem' }}>
                <p style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', textTransform:'uppercase', letterSpacing:'0.1em', color:'#E76A45', marginBottom:'0.875rem' }}>
                  What's Inside
                </p>
                <ul style={{ display:'flex', flexDirection:'column', gap:'0.65rem' }}>
                  {[
                    'Educational background — B.E CSE, 8.43 CGPA',
                    'Technical skills — Java, SAP ABAP, Spring Boot, SQL',
                    'Projects — ProgressPlus, Attendance System, BookStore, and more',
                    'Certifications — SAP Generative AI Developer, Java DSA Training',
                    'LeetCode — 335+ problems solved, global rank 444,987',
                    'Beyond academics — hackathons, workshops, and activities',
                  ].map((item, i) => (
                    <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
                      <span style={{ marginTop:7, width:5, height:5, borderRadius:'50%', background:'#E76A45', flexShrink:0 }} />
                      <span style={{ fontSize:'0.875rem', color:'#62647A', lineHeight:1.55 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ padding:'1.1rem', borderRadius:12, background:'rgba(231,106,69,0.05)', border:'1px solid rgba(231,106,69,0.2)' }}>
                <p style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', textTransform:'uppercase', letterSpacing:'0.1em', color:'#E76A45', marginBottom:8 }}>📌 Setup Note</p>
                <p style={{ fontSize:'0.825rem', color:'#62647A', lineHeight:1.55 }}>
                  Your updated resume PDF is located at{' '}
                  <code style={{ padding:'2px 6px', borderRadius:4, fontSize:'0.75rem', background:'rgba(231,106,69,0.1)', color:'#E76A45' }}>
                    public/Peruvayila_Vinodh_Resume.pdf
                  </code>
                </p>
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
