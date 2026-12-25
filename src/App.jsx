import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import BgSymbol from './BgSymbol.jsx'
import CvMenu from './CvMenu.jsx'
import StarSky from './StarSky.jsx'
import {
  profile, about, facts, projects, smallProjects, skills, learning,
  timeline, community, stackLayers, FORMSPREE_ID,
} from './content.js'

const Pyramid = lazy(() => import('./Pyramid.jsx'))
const YEAR = new Date().getFullYear()

function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

const nav = [
  ['stack', 'How I build'],
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="mark" aria-hidden="true">
      <path d="M16 5 28 26H4Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16 5 19.4 11H12.6Z" fill="currentColor" />
    </svg>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <Mark />
          <span>Mohamed Ibrahem</span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <CvMenu />
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="availability"><span className="dot" aria-hidden="true" />{profile.availability}</p>
          <p className="hero-role">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="hero-focus">{profile.focus}</p>
          <p className="hero-lede">{profile.lede}</p>
          <div className="actions">
            <a className="btn" href="#work">See my work</a>
            <a className="btn btn-ghost" href="#contact">Get in touch</a>
            <CvMenu className="btn btn-ghost" align="left" />
          </div>
        </div>
        <div className="hero-visual">
          <svg className="horizon" viewBox="0 0 600 220" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <path d="M-70 210 L70 52 L210 210" />
            <path d="M70 52 L98 210" />
            <path d="M410 210 L535 70 L660 210" />
            <path d="M535 70 L558 210" />
            <path d="M600 210 L655 150 L710 210" />
            <path d="M-120 210.5 H720" className="ground" />
          </svg>
          <figure className="portrait hero-portrait">
            <img
              src="/portrait-cutout.webp"
              alt="Mohamed Ibrahem in a dark suit and white shirt, smiling"
              width="900"
              height="1447"
              fetchPriority="high"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}

function Stack({ reducedMotion }) {
  const [hover, setHover] = useState(-1)
  const [picked, setPicked] = useState(-1)
  const [rebuild, setRebuild] = useState(0)
  const active = hover >= 0 ? hover : picked
  const toggle = (i) => setPicked((p) => (p === i ? -1 : i))
  // list from the capstone down, the way you read a pyramid
  const order = stackLayers.map((l, i) => ({ ...l, i })).reverse()

  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title">
      <BgSymbol name="eye" className="bg-eye" />
      <div className="wrap">
        <SectionHead
          id="stack"
          title="How I build"
          intro="Every product I make stands on the same layers, from the data at the base to the product at the top. Point at the pyramid, or pick a layer, to see what goes into each one."
        />
        <div className="stack-grid">
          <div className="stack-visual">
            <Suspense fallback={<div className="pyramid-canvas" />}>
              <Pyramid active={active} onHoverBand={setHover} onPickBand={toggle} rebuildKey={rebuild} />
            </Suspense>
            <div className="stack-tools">
              <p className="drag-hint">Drag to turn it.</p>
              {!reducedMotion && (
                <button type="button" className="text-btn" onClick={() => setRebuild((k) => k + 1)}>
                  Scatter and rebuild
                </button>
              )}
            </div>
          </div>
          <ol className="layers" aria-label="Layers of the pyramid, from top to bottom">
            {order.map((l) => (
              <li key={l.name} className={active === l.i ? 'is-active' : undefined}>
                <button
                  type="button"
                  aria-pressed={picked === l.i}
                  onMouseEnter={() => setHover(l.i)}
                  onMouseLeave={() => setHover(-1)}
                  onFocus={() => setHover(l.i)}
                  onBlur={() => setHover(-1)}
                  onClick={() => toggle(l.i)}
                >
                  <span className="layer-name">{l.name}</span>
                  <span className="layer-tools">{l.tools}</span>
                  <span className="layer-example">{l.example}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ id, title, intro }) {
  return (
    <div className="section-head">
      <h2 id={`${id}-title`}>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  )
}

function Flow({ nodes, name }) {
  return (
    <figure className="flow">
      <ol aria-label={`${name} architecture, from client to database`}>
        {nodes.map((n) => (
          <li key={n.label}>
            <span className="flow-label">{n.label}</span>
            <span className="flow-note">{n.note}</span>
          </li>
        ))}
      </ol>
      <figcaption>How the services connect, from the browser to the database.</figcaption>
    </figure>
  )
}

function Lightbox({ image, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (image && !d.open) d.showModal()
    if (!image && d.open) d.close()
  }, [image])
  return (
    <dialog ref={ref} className="lightbox" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }}>
      {image && (
        <figure>
          <img src={image.src} alt={image.alt} width={image.w} height={image.h} />
          <figcaption>{image.alt}</figcaption>
        </figure>
      )}
      <button type="button" className="btn btn-small lightbox-close" onClick={onClose}>Close</button>
    </dialog>
  )
}

