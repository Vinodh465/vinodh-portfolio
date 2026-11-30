import { GitFork, Link, ArrowUp, Mail } from 'lucide-react'
import { profile } from '../config/profile'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background:'#FFFFFF', borderTop:'1.5px solid #E2DFF3' }}>
      <div className="section-container" style={{ paddingTop:'1.75rem', paddingBottom:'1.75rem' }}>
        <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:'1.25rem' }}>

          {/* Logo + credit */}
          <div style={{ display:'flex', alignItems:'center', gap:'0.875rem' }}>
            <div
              style={{
                width:36, height:36, borderRadius:9, flexShrink:0,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:700, fontSize:13, color:'#fff',
                background:'linear-gradient(135deg,#E76A45,#C94A28)',
                fontFamily:'Space Grotesk, sans-serif',
              }}
            >
              PV
            </div>
            <div>
              <p style={{ fontSize:'0.875rem', fontWeight:500, color:'#62647A' }}>
                Designed & built by <span style={{ color:'#E76A45' }}>Vinodh</span>
              </p>
              <p style={{ fontSize:'0.75rem', color:'#9496A8' }}>© {year} Peruvayila Vinodh. All rights reserved.</p>
            </div>
          </div>

          {/* Social links + scroll top */}
          <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
            {[
              { href:profile.githubUrl,          icon:<GitFork size={15}/>, label:'GitHub' },
              { href:profile.linkedinUrl,        icon:<Link size={15}/>,    label:'LinkedIn' },
              { href:`mailto:${profile.email}`,  icon:<Mail size={15}/>,    label:'Email' },
            ].map(s=>(
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto')?undefined:'_blank'}
                rel={s.href.startsWith('mailto')?undefined:'noopener noreferrer'}
                aria-label={s.label}
                style={{
                  padding:'0.6rem', borderRadius:10, color:'#9496A8',
                  background:'#FAF9FD', border:'1px solid #E2DFF3',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'all 0.2s',
                }}
                onMouseEnter={e=>{const a=e.currentTarget as HTMLAnchorElement; a.style.color='#E76A45'; a.style.borderColor='rgba(231,106,69,0.3)'; a.style.background='rgba(231,106,69,0.08)'}}
                onMouseLeave={e=>{const a=e.currentTarget as HTMLAnchorElement; a.style.color='#9496A8'; a.style.borderColor='#E2DFF3'; a.style.background='#FAF9FD'}}
              >
                {s.icon}
              </a>
            ))}

            <button
              onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
              aria-label="Back to top"
              style={{
                padding:'0.6rem', borderRadius:10, cursor:'pointer',
                background:'rgba(231,106,69,0.1)', border:'1px solid rgba(231,106,69,0.3)', color:'#E76A45',
                display:'flex', alignItems:'center', justifyContent:'center',
                transition:'box-shadow 0.2s',
              }}
              onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.boxShadow='0 0 16px rgba(231,106,69,0.2)'}}
              onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.boxShadow='none'}}
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
