import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import React from 'react'
import { ExternalLink, GitFork, ChevronRight } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'
import { containerVariants, itemVariants } from '../utils/animations'

interface ProjectsProps { onProjectSelect:(p:Project)=>void }

/* ─── Category colour tokens ─── */
const CAT: Record<string,{bg:string;text:string;border:string}> = {
  'Enterprise SAP Development': { bg:'rgba(231,106,69,0.09)', text:'#E76A45', border:'rgba(231,106,69,0.3)' },
  'Full Stack Development':     { bg:'rgba(37,42,66,0.07)',   text:'#252A42', border:'rgba(37,42,66,0.22)' },
  'Web Application':            { bg:'rgba(201,74,40,0.09)',  text:'#C94A28', border:'rgba(201,74,40,0.3)' },
  'Backend Development':        { bg:'rgba(231,106,69,0.07)', text:'#D4612E', border:'rgba(231,106,69,0.25)' },
  'Academic Project':           { bg:'rgba(216,210,240,0.5)', text:'#5A5C72', border:'rgba(216,210,240,1)' },
}
const fallback = CAT['Academic Project']

const FILTERS = ['All','Enterprise SAP Development','Full Stack Development','Web Application','Backend Development','Academic Project']

/* ─── SVG Previews ─── */
function ProjectPreview({ id }: { id:string }): React.ReactElement {
  const previews: Record<string,React.ReactElement> = {
    'sap-enterprise-portal': (
      <svg viewBox="0 0 320 160" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#FAF9FD"/>
        <rect x="60" y="16" width="200" height="24" rx="6" fill="rgba(231,106,69,0.1)" stroke="rgba(231,106,69,0.4)" strokeWidth="1"/>
        <text x="160" y="31" textAnchor="middle" fill="#E76A45" fontSize="9" fontFamily="monospace">Frontend (Angular / UI5 / Flutter)</text>
        <line x1="160" y1="40" x2="160" y2="56" stroke="rgba(231,106,69,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
        <rect x="80" y="56" width="160" height="24" rx="6" fill="rgba(37,42,66,0.05)" stroke="#E2DFF3" strokeWidth="1"/>
        <text x="160" y="71" textAnchor="middle" fill="#62647A" fontSize="9" fontFamily="monospace">SAP Integration Layer</text>
        <line x1="160" y1="80" x2="160" y2="96" stroke="rgba(231,106,69,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
        <rect x="80" y="96" width="160" height="24" rx="6" fill="rgba(37,42,66,0.05)" stroke="#E2DFF3" strokeWidth="1"/>
        <text x="160" y="111" textAnchor="middle" fill="#62647A" fontSize="9" fontFamily="monospace">SAP Backend (ABAP)</text>
        <line x1="160" y1="120" x2="160" y2="136" stroke="rgba(231,106,69,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
        <rect x="80" y="136" width="160" height="14" rx="4" fill="rgba(216,210,240,0.4)" stroke="#E2DFF3" strokeWidth="1"/>
        <text x="160" y="146" textAnchor="middle" fill="#9496A8" fontSize="8" fontFamily="monospace">Business Data</text>
      </svg>
    ),
    'progressplus': (
      <svg viewBox="0 0 320 160" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#FAF9FD"/>
        {['Students','Teachers','Attendance'].map((lbl,i)=>(
          <g key={lbl}>
            <rect x={18+i*96} y="16" width="84" height="46" rx="8" fill="rgba(231,106,69,0.08)" stroke="rgba(231,106,69,0.3)" strokeWidth="1"/>
            <text x={60+i*96} y="43" textAnchor="middle" fill="#E76A45" fontSize="9" fontFamily="monospace">{lbl}</text>
          </g>
        ))}
        <rect x="60" y="84" width="200" height="32" rx="8" fill="rgba(37,42,66,0.05)" stroke="#E2DFF3" strokeWidth="1"/>
        <text x="160" y="98" textAnchor="middle" fill="#62647A" fontSize="9" fontFamily="monospace">Spring Boot REST API</text>
        <text x="160" y="110" textAnchor="middle" fill="#9496A8" fontSize="8" fontFamily="monospace">Java • PostgreSQL</text>
        {[60,160,258].map((x,i)=>(
          <line key={i} x1={x} y1="62" x2={x===60?120:x===258?200:160} y2="84" stroke="#E2DFF3" strokeWidth="1" strokeDasharray="3,2"/>
        ))}
        <rect x="20" y="130" width="280" height="14" rx="4" fill="rgba(216,210,240,0.4)" stroke="#E2DFF3" strokeWidth="1"/>
        <text x="160" y="140" textAnchor="middle" fill="#9496A8" fontSize="8" fontFamily="monospace">Fee • Marks • Batches • Assessments</text>
      </svg>
    ),
    'attendance-management': (
      <svg viewBox="0 0 320 160" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#FAF9FD"/>
        <rect x="20" y="16" width="120" height="58" rx="8" fill="rgba(201,74,40,0.07)" stroke="rgba(201,74,40,0.3)" strokeWidth="1"/>
        <text x="80" y="36" textAnchor="middle" fill="#C94A28" fontSize="9" fontFamily="monospace">Excel Upload</text>
        {[0,1,2,3].map(i=>(
          <rect key={i} x="30" y={42+i*8} width="80" height="5" rx="2" fill="rgba(231,106,69,0.15)"/>
        ))}
        <rect x="180" y="16" width="120" height="58" rx="8" fill="rgba(201,74,40,0.07)" stroke="rgba(201,74,40,0.2)" strokeWidth="1"/>
        <text x="240" y="36" textAnchor="middle" fill="#C94A28" fontSize="9" fontFamily="monospace">Attendance View</text>
        <text x="240" y="50" textAnchor="middle" fill="#9496A8" fontSize="8" fontFamily="monospace">Present: 22 / Absent: 3</text>
        <text x="240" y="62" textAnchor="middle" fill="#9496A8" fontSize="8" fontFamily="monospace">Monthly Cycle</text>
        <rect x="60" y="96" width="200" height="24" rx="8" fill="rgba(37,42,66,0.05)" stroke="#E2DFF3" strokeWidth="1"/>
        <text x="160" y="111" textAnchor="middle" fill="#62647A" fontSize="8" fontFamily="monospace">Supabase • JavaScript</text>
        <line x1="80" y1="74" x2="130" y2="96" stroke="#E2DFF3" strokeWidth="1" strokeDasharray="2,2"/>
        <line x1="240" y1="74" x2="190" y2="96" stroke="#E2DFF3" strokeWidth="1" strokeDasharray="2,2"/>
      </svg>
    ),
    'bookstore': (
      <svg viewBox="0 0 320 160" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#FAF9FD"/>
        {[0,1,2,3,4].map(i=>(
          <rect key={i} x={20+i*56} y="18" width="48" height="62" rx="4"
            fill={`rgba(231,106,69,0.0${3+i*2})`} stroke="rgba(231,106,69,0.25)" strokeWidth="1"/>
        ))}
        <text x="160" y="98" textAnchor="middle" fill="#E76A45" fontSize="10" fontFamily="monospace">BookStore</text>
        <rect x="40" y="106" width="100" height="18" rx="6" fill="rgba(231,106,69,0.1)" stroke="rgba(231,106,69,0.3)" strokeWidth="1"/>
        <text x="90" y="118" textAnchor="middle" fill="#E76A45" fontSize="8" fontFamily="monospace">🛒 Cart</text>
        <rect x="180" y="106" width="100" height="18" rx="6" fill="rgba(231,106,69,0.1)" stroke="rgba(231,106,69,0.3)" strokeWidth="1"/>
        <text x="230" y="118" textAnchor="middle" fill="#E76A45" fontSize="8" fontFamily="monospace">📦 Orders</text>
        <text x="160" y="145" textAnchor="middle" fill="#9496A8" fontSize="8" fontFamily="monospace">Java • Spring Boot • MySQL • Bootstrap</text>
      </svg>
    ),
  }
  return previews[id] || (
    <svg viewBox="0 0 320 160" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="160" fill="#FAF9FD"/>
      <text x="160" y="88" textAnchor="middle" fill="#D8D2F0" fontSize="13" fontFamily="monospace">Project Preview</text>
    </svg>
  )
}

