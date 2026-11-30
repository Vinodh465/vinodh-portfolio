import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { profile } from '../config/profile'

const navItems = [
  { label: 'Home',           href: '#home' },
  { label: 'About',          href: '#about' },
  { label: 'Experience',     href: '#experience' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume',         href: '#resume' },
  { label: 'Contact',        href: '#contact' },
]

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false)
  const [mobileOpen,    setMobileOpen]    = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      let current = 'home'
      for (const item of navItems) {
        const id = item.href.slice(1)
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 140) current = id
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goto = (href: string) => {
    setMobileOpen(false)
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: '68px',
          backgroundColor: scrolled ? 'rgba(241,239,249,0.97)' : 'rgba(241,239,249,0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid #E2DFF3' : '1px solid transparent',
          boxShadow: scrolled ? '0 2px 20px rgba(37,42,66,0.07)' : 'none',
        }}
      >
        <div className="section-container h-full">
          {/* Three-column layout: logo | nav-center | cta */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              height: '100%',
            }}
          >
            {/* ── LEFT: Logo ── */}
            <motion.button
              onClick={() => goto('#home')}
              className="flex items-center gap-2.5"
              whileHover={{ scale: 1.03 }}
              style={{ justifySelf: 'start', marginLeft: 0 }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: 'linear-gradient(135deg,#E76A45,#C94A28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 13,
                  color: '#fff',
                  flexShrink: 0,
                }}
              >
                PV
              </div>
              <span
                className="hidden sm:block"
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontWeight: 600,
                  fontSize: 13,
                  color: '#62647A',
                  letterSpacing: '0.03em',
                }}
              >
                vinodh.dev
              </span>
            </motion.button>

            {/* ── CENTER: Nav links ── */}
            <div
              className="hidden lg:flex items-center"
              style={{ gap: '1.5rem', justifyContent: 'center', width: '100%' }}
            >
              {navItems.map(item => {
                const active = activeSection === item.href.slice(1)
                return (
                  <button
                    key={item.label}
                    onClick={() => goto(item.href)}
                    className="relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{ color: active ? '#E76A45' : '#62647A' }}
                    onMouseEnter={e => {
                      if (!active) (e.currentTarget as HTMLButtonElement).style.color = '#252A42'
                    }}
                    onMouseLeave={e => {
                      if (!active) (e.currentTarget as HTMLButtonElement).style.color = '#62647A'
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="navActive"
                        className="absolute inset-0 rounded-lg"
                        style={{
                          background: 'rgba(231,106,69,0.1)',
                          border: '1px solid rgba(231,106,69,0.25)',
                        }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                )
              })}
            </div>

            {/* ── RIGHT: CTA ── */}
            <div
              className="flex items-center gap-2"
              style={{ justifySelf: 'end', marginRight: 0 }}
            >
              <a
                href={profile.resumeUrl}
                download="Peruvayila_Vinodh_Resume.pdf"
                className="btn-outline hidden sm:flex"
                style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
              >
                <Download size={14} /> Resume
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg transition-colors"
                style={{
                  color: '#62647A',
                  background: 'rgba(37,42,66,0.05)',
                  border: '1px solid #E2DFF3',
                }}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed left-0 right-0 z-40 lg:hidden"
            style={{
              top: '68px',
              background: 'rgba(241,239,249,0.98)',
              borderBottom: '1px solid #E2DFF3',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 8px 24px rgba(37,42,66,0.08)',
            }}
          >
            <div className="section-container py-4 space-y-1">
              {navItems.map(item => (
                <button
                  key={item.label}
                  onClick={() => goto(item.href)}
                  className="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    color: activeSection === item.href.slice(1) ? '#E76A45' : '#62647A',
                    background:
                      activeSection === item.href.slice(1) ? 'rgba(231,106,69,0.08)' : 'transparent',
                  }}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 pb-1">
                <a
                  href={profile.resumeUrl}
                  download="Peruvayila_Vinodh_Resume.pdf"
                  className="btn-primary w-full justify-center"
                >
                  <Download size={14} /> Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
