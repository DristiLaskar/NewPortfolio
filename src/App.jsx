import { mountCanvas } from './canvas'
import Journey from './Journey'
import OrbitLab from './OrbitLab'
import { appliedSkills } from './model.mjs'
import { useState, useEffect, useRef } from 'react'
import {
  Github,
  Linkedin,
  Mail,
  Sun,
  Moon,
  FileText,
  Download,
  Menu,
  X,
  GraduationCap,
  Microscope,
  Cpu,
  Code2,
  BrainCircuit,
  Database,
  Blocks,
  Network,
  Copy,
  Check,
  Send,
  Medal,
  Trophy,
  BookOpen,
} from 'lucide-react'
import { email, github, linkedin, resume, report, accuracy, skills, compose } from './model.mjs'
import Projects, { TagList } from './Projects'
import Observatory, { Portrait } from './Observatory'
import Rotor from './Rotor'
const links = ['Home', 'Projects', 'Research', 'Lab', 'About', 'Skills', 'Contact']
function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Dristi Laskar home">
      <img src="./mark.svg" width="40" height="40" alt="" />
      Dristi Laskar
    </a>
  )
}
function Header({ light, toggle }) {
  const [active, setActive] = useState('home'),
    [menu, open] = useState(false)
  const trigger = useRef()
  useEffect(() => {
    const anchors = links.map((x) => document.getElementById(x.toLowerCase()))
    const update = () => {
      document.documentElement.classList.toggle('scrolled', window.scrollY > 50)
      setActive(
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 5
          ? 'contact'
          : anchors.filter((x) => x.getBoundingClientRect().top <= innerHeight * 0.34).at(-1)?.id ||
              'home',
      )
    }
    const key = (e) => {
      if (e.key === 'Escape' && menu) {
        open(false)
        trigger.current.focus()
      }
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('keydown', key)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('keydown', key)
    }
  }, [menu])
  return (
    <header
      className={active !== 'home' || menu ? 'anchored' : ''}
      onClick={(e) => {
        if (e.target.closest('a')) open(false)
      }}
    >
      <div className="wrap top">
        <Logo />
        <nav id="menu" aria-label="Main" className={menu ? 'open' : ''}>
          {links.map((label) => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              aria-current={active === label.toLowerCase() ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="icon js-only"
            onClick={() =>
              document.startViewTransition && !document.documentElement.dataset.calm
                ? document.startViewTransition(toggle)
                : toggle()
            }
            aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' mode'}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a className="btn outline" href={resume} download>
            Resume <Download />
          </a>
          <button
            ref={trigger}
            className="icon menu js-only"
            aria-label="Navigation menu"
            aria-expanded={menu}
            aria-controls="menu"
            onClick={() => open(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function Social() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={github} target="_blank" rel="noreferrer">
        <Github />
      </a>
      <a aria-label="LinkedIn" href={linkedin} target="_blank" rel="noreferrer">
        <Linkedin />
      </a>
      <a aria-label="Email Dristi" href={'mailto:' + email}>
        <Mail />
      </a>
    </div>
  )
}
function About() {
  return (
    <section id="about" className="wrap section">
      <div className="split reveal">
        <div>
          <small>About me</small>
          <h2>Behind the work</h2>
          <Portrait large />
        </div>
        <div>
          <p>
            I’m Dristi, an ECE undergraduate at NIT Silchar. I’m interested in what a physical
            signal can tell us about the system that produced it. At IIT Guwahati, that meant
            listening for the signs of a broken rotor bar in a motor’s vibrations.
          </p>
          <p>
            I want to work as an AI/ML engineer and researcher, building models that can run on
            constrained hardware and tools that show how they reached an answer.
          </p>
        </div>
      </div>
      <div className="history">
        <article id="education" className="reveal">
          <h3>
            <GraduationCap />
            Education
          </h3>
          <small>2023 – 2027</small>
          <h4>National Institute of Technology Silchar</h4>
          <p>B.Tech in Electronics and Communication Engineering</p>
          <b>8.68 CGPA</b>
          <details>
            <summary>Previous education</summary>
            <p>Kendriya Vidyalaya, Duliajan · CBSE</p>
            <p>
              Class XII · 89.6% (2022)
              <br />
              Class X · 91.8% (2020)
            </p>
          </details>
        </article>
        <article id="experience" className="reveal">
          <h3>
            <Microscope />
            Experience
          </h3>
          <small>May – July 2026 · On site</small>
          <h4>Indian Institute of Technology Guwahati</h4>
          <b>Summer Research Intern</b>
          <p>
            I developed a pipeline for diagnosing induction motor faults, compared four
            convolutional networks, and compressed an attention model for potential edge use.
          </p>
          <a href="#research">Explore the research</a>
        </article>
      </div>
    </section>
  )
}
function Research() {
  const [selected, set] = useState(2)
  return (
    <section id="research" className="band">
      <div className="wrap section split">
        <div className="reveal">
          <small>IIT Guwahati · Research</small>
          <h2>Reading motor vibrations</h2>
          <p>
            A damaged rotor changes the way a motor vibrates. We studied five motor conditions, from
            healthy to four broken bars, with 80 recordings per condition for each signal type.
          </p>
          <p>
            We started with current and vibration features, then encoded vibration as images. That
            let us compare what conventional classifiers and neural networks could learn from the
            same fault categories.
          </p>
          <Rotor />
          <p className="credit">Research by Dristi Laskar and Namrata Nayak</p>
          <a className="btn outline" href={report} target="_blank" rel="noreferrer">
            <BookOpen />
            Read research report
          </a>
        </div>
        <article className="chart reveal">
          <h3>Test accuracy</h3>
          <p className="hint">Select a stage to see how we tested it.</p>
          {accuracy.map(([label, value], i) => (
            <button
              style={{ '--n': i }}
              key={label}
              aria-pressed={i === selected}
              onClick={() => set(i)}
            >
              <span>
                {label}
                <b>{value.toFixed(2)}%</b>
              </span>
              <span className="track">
                <i style={{ width: value + '%' }} />
              </span>
            </button>
          ))}
          <p key={selected} aria-live="polite">
            {accuracy[selected][2]}
          </p>
          <details>
            <summary>What didn’t work?</summary>
            <p>
              The smaller MobileNetV2 student reached just 31.25% during distillation. Independent
              shuffling mismatched teacher and student images. The report documents a fix, with a
              full rerun still pending.
            </p>
          </details>
        </article>
      </div>
    </section>
  )
}
function Skills() {
  const [work, selectWork] = useState('All skills')
  const selection = appliedSkills[work]
  return (
    <section id="skills" className="wrap section">
      <div className="reveal">
        <small>Technical skills</small>
        <h2>My toolkit</h2>
      </div>
      <div className="choices skillFilters js-only" role="group" aria-label="Filter skills by work">
        {Object.keys(appliedSkills).map((label) => (
          <button key={label} aria-pressed={label === work} onClick={() => selectWork(label)}>
            {label}
          </button>
        ))}
      </div>
      <div className="toolkit">
        {skills.map(([field, tags], i) => {
          const shown = selection ? tags.filter((tag) => selection.includes(tag)) : tags
          if (!shown.length) return null
          const Icon = [Code2, BrainCircuit, Cpu, Blocks, Database, Network][i]
          return (
            <article key={field} style={{ '--row': i % 3 }}>
              <h3>
                <Icon />
                {field}
              </h3>
              <TagList key={work} tags={shown} />
            </article>
          )
        })}
      </div>
      <div className="awards reveal" id="achievements">
        <small>Achievements</small>
        <h2>Beyond coursework</h2>
        <div>
          <Trophy />
          <b>5G Hackathon</b>
          <p>Zonal finalist among 100+ teams with an IoT health monitor design.</p>
        </div>
        <div>
          <Medal />
          <b>I.D.E.A. Hackathon</b>
          <p>Led a team of four in prototyping a real-time Braille converter.</p>
        </div>
        <div>
          <Code2 />
          <b>300+ problems solved</b>
          <p>Data structures and algorithms on LeetCode and GeeksforGeeks.</p>
        </div>
        <details>
          <summary>Certifications</summary>
          <p>
            HackerRank · SQL (Advanced and Intermediate) · August 2026
            <br />
            IIT Guwahati · Summer Research Internship · July 2026
            <br />
            Cisco · Introduction to IoT and Digital Transformation · August 2025
          </p>
        </details>
      </div>
      <article id="resume" className="resume reveal">
        <div>
          <small>Resume</small>
          <h3>Dristi Laskar · CV</h3>
        </div>
        <div className="buttons">
          <a href={resume} target="_blank" rel="noreferrer">
            View PDF
          </a>
          <a className="btn solid" href={resume} download>
            <FileText />
            Download CV
          </a>
        </div>
      </article>
    </section>
  )
}
function Contact() {
  const [status, set] = useState(''),
    [copied, copy] = useState(false),
    [busy, wait] = useState(false)
  const direct = import.meta.env.VITE_FORMSPREE_ID
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget,
      data = new FormData(form)
    if (!data.get('name').trim() || !data.get('message').trim()) {
      set('Please enter your name and a message.')
      return
    }
    if (!direct) {
      set(
        'Finish sending in your email app. If it didn’t open, copy the email address and message.',
      )
      window.location.href = compose(...['name', 'email', 'message'].map((k) => data.get(k)))
      return
    }
    wait(true)
    try {
      const result = await fetch('https://formspree.io/f/' + encodeURIComponent(direct), {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(10000),
      })
      if (!result.ok) throw Error()
      form.reset()
      set('Message submitted. Thank you for getting in touch.')
    } catch {
      set('Delivery could not be confirmed. Please email me directly. Your message is still here.')
    } finally {
      wait(false)
    }
  }
  return (
    <section id="contact" className="band">
      <div className="wrap section split">
        <div className="reveal">
          <small>Contact</small>
          <h2>Let’s connect</h2>
          <p>
            Have a research question, an engineering opportunity, or a project in mind? I’d love to
            hear from you.
          </p>
          <div className="contactArt">
            <SignalLines />
          </div>
          <div className="address">
            <a href={'mailto:' + email}>{email}</a>
            <button
              aria-label="Copy email address"
              className="icon js-only"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email)
                  copy(true)
                  setTimeout(() => copy(false), 2200)
                } catch {
                  set('Select the address to copy it manually.')
                }
              }}
            >
              {copied ? <Check /> : <Copy />}
            </button>
          </div>
          <Social />
        </div>
        <form className="reveal js-only" onSubmit={send}>
          <label>
            Name
            <input
              required
              name="name"
              autoComplete="name"
              maxLength="70"
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              maxLength="120"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              required
              name="message"
              rows="4"
              placeholder="Tell me about your idea…"
              maxLength="1200"
            />
          </label>
          <button disabled={busy} className="btn solid">
            <Send />
            {busy ? 'Sending…' : direct ? 'Send message' : 'Open email draft'}
          </button>
          <p role="status">
            {status || (!direct && 'Review and send the message in your email app.')}
          </p>
        </form>
      </div>
    </section>
  )
}
export default function App() {
  const [light, theme] = useState(true),
    [paused, pause] = useState(false)
  useEffect(() => {
    const doc = document.documentElement
    theme(doc.dataset.theme === 'light')
    pause(!!doc.dataset.calm)
    if (!('IntersectionObserver' in window)) {
      window.finishBoot()
      return
    }
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const reduce = () => {
      if (mq.matches) {
        doc.dataset.calm = 'true'
        pause(true)
      }
    }
    mq.addEventListener('change', reduce)
    const timer = setTimeout(window.finishBoot, 640)
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    return () => {
      clearTimeout(timer)
      mq.removeEventListener('change', reduce)
    }
  }, [])
  function switchTheme() {
    const name = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = name
    document.querySelector('meta[name=theme-color]').content = light ? '#070e29' : '#fff4df'
    theme(!light)
    try {
      localStorage.observatory = name
    } catch {}
  }
  return (
    <>
      <a href="#main" className="skip">
        Skip navigation
      </a>
      <Header light={light} toggle={switchTheme} />
      <Journey />
      <main id="main">
        <Observatory
          paused={paused}
          pause={() => {
            if (paused) delete document.documentElement.dataset.calm
            else document.documentElement.dataset.calm = 'true'
            try {
              sessionStorage.motion = paused ? 'on' : 'off'
            } catch {}
            pause(!paused)
          }}
        >
          <Social />
        </Observatory>
        <Projects />
        <Research />
        <OrbitLab />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="wrap">
        <Logo />
        <span>© Dristi Laskar</span>
        <a href="#home">Back to top</a>
      </footer>
    </>
  )
}

