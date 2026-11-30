import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { containerVariants, itemVariants } from '../utils/animations'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const responsibilities = [
  'SAP enterprise development with ABAP — Reports, Enhancements, Interfaces, Conversions, Forms, Workflows (RICEFW)',
  'Development of SAP OData services and SAP Gateway configurations for portal integration',
  'RFC function module development and consumption for real-time data exchange',
  'Portal frontend development integrating SAP backend processes — Customer, Vendor, Employee, Maintenance portals',
  'Participation in design discussions, requirement analysis, and solution architecture',
  'Exploration and application of Generative AI capabilities within the SAP ecosystem',
]

const techBadges = ['SAP ABAP','SAP OData','SAP Gateway','RFC','SAP UI5','Angular','Java','Spring Boot']

export default function Experience() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once:true, margin:'-80px' })

  return (
    <section id="experience" ref={ref} className="section-spacing" style={{ background:'#F1EFF9' }}>
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView?'visible':'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} className="section-header">
            <div className="section-label"><span>02. Experience</span></div>
            <h2 style={{ fontFamily:'Space Grotesk, sans-serif', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, letterSpacing:'-0.02em', color:'#252A42', lineHeight:1.1 }}>
              Professional <span className="gradient-text">Journey</span>
            </h2>
          </motion.div>

          {/* Cards stack */}
          <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>

            {/* KaarTech card */}
            <motion.div
              variants={itemVariants}
              className="card"
              style={{ padding:'1.75rem', position:'relative', overflow:'hidden' }}
              whileHover={{ borderColor:'rgba(231,106,69,0.4)', y:-2 }}
              transition={{ duration:0.2 }}
            >
              {/* Top accent line */}
              <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:'linear-gradient(90deg,#E76A45,#D8D2F0,transparent)', borderRadius:'16px 16px 0 0' }} />

              {/* Company header row */}
              <div style={{ display:'flex', flexWrap:'wrap', alignItems:'flex-start', justifyContent:'space-between', gap:'1rem', marginBottom:'1.25rem' }}>
                <div>
                  <span
                    style={{
                      display:'inline-flex', alignItems:'center', gap:6,
                      padding:'4px 12px', borderRadius:999, fontSize:'0.75rem', fontFamily:'JetBrains Mono, monospace', fontWeight:600, marginBottom:10,
                      background:'rgba(231,106,69,0.1)', border:'1px solid rgba(231,106,69,0.3)', color:'#E76A45',
                    }}
                  >
                    <Briefcase size={12} /> KaarTech
                  </span>
                  <h3 style={{ fontSize:'1.2rem', fontWeight:700, color:'#252A42', fontFamily:'Space Grotesk, sans-serif', marginBottom:4 }}>
                    Software Engineer
                  </h3>
                  <p style={{ fontSize:'0.875rem', color:'#62647A' }}>SAP &amp; Full Stack Development</p>
                </div>
                {/* Date + Location */}
                <div style={{ display:'flex', flexDirection:'column', gap:6, flexShrink:0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.875rem', color:'#62647A' }}>
                    <Calendar size={13} style={{ color:'#E76A45', flexShrink:0 }} />
                    <span>2024 – Present</span>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.875rem', color:'#62647A' }}>
                    <MapPin size={13} style={{ color:'#E76A45', flexShrink:0 }} />
                    <span>Chennai, India</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <ul style={{ display:'flex', flexDirection:'column', gap:'0.65rem', marginBottom:'1.5rem' }}>
                {responsibilities.map((r, i) => (
                  <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:12 }}>
                    <span style={{ marginTop:7, width:6, height:6, borderRadius:'50%', background:'#E76A45', flexShrink:0 }} />
                    <span style={{ fontSize:'0.875rem', lineHeight:1.65, color:'#62647A' }}>{r}</span>
                  </li>
                ))}
              </ul>

              {/* Tech badges */}
              <div style={{ paddingTop:'1rem', borderTop:'1px solid #E2DFF3' }}>
                <p style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', textTransform:'uppercase', letterSpacing:'0.1em', color:'#E76A45', marginBottom:'0.75rem' }}>
                  Technologies
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem' }}>
                  {techBadges.map(t => <span key={t} className="tech-badge">{t}</span>)}
                </div>
              </div>
            </motion.div>

            {/* Training card */}
            <motion.div
              variants={itemVariants}
              className="card"
              style={{ padding:'1.5rem' }}
              whileHover={{ borderColor:'rgba(216,210,240,0.8)', y:-2 }}
              transition={{ duration:0.2 }}
            >
              <div style={{ display:'flex', flexWrap:'wrap', alignItems:'flex-start', justifyContent:'space-between', gap:'1rem' }}>
                <div>
                  <span
                    style={{
                      display:'inline-flex', alignItems:'center', gap:6,
                      padding:'4px 12px', borderRadius:999, fontSize:'0.75rem', fontWeight:600, marginBottom:10,
                      background:'rgba(216,210,240,0.4)', border:'1px solid rgba(216,210,240,0.8)', color:'#252A42',
                    }}
                  >
                    Training
                  </span>
                  <h3 style={{ fontSize:'1rem', fontWeight:700, color:'#252A42', fontFamily:'Space Grotesk, sans-serif', marginBottom:4 }}>
                    Problem Solving using Java with DSA
                  </h3>
                  <p style={{ fontSize:'0.875rem', color:'#62647A' }}>Visiontranz IT Solutions</p>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.875rem', color:'#62647A', flexShrink:0 }}>
                  <Calendar size={13} style={{ color:'#E76A45', flexShrink:0 }} />
                  <span>May 2024 – Aug 2024</span>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
