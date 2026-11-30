import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { containerVariants, scaleItemVariants as itemVariants } from '../utils/animations'
import { profile } from '../config/profile'

const achievements = [
  { icon:'🏆', value:'335+',       label:'LeetCode Problems', desc:`Solved 335+ problems in Java. Global rank ${profile.leetcodeRank} on LeetCode.`, accent:'#E76A45' },
  { icon:'🎓', value:profile.cgpa, label:'CGPA',              desc:'Academic excellence at Panimalar Engineering College, Anna University.', accent:'#252A42' },
  { icon:'🤖', value:'SAP',        label:'GenAI Certified',   desc:'SAP Certified Generative AI Developer — expertise in SAP Business AI & prompt engineering.', accent:'#E76A45' },
  { icon:'⚡', value:'99%',        label:'SSLC Score',        desc:'Academic topper in SSLC at Ramireddy Rayalaseema High School, Tirupati.', accent:'#C94A28' },
  { icon:'🏗️', value:'6+',         label:'Projects Built',    desc:'Built full-stack, enterprise SAP, backend, and academic projects across multiple domains.', accent:'#252A42' },
  { icon:'🧠', value:'VIT',        label:'AI Workshop',       desc:'Attended "Societal Implications of AI & Robotics — 2024" at VIT Chennai.', accent:'#E76A45' },
]

export default function Achievements() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })

  return (
    <section ref={ref} className="section-spacing section-alt">
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView?'visible':'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} className="section-header">
            <div className="section-label"><span>06. Achievements</span></div>
            <h2 style={{ fontFamily:'Space Grotesk, sans-serif', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, letterSpacing:'-0.02em', color:'#252A42', lineHeight:1.1 }}>
              Milestones & <span className="gradient-text">Recognition</span>
            </h2>
          </motion.div>

          {/* Achievement cards */}
          <div className="card-grid-3">
            {achievements.map((a, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="card"
                style={{ padding:'1.5rem', position:'relative', overflow:'hidden' }}
                whileHover={{ y:-4, borderColor:`${a.accent}40` }}
                transition={{ duration:0.2 }}
              >
                <div style={{ position:'absolute', top:0, right:0, width:72, height:72, borderRadius:'0 0 0 100%', opacity:0.06, background:a.accent }} />
                <div style={{ display:'flex', alignItems:'flex-start', gap:12, marginBottom:'0.875rem' }}>
                  <span style={{ fontSize:'1.75rem', lineHeight:1 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontSize:'1.75rem', fontWeight:700, color:a.accent, fontFamily:'Space Grotesk, sans-serif', lineHeight:1 }}>{a.value}</div>
                    <div style={{ fontSize:'0.875rem', fontWeight:600, marginTop:4, color:'#252A42' }}>{a.label}</div>
                  </div>
                </div>
                <p style={{ fontSize:'0.825rem', lineHeight:1.6, color:'#9496A8' }}>{a.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Hackathon callout */}
          <motion.div
            variants={itemVariants}
            className="card"
            style={{ marginTop:'1.25rem', padding:'1.25rem', display:'flex', alignItems:'flex-start', gap:'1rem' }}
          >
            <span style={{ fontSize:'1.5rem', flexShrink:0 }}>🚀</span>
            <div>
              <h4 style={{ fontWeight:600, marginBottom:4, color:'#252A42', fontFamily:'Space Grotesk, sans-serif', fontSize:'0.95rem' }}>Hackathon Participant</h4>
              <p style={{ fontSize:'0.875rem', color:'#9496A8', lineHeight:1.6 }}>
                Attended a Hackathon on Quess System at Chennai Institute of Technology — competing in a team-based rapid development challenge.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