// Interactive interference pattern, not measured data.
function SignalLines() {
  const ref = useRef()
  useEffect(
    () =>
      mountCanvas(
        ref.current,
        (el, c, refresh) => {
          let x = 0.5
          const move = (e) => {
            x = e.offsetX / el.clientWidth
            refresh()
          }
          el.addEventListener('pointermove', move)
          return {
            destroy() {
              el.removeEventListener('pointermove', move)
            },
            draw({ t, width, height, dark }) {
              c.scale(width / 510, height / 150)
              for (let i = 0; i < 30; i++) {
                c.strokeStyle =
                  i < 16 ? (dark ? '#ff9256' : '#dc430a') : dark ? '#aa9aff' : '#383982'
                c.globalAlpha = 0.5
                c.beginPath()
                for (let j = 0; j <= 255; j++) {
                  const u = j / 255
                  const y =
                    75 +
                    Math.sin(u * Math.PI) ** 1.55 *
                      (Math.sin((11 + 10 * x) * u + i * 0.13 - 2 * t) * 46 +
                        Math.sin(29 * u - i * 0.17 + 1.3 * t) * 22)
                  c.lineTo(j * 2, y)
                }
                c.stroke()
              }
            },
          }
        },
        30,
      ),
    [],
  )
  return <canvas ref={ref} className="interference" aria-hidden="true" />
}
