import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { skillCategories, levelLabel } from '../data/skills'
import { containerVariants, fastItemVariants as itemVariants } from '../utils/animations'

const DOT_COUNT = { expert:5, proficient:4, familiar:3 } as const

export default function Skills() {
  const [activeTab, setActiveTab] = useState('sap')
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })
  const cat = skillCategories.find(c=>c.id===activeTab) || skillCategories[0]

  return (
    <section id="skills" ref={ref} className="section-spacing section-alt">
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView?'visible':'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} className="section-header">
            <div className="section-label"><span>04. Skills</span></div>
            <h2 style={{ fontFamily:'Space Grotesk, sans-serif', fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, letterSpacing:'-0.02em', color:'#252A42', lineHeight:1.1, marginBottom:12 }}>
              Technical <span className="gradient-text">Expertise</span>
            </h2>
            <p style={{ fontSize:'0.95rem', color:'#62647A', maxWidth:520 }}>Technologies I work with and continuously develop expertise in.</p>
          </motion.div>

          {/* ── Layout: sidebar + grid ── */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:'2rem' }} className="skills-layout">

            {/* Sidebar tabs — full width on mobile, left panel on desktop */}
            <motion.div variants={itemVariants} className="skills-sidebar">
              <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                {skillCategories.map(c => (
                  <button
                    key={c.id}
                    onClick={()=>setActiveTab(c.id)}
                    style={{
                      display:'flex', alignItems:'center', justifyContent:'space-between',
                      width:'100%', textAlign:'left', padding:'10px 14px', borderRadius:10,
                      fontSize:'0.875rem', fontWeight:500, cursor:'pointer',
                      transition:'all 0.2s',
                      background: activeTab===c.id ? 'rgba(231,106,69,0.1)' : 'transparent',
                      border: `1px solid ${activeTab===c.id ? 'rgba(231,106,69,0.3)' : 'transparent'}`,
                      color: activeTab===c.id ? '#E76A45' : '#62647A',
                    }}
                  >
                    <span>{c.label}</span>
                    <span
                      style={{
                        fontSize:'0.7rem', borderRadius:999, padding:'2px 8px',
                        background: activeTab===c.id ? 'rgba(231,106,69,0.15)' : 'rgba(37,42,66,0.07)',
                        color: activeTab===c.id ? '#E76A45' : '#9496A8',
                      }}
                    >
                      {c.skills.length}
                    </span>
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div className="card" style={{ marginTop:'1.5rem', padding:'1rem' }}>
                <p style={{ fontSize:'0.7rem', fontFamily:'JetBrains Mono, monospace', textTransform:'uppercase', letterSpacing:'0.1em', color:'#E76A45', marginBottom:'0.75rem' }}>
                  Proficiency
                </p>
                {(['expert','proficient','familiar'] as const).map(level=>(
                  <div key={level} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                    <div style={{ display:'flex', gap:3 }}>
                      {Array.from({length:5}).map((_,i)=>(
                        <div key={i} style={{ width:6, height:6, borderRadius:'50%', background: i < DOT_COUNT[level] ? '#E76A45' : '#E2DFF3' }} />
                      ))}
                    </div>
                    <span style={{ fontSize:'0.8rem', textTransform:'capitalize', color:'#62647A' }}>{levelLabel[level]}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Skills grid */}
            <motion.div
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              animate={inView?'visible':'hidden'}
              className="skills-grid"
            >
              {cat.skills.map(skill=>(
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="card"
                  style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 1.1rem' }}
                  whileHover={{ borderColor:'rgba(231,106,69,0.4)', y:-2 }}
                >
                  <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <div
                      style={{
                        width:34, height:34, borderRadius:8, flexShrink:0,
                        display:'flex', alignItems:'center', justifyContent:'center',
                        fontSize:'0.65rem', fontWeight:700,
                        background:'rgba(231,106,69,0.1)', color:'#E76A45', border:'1px solid rgba(231,106,69,0.2)',
                      }}
                    >
                      {skill.name.slice(0,2).toUpperCase()}
                    </div>
                    <div>
                      <p style={{ fontSize:'0.875rem', fontWeight:600, color:'#252A42' }}>{skill.name}</p>
                      <p style={{ fontSize:'0.75rem', color:'#9496A8' }}>{levelLabel[skill.level]}</p>
                    </div>
                  </div>
                  <div style={{ display:'flex', gap:3 }}>
                    {Array.from({length:5}).map((_,i)=>(
                      <div key={i} style={{ width:6, height:6, borderRadius:'50%', background: i < DOT_COUNT[skill.level] ? '#E76A45' : '#E2DFF3' }} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