/* ─── Single card ─── */
function ProjectCard({ project, onSelect }: { project:Project; onSelect:()=>void }) {
  const c = CAT[project.category] || fallback

  return (
    <motion.div
      onClick={onSelect}
      whileHover={{ y:-5, boxShadow:'0 12px 36px rgba(37,42,66,0.11)' }}
      transition={{ duration:0.2 }}
      style={{
        display:'flex', flexDirection:'column', height:'100%', cursor:'pointer',
        background:'#FFFFFF', borderRadius:14, overflow:'hidden',
        border:'1.5px solid #E2DFF3', boxShadow:'0 2px 10px rgba(37,42,66,0.06)',
        transition:'all 0.2s',
      }}
      className="group"
    >
      {/* Top accent bar */}
      <div style={{ height:3, background:`linear-gradient(90deg,${c.text},transparent)`, flexShrink:0 }} />

      {/* SVG preview */}
      <div style={{ height:160, overflow:'hidden', background:'#FAF9FD', flexShrink:0, position:'relative' }}>
        <ProjectPreview id={project.id} />
        {/* Hover overlay */}
        <div
          style={{
            position:'absolute', inset:0, opacity:0, transition:'opacity 0.25s',
            background:'rgba(241,239,249,0.88)', backdropFilter:'blur(4px)',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}
          className="group-hover:opacity-100"
        >
          <span
            style={{
              display:'flex', alignItems:'center', gap:6, padding:'8px 18px',
              borderRadius:10, fontSize:'0.8rem', fontWeight:600,
              background:c.bg, border:`1px solid ${c.border}`, color:c.text,
            }}
          >
            View Details <ChevronRight size={14} />
          </span>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding:'1.1rem 1.25rem', display:'flex', flexDirection:'column', flex:1, gap:0 }}>

        {/* Category badge */}
        <span
          style={{
            display:'inline-flex', alignItems:'center', gap:5, alignSelf:'flex-start',
            padding:'3px 10px', borderRadius:6, fontSize:'0.72rem', fontWeight:600,
            marginBottom:10, background:c.bg, border:`1px solid ${c.border}`, color:c.text,
          }}
        >
          {project.category}
        </span>

        {/* Title */}
        <h3
          style={{
            fontSize:'0.95rem', fontWeight:700, color:'#252A42',
            fontFamily:'Space Grotesk, sans-serif', lineHeight:1.3, marginBottom:8,
          }}
        >
          {project.title}
        </h3>

        {/* Description — flex-1 pushes footer down */}
        <p
          style={{
            fontSize:'0.825rem', lineHeight:1.65, color:'#62647A',
            flex:1, marginBottom:14,
          }}
        >
          {project.description}
        </p>

        {/* Tech tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginBottom:14 }}>
          {project.techStack.slice(0,4).map(t=>(
            <span key={t} className="tech-badge" style={{ fontSize:'0.72rem' }}>{t}</span>
          ))}
          {project.techStack.length>4 && (
            <span className="tech-badge" style={{ fontSize:'0.72rem' }}>+{project.techStack.length-4}</span>
          )}
        </div>

        {/* Footer row */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:12, borderTop:'1px solid #E2DFF3' }}>
          <button
            style={{ display:'flex', alignItems:'center', gap:4, fontSize:'0.78rem', fontWeight:600, color:c.text, background:'none', border:'none', cursor:'pointer', padding:0 }}
          >
            View Details <ChevronRight size={13} />
          </button>
          <div style={{ display:'flex', gap:4 }}>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                onClick={e=>e.stopPropagation()}
                style={{ padding:6, borderRadius:6, color:'#9496A8', display:'flex', transition:'color 0.15s' }}
                onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.color='#252A42'}}
                onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.color='#9496A8'}}
              ><GitFork size={15}/></a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                onClick={e=>e.stopPropagation()}
                style={{ padding:6, borderRadius:6, color:'#9496A8', display:'flex', transition:'color 0.15s' }}
                onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.color='#252A42'}}
                onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.color='#9496A8'}}
              ><ExternalLink size={15}/></a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Projects section ─── */
