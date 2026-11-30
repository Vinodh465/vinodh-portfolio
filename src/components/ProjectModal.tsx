import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { X, GitFork, ExternalLink, CheckCircle } from 'lucide-react'
import type { Project } from '../data/projects'

interface Props { project:Project; onClose:()=>void }

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const esc = (e:KeyboardEvent) => { if(e.key==='Escape') onClose() }
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [onClose])

  const catAccent = project.categoryColor || '#E76A45'

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        exit={{ opacity:0 }}
        onClick={onClose}
        style={{ background:'rgba(37,42,66,0.4)', backdropFilter:'blur(8px)' }}
      >
        <motion.div
          initial={{ opacity:0, scale:0.95, y:20 }}
          animate={{ opacity:1, scale:1, y:0 }}
          exit={{ opacity:0, scale:0.95, y:20 }}
          transition={{ duration:0.22 }}
          onClick={e=>e.stopPropagation()}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl"
          style={{ background:'#FFFFFF', border:'1.5px solid #E2DFF3', boxShadow:'0 20px 60px rgba(37,42,66,0.15)' }}
          role="dialog" aria-modal="true"
        >
          {/* Top accent */}
          <div className="h-0.5 w-full" style={{ background:`linear-gradient(90deg,${catAccent},#D8D2F0,transparent)` }} />

          {/* Header */}
          <div className="sticky top-0 z-10 px-6 py-4 flex items-start justify-between" style={{ background:'#FFFFFF', borderBottom:'1px solid #E2DFF3' }}>
            <div>
              <span
                className="inline-block px-2.5 py-1 rounded-md text-xs font-medium mb-2"
                style={{ background:`${catAccent}15`, border:`1px solid ${catAccent}35`, color:catAccent }}
              >
                {project.category}
              </span>
              <h2 className="text-xl font-bold" style={{ color:'#252A42', fontFamily:'Space Grotesk, sans-serif' }}>{project.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl transition-colors ml-4 mt-1 shrink-0"
              style={{ background:'#FAF9FD', border:'1px solid #E2DFF3', color:'#62647A' }}
              onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.color='#252A42'}}
              onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.color='#62647A'}}
              aria-label="Close"
            >
              <X size={17} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            <section>
              <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color:catAccent }}>Overview</h3>
              <p className="text-sm leading-relaxed" style={{ color:'#62647A' }}>{project.longDescription}</p>
            </section>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl p-4" style={{ background:'#FAF9FD', border:'1px solid #E2DFF3' }}>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color:'#C94A28' }}>Problem</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#62647A' }}>{project.problem}</p>
              </div>
              <div className="rounded-xl p-4" style={{ background:'#FAF9FD', border:'1px solid #E2DFF3' }}>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color:'#E76A45' }}>Solution</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#62647A' }}>{project.solution}</p>
              </div>
            </div>

            {project.architecture && (
              <section>
                <h3 className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color:catAccent }}>Architecture</h3>
                <div className="rounded-xl p-4 space-y-2" style={{ background:'#FAF9FD', border:'1px solid #E2DFF3' }}>
                  {project.architecture.map((layer, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div
                        className="w-full px-4 py-2 rounded-lg text-center text-xs font-mono"
                        style={{
                          background: i===0 ? 'rgba(231,106,69,0.1)' : 'rgba(37,42,66,0.04)',
                          border: `1px solid ${i===0 ? 'rgba(231,106,69,0.3)' : '#E2DFF3'}`,
                          color: i===0 ? '#E76A45' : '#62647A',
                        }}
                      >
                        {layer}
                      </div>
                      {i < (project.architecture?.length ?? 0) - 1 && (
                        <div className="text-center py-1" style={{ color:'#E76A45' }}>↓</div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h3 className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color:catAccent }}>Key Features</h3>
              <ul className="space-y-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={13} className="mt-0.5 shrink-0" style={{ color:'#E76A45' }} />
                    <span className="text-sm" style={{ color:'#62647A' }}>{f}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color:catAccent }}>Technology Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map(t => <span key={t} className="tech-badge">{t}</span>)}
              </div>
            </section>

            <section className="rounded-xl p-5" style={{ background:'rgba(231,106,69,0.05)', border:'1px solid rgba(231,106,69,0.2)' }}>
              <h3 className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color:'#E76A45' }}>My Contribution</h3>
              <p className="text-sm leading-relaxed" style={{ color:'#62647A' }}>{project.myContribution}</p>
            </section>

            <div className="flex flex-wrap gap-3 pt-1">
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding:'0.6rem 1.2rem', fontSize:'0.8rem' }}>
                  <GitFork size={15} /> View on GitHub
                </a>
              ) : (
                <div className="text-xs rounded-lg px-4 py-2" style={{ background:'#FAF9FD', border:'1px solid #E2DFF3', color:'#9496A8' }}>
                  GitHub link not available
                </div>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding:'0.6rem 1.2rem', fontSize:'0.8rem' }}>
                  <ExternalLink size={15} /> Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
