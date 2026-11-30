import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Link, GitFork, Download, ExternalLink } from 'lucide-react'
import { profile } from '../config/profile'
import { containerVariants, itemVariants } from '../utils/animations'

export default function Contact() {
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const links = [
    { icon: <Mail size={20}/>,    label: 'Email',    value: profile.email,     href: `mailto:${profile.email}`, desc: 'Best way to reach me' },
    { icon: <Link size={20}/>,    label: 'LinkedIn', value: 'Connect with me', href: profile.linkedinUrl,       desc: 'Professional network' },
    { icon: <GitFork size={20}/>, label: 'GitHub',   value: 'View my code',   href: profile.githubUrl,          desc: 'Open source & projects' },
  ]

  return (
    <section id="contact" ref={ref} className="section-spacing section-alt">
      <div className="section-container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>

          {/* ── Section header ── */}
          <motion.div variants={itemVariants} className="section-header">
            <div className="section-label"><span>08. Contact</span></div>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, letterSpacing: '-0.02em', color: '#252A42', lineHeight: 1.1, marginBottom: 12 }}>
              Let's Build Something{' '}
              <span className="gradient-text">Meaningful.</span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#62647A', maxWidth: 520 }}>
              Have an interesting project, collaboration, or opportunity? I'd love to connect.
              Reach out through any of the channels below.
            </p>
          </motion.div>

          {/* ── Contact cards — centred single column max-width ── */}
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 580, margin: '0 auto' }}
          >
            {links.map(lnk => (
              <a
                key={lnk.label}
                href={lnk.href}
                target={lnk.href.startsWith('mailto') ? undefined : '_blank'}
                rel={lnk.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1.1rem', padding: '1.25rem 1.5rem',
                  borderRadius: 16, background: '#FFFFFF', border: '1.5px solid #E2DFF3',
                  boxShadow: '0 2px 10px rgba(37,42,66,0.05)',
                  textDecoration: 'none', transition: 'all 0.22s',
                }}
                onMouseEnter={e => {
                  const a = e.currentTarget as HTMLAnchorElement
                  a.style.borderColor = 'rgba(231,106,69,0.45)'
                  a.style.boxShadow   = '0 6px 20px rgba(231,106,69,0.12)'
                  a.style.transform   = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  const a = e.currentTarget as HTMLAnchorElement
                  a.style.borderColor = '#E2DFF3'
                  a.style.boxShadow   = '0 2px 10px rgba(37,42,66,0.05)'
                  a.style.transform   = 'translateY(0)'
                }}
              >
                {/* Icon */}
                <div style={{
                  width: 50, height: 50, borderRadius: 13, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(231,106,69,0.1)', border: '1px solid rgba(231,106,69,0.2)', color: '#E76A45',
                }}>
                  {lnk.icon}
                </div>

                {/* Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.68rem', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#E76A45', marginBottom: 3 }}>
                    {lnk.label}
                  </p>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#252A42', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {lnk.value}
                  </p>
                  <p style={{ fontSize: '0.78rem', color: '#9496A8', marginTop: 2 }}>{lnk.desc}</p>
                </div>

                <ExternalLink size={15} style={{ color: '#E76A45', flexShrink: 0, opacity: 0.55 }} />
              </a>
            ))}

            {/* Resume download card */}
            <div style={{
              padding: '1.25rem 1.5rem', borderRadius: 16, background: '#FFFFFF',
              border: '1.5px solid #E2DFF3', boxShadow: '0 2px 10px rgba(37,42,66,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap',
            }}>
              <div>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#252A42', fontFamily: 'Space Grotesk, sans-serif' }}>
                  Want a copy of my resume?
                </p>
                <p style={{ fontSize: '0.78rem', color: '#9496A8', marginTop: 3 }}>PDF — always up to date</p>
              </div>
              <a
                href={profile.resumeUrl}
                download="Peruvayila_Vinodh_Resume.pdf"
                className="btn-primary"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
              >
                <Download size={15} /> Download Resume
              </a>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