export default function Projects({ onProjectSelect }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState('All')
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })

  const filtered = activeFilter==='All' ? projects : projects.filter(p=>p.category===activeFilter)

  return (
    <section id="projects" ref={ref} className="section-spacing" style={{ background:'#F1EFF9' }}>
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView?'visible':'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} style={{ marginBottom:'2.5rem' }}>
            <div className="section-label"><span>03. Projects</span></div>
            <h2
              style={{
                fontFamily:'Space Grotesk, sans-serif',
                fontSize:'clamp(2rem,5vw,3rem)',
                fontWeight:700, letterSpacing:'-0.02em', color:'#252A42',
                lineHeight:1.1, marginBottom:12,
              }}
            >
              What I've <span className="gradient-text">Built</span>
            </h2>
            <p style={{ fontSize:'0.95rem', color:'#62647A', maxWidth:520, lineHeight:1.6 }}>
              From enterprise SAP portals to full-stack web applications — projects that solve real problems.
            </p>
          </motion.div>

          {/* ── Filter pills ── */}
          <motion.div
            variants={itemVariants}
            style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem', marginBottom:'2rem', alignItems:'center' }}
          >
            {FILTERS.map(f=>(
              <button
                key={f}
                onClick={()=>setActiveFilter(f)}
                style={{
                  padding:'7px 16px', borderRadius:20, fontSize:'0.78rem',
                  cursor:'pointer', transition:'all 0.18s', whiteSpace:'nowrap',
                  background: activeFilter===f ? 'rgba(231,106,69,0.12)' : '#FFFFFF',
                  border: `1.5px solid ${activeFilter===f ? 'rgba(231,106,69,0.45)' : '#E2DFF3'}`,
                  color: activeFilter===f ? '#E76A45' : '#62647A',
                  boxShadow: activeFilter===f ? '0 2px 10px rgba(231,106,69,0.15)' : 'none',
                  fontWeight: activeFilter===f ? 600 : 500,
                }}
              >
                {f}
              </button>
            ))}
          </motion.div>

          {/* ── Project grid ── */}
          <motion.div
            variants={containerVariants}
            style={{
              display:'grid',
              gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))',
              gap:'1.5rem',
              alignItems:'stretch',
            }}
          >
            {filtered.map(project=>(
              <motion.div
                key={project.id}
                variants={itemVariants}
                style={{ display:'flex' }}
              >
                <ProjectCard project={project} onSelect={()=>onProjectSelect(project)} />
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