function Screenshots({ images, onOpen }) {
  return (
    <div className="shots">
      {images.map((img, i) => (
        <button
          key={img.src}
          type="button"
          className={i === 0 ? 'shot shot-main' : 'shot'}
          onClick={() => onOpen(img)}
          aria-label={`Enlarge screenshot: ${img.alt}`}
        >
          <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" />
        </button>
      ))}
    </div>
  )
}

function Work() {
  const [lightbox, setLightbox] = useState(null)
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <BgSymbol name="djed" className="bg-djed" />
      <div className="wrap">
        <SectionHead
          id="work"
          title="Selected work"
          intro="Three complete products I designed and built end to end, plus a smaller study in data analysis."
        />
        {projects.map((p) => (
          <article key={p.name} className="project">
            <header className="project-head">
              <h3>{p.name}</h3>
              <p className="project-kind">{p.kind}</p>
              <p className="project-role">{p.role}</p>
            </header>
            <div className="project-body">
              <p className="project-summary">{p.summary}</p>
              {p.images && <Screenshots images={p.images} onOpen={setLightbox} />}
              <Flow nodes={p.flow} name={p.name} />
              <ul className="project-points">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <ul className="tags" aria-label="Technologies">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="links">
                <a href={p.repo} target="_blank" rel="noreferrer">Code on GitHub</a>
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Front-end demo</a>}
              </p>
            </div>
          </article>
        ))}

        <div className="small-projects">
          <h3 className="sub-title">A smaller study</h3>
          <div className="small-grid">
            {smallProjects.map((p) => (
              <article key={p.name} className="small-project">
                {p.image && (
                  <button
                    type="button"
                    className="shot small-shot"
                    onClick={() => setLightbox(p.image)}
                    aria-label={`Enlarge image: ${p.image.alt}`}
                  >
                    <img src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} loading="lazy" />
                  </button>
                )}
                <h4><a href={p.repo} target="_blank" rel="noreferrer">{p.name}</a></h4>
                <p>{p.summary}</p>
                <ul className="tags" aria-label="Technologies">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <BgSymbol name="feather" className="bg-feather" />
      <div className="wrap">
        <SectionHead id="about" title="About me" />
        <div className="about-grid">
          <div className="about-text">
            {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <div>
            <dl className="facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="skills">
          <h3 className="sub-title">What I work with</h3>
          <div className="skills-grid">
            {skills.map((g) => (
              <div key={g.group} className="skill-group">
                <h4>{g.group}</h4>
                <ul>
                  {g.items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="learning">{learning}</p>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <BgSymbol name="scarab" className="bg-scarab" />
      <div className="wrap">
        <SectionHead id="experience" title="Experience" />
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.what}>
              <p className="when">{t.when}</p>
              <div className="with-logo">
                <img className="org-logo" src={t.logo} alt="" width="64" height="64" loading="lazy" />
                <div>
                  <h3>{t.what}</h3>
                  <p className="where">{t.where}</p>
                  <p>{t.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="sub-title">Community and writing</h3>
        <ul className="community">
          {community.map((c) => (
            <li key={c.what} className="with-logo">
              <img className="org-logo" src={c.logo} alt="" width="64" height="64" loading="lazy" />
              <div>
                <h4>{c.what}</h4>
                <p className="where">{c.where}, <span className="nowrap">{c.when}</span></p>
                <p>{c.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Message from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        <span>Your name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <span>Your email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows="6" required placeholder="A role, a project or a question." />
      </label>
      <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="honeypot" aria-hidden="true" />
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="form-status" role="status">
        {status === 'sent' && 'Message sent. I’ll reply by email, usually within two days.'}
        {status === 'error' && `The message didn’t go through. Please email me directly at ${profile.email}.`}
      </p>
    </form>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <BgSymbol name="ankh" className="bg-ankh" />
      <div className="wrap contact-grid">
        <div>
          <SectionHead
            id="contact"
            title="Get in touch"
            intro="I’m open to full-time roles, remote work and relocation anywhere in the world, and to freelance projects. Write to me about a role, a project or an idea."
          />
          <ContactForm />
        </div>
        <aside className="contact-side" aria-label="Direct contact">
          <dl>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={`https://wa.me/${profile.phoneIntl}`} target="_blank" rel="noreferrer">Message me on WhatsApp</a>
              </dd>
            </div>
            <div>
              <dt>Elsewhere</dt>
              <dd>
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </dd>
            </div>
            <div>
              <dt>CV</dt>
              <dd>
                {profile.cvs.map((c) => (
                  <a key={c.file} href={c.file} download>{c.label} CV (PDF)</a>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}

export default function App() {
  const reducedMotion = useReducedMotion()
  return (
    <>
      <StarSky />
      <a className="skip" href="#work">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Stack reducedMotion={reducedMotion} />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>© {YEAR} Mohamed Ibrahem. Built with React and Three.js.</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
