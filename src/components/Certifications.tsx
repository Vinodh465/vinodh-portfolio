import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, CheckCircle, Award } from 'lucide-react'
import { certifications } from '../data/certifications'
import { containerVariants, itemVariants } from '../utils/animations'

export default function Certifications() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })
  const featured = certifications.filter(c=>c.featured)
  const others   = certifications.filter(c=>!c.featured)

  return (
    <section id="certifications" ref={ref} className="section-spacing" style={{ background:'#F1EFF9' }}>
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView?'visible':'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} className="section-header">
            <div className="section-label"><span>05. Certifications</span></div>
            <h2 style={{ fontFamily:'Space Grotesk, sans-serif', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, letterSpacing:'-0.02em', color:'#252A42', lineHeight:1.1 }}>
              Credentials & <span className="gradient-text">Learning</span>
            </h2>
          </motion.div>

          {/* Featured certifications */}
          <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem', marginBottom:'1.5rem' }}>
            {featured.map(cert=>(
              <motion.div
                key={cert.id}
                variants={itemVariants}
                style={{
                  borderRadius:16, overflow:'hidden', position:'relative',
                  background:'#FFFFFF', border:'1.5px solid rgba(231,106,69,0.25)',
                  boxShadow:'0 8px 30px rgba(37,42,66,0.08)',
                }}
                whileHover={{ borderColor:'rgba(231,106,69,0.5)' }}
                transition={{ duration:0.2 }}
              >
                <div style={{ height:3, background:'linear-gradient(90deg,#E76A45,#D8D2F0,transparent)' }} />
                <div style={{ padding:'2rem 2.25rem' }}>
                  <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem', alignItems:'flex-start' }} className="cert-layout">
                    {/* Icon */}
                    <div style={{ display:'flex', flexDirection:'row', gap:'1.5rem', alignItems:'flex-start', width:'100%' }}>
                      <div
                        style={{
                          flexShrink:0, width:72, height:72, borderRadius:16,
                          display:'flex', alignItems:'center', justifyContent:'center',
                          background:'rgba(231,106,69,0.1)', border:'1.5px solid rgba(231,106,69,0.3)',
                        }}
                      >
                        <Award size={32} style={{ color:'#E76A45' }} />
                      </div>

                      <div style={{ flex:1 }}>
                        {/* Badges row */}
                        <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:12 }}>
                          <span
                            style={{
                              display:'inline-flex', alignItems:'center', gap:5,
                              padding:'4px 12px', borderRadius:999, fontSize:'0.75rem', fontWeight:600,
                              background:'rgba(231,106,69,0.1)', border:'1px solid rgba(231,106,69,0.3)', color:'#E76A45',
                            }}
                          >
                            <CheckCircle size={11} /> Completed
                          </span>
                          <span className="tech-badge">{cert.category}</span>
                          <span
                            style={{
                              padding:'4px 12px', borderRadius:999, fontSize:'0.75rem', fontWeight:700,
                              background:'rgba(37,42,66,0.07)', border:'1px solid rgba(37,42,66,0.15)', color:'#252A42',
                            }}
                          >
                            {cert.issuer}
                          </span>
                        </div>

                        <h3 style={{ fontSize:'1.15rem', fontWeight:700, color:'#252A42', fontFamily:'Space Grotesk, sans-serif', marginBottom:10 }}>
                          {cert.title}
                        </h3>
                        <p style={{ fontSize:'0.875rem', lineHeight:1.65, color:'#62647A', marginBottom:'1.25rem' }}>{cert.description}</p>

                        {/* Highlights */}
                        <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:'1.25rem' }}>
                          {cert.highlights.map(h=><span key={h} className="tech-badge">{h}</span>)}
                        </div>

                        {/* CTA */}
                        <div style={{ display:'flex', flexWrap:'wrap', gap:12 }}>
                          {cert.credentialUrl ? (
                            <>
                              <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding:'0.55rem 1.1rem', fontSize:'0.8rem' }}>
                                <ExternalLink size={14} /> View Credential
                              </a>
                              <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding:'0.55rem 1.1rem', fontSize:'0.8rem' }}>
                                Verify Certificate
                              </a>
                            </>
                          ) : (
                            <div style={{ fontSize:'0.75rem', borderRadius:8, padding:'8px 14px', background:'rgba(37,42,66,0.05)', border:'1px solid #E2DFF3', color:'#9496A8' }}>
                              ⚠️ Update <code style={{ color:'#E76A45' }}>src/data/certifications.ts</code> with your credential URL
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other certifications */}
          <div className="card-grid-2">
            {others.map(cert=>(
              <motion.div
                key={cert.id}
                variants={itemVariants}
                className="card"
                style={{ padding:'1.25rem', display:'flex', alignItems:'flex-start', gap:'1rem' }}
                whileHover={{ borderColor:'rgba(231,106,69,0.3)', y:-2 }}
                transition={{ duration:0.2 }}
              >
                <div
                  style={{
                    width:40, height:40, borderRadius:10, flexShrink:0,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    background:'rgba(231,106,69,0.08)', border:'1px solid rgba(231,106,69,0.2)',
                  }}
                >
                  <Award size={18} style={{ color:'#E76A45' }} />
                </div>
                <div>
                  <span
                    style={{
                      display:'inline-flex', alignItems:'center', gap:4,
                      padding:'2px 8px', borderRadius:999, fontSize:'0.7rem', fontWeight:500, marginBottom:6,
                      background:'rgba(231,106,69,0.08)', color:'#E76A45',
                    }}
                  >
                    <CheckCircle size={9} /> Completed
                  </span>
                  <h4 style={{ fontSize:'0.875rem', fontWeight:700, color:'#252A42', fontFamily:'Space Grotesk, sans-serif', marginBottom:4 }}>{cert.title}</h4>
                  <p style={{ fontSize:'0.8rem', color:'#62647A', marginBottom:4 }}>{cert.issuer}</p>
                  <p style={{ fontSize:'0.78rem', lineHeight:1.55, color:'#9496A8' }}>{cert.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  )
}
