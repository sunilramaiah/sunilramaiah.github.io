import { useEffect, useRef, useState } from 'react'

// Most recent first. Keep `summary` to one short sentence. `title`, `summary` and `tags` are optional.
const jobs = [
  {
    current: true,
    company: 'PayPal',
    title: 'Engineering Leader',
    date: 'Present',
    summary: 'Leading backend, mobile and full-stack teams building payments and promotions for hundreds of millions of customers.',
    tags: ['Payments', 'Java / Spring', 'Node.js'],
  },
  {
    company: 'Udemy',
    title: 'Engineering Manager',
    date: '2022 – 2024',
    summary: 'Led the Subscriptions, Insights & Reporting and Integrations teams across B2B and Consumer.',
    tags: ['Subscriptions', 'B2B'],
  },
  {
    company: 'Instacart',
    title: 'Engineering Manager',
    date: '2020 – 2022',
    summary: 'Grew the Ads team from ~8 to 30+ engineers and prototyped a Go ads auction server.',
    tags: ['Ads', 'Go'],
  },
  {
    company: 'Uber',
    title: 'Senior Software Engineer',
    date: '2017 – 2020',
    summary: 'Core platform engineering on high-scale systems serving millions of rides a day.',
    tags: ['Distributed Systems'],
  },
  {
    company: 'Tasteful (BotCentral)',
    title: 'Founding Backend Engineer',
    date: '2015 – 2017',
    summary: 'Engineer #2. Built the AWS backend, Android app and a multi-platform chatbot builder; hired the backend team.',
    tags: ['AWS', 'Chatbots', 'Android'],
  },
  {
    company: 'Apple',
    title: 'Senior Software Engineer, iAd',
    date: '2013 – 2015',
    summary: "Built core features for iAd Workbench, Apple's platform for interactive iOS ad campaigns.",
    tags: ['iOS', 'Advertising'],
  },
  {
    company: 'Intuit',
    title: 'Senior Software Engineer',
    date: '2011 – 2013',
    summary: 'Built PaperTrail, an iOS receipt and mileage tracker for small businesses.',
    tags: ['iOS', '🏆 Tech Challenge winner'],
  },
  {
    company: 'Qualcomm',
    title: 'Software Engineer, MediaFLO',
    date: '2004 – 2006',
    summary: "Built software for MediaFLO, Qualcomm's mobile broadcast platform.",
    tags: ['Wireless', 'Mobile'],
  },
]

export default function Experience() {
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const el = track.current
    const update = () => setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const scroll = dir => {
    const el = track.current
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section id="experience">
      <div className="container">
        <div className="xp-head">
          <div>
            <div className="section-label">Career</div>
            <h2>Experience</h2>
            <div className="section-divider" />
          </div>
          <div className="xp-nav">
            <button aria-label="Earlier roles" onClick={() => scroll(-1)} disabled={edges.start}>←</button>
            <button aria-label="Later roles" onClick={() => scroll(1)} disabled={edges.end}>→</button>
          </div>
        </div>

        {/* fade-in stays on a static element: React rewrites className on re-render,
            which would drop the "visible" class the observer adds */}
        <div className="fade-in">
        <div className={`xp-wrap${edges.end ? ' at-end' : ''}`}>
          <ol className="xp-track" ref={track}>
            {jobs.map(job => (
              <li key={job.company} className={`xp-item${job.current ? ' current' : ''}`}>
                <div className="xp-date">{job.date}</div>
                <div className="xp-dot" />
                <div className="xp-card">
                  <div className="xp-company">{job.company}</div>
                  {job.title && <div className="xp-title">{job.title}</div>}
                  {job.summary && <p className="xp-summary">{job.summary}</p>}
                  {job.tags?.length > 0 && (
                    <div className="xp-tags">
                      {job.tags.map(t => <span className="badge" key={t}>{t}</span>)}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
        </div>
      </div>
    </section>
  )
}
