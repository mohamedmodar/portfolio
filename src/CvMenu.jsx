import { useEffect, useId, useRef, useState } from 'react'
import { profile } from './content.js'

// "Download CV" button that asks which version you want.
export default function CvMenu({ className = 'btn btn-small', align = 'right' }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={`cv-menu cv-${align}`} ref={wrapRef}>
      <button type="button" className={className} aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        Download CV
        <svg className="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      {open && (
        <div className="cv-panel" id={id}>
          <p className="cv-prompt">Which role are you hiring for?</p>
          {profile.cvs.map((c) => (
            <a key={c.file} href={c.file} download onClick={() => setOpen(false)}>
              <span className="cv-label">{c.label}</span>
              <span className="cv-desc">{c.desc}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
