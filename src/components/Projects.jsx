import { useEffect, useState } from 'react'

// Side projects. Add new ones to the top; `link`, `status` and `shots` are optional.
// Screenshots live in public/projects/.
const projects = [
  {
    name: 'Golfcracy',
    tagline: 'Run golf clubs and tournaments from your phone',
    status: 'Live',
    link: 'https://golfcracy.com',
    linkLabel: 'golfcracy.com',
    desc: 'A platform for amateur golf clubs: members sign up for tournaments, score as a group on their phones and follow a live leaderboard. Club admins manage members, flights, tees and groups. It also has a social feed, a daily rules quiz and handicap sync.',
    highlights: ['Live group scoring & leaderboards', 'Website + iOS & Android app', 'Club admin tools'],
    stack: ['Spring Boot', 'React + TypeScript', 'React Native (Expo)', 'Terraform', 'Grafana Faro'],
    shots: [
      { src: 'projects/golfcracy-compete.jpg', alt: 'Golfcracy Compete tab listing tournaments with sign-up and scoring buttons' },
      { src: 'projects/golfcracy-stats.jpg', alt: 'Golfcracy profile with golf clubs and average score by par chart' },
      { src: 'projects/golfcracy-improve.jpg', alt: 'Golfcracy Improve tab with curated driver lesson videos' },
    ],
  },
  {
    name: 'Daily Plate',
    tagline: 'AI meal planner for every diet',
    status: 'In development',
    desc: 'Suggests breakfast, lunch and dinner each day, filtered to your diet, allergies and tastes; swipe to skip, thumbs up or down to teach it. Claude writes a shared dish catalog, while allergen and diet tags are worked out in code from each ingredient, so safety never depends on the model.',
    highlights: ['Claude-generated dish catalog', 'Rule-based allergen safety', 'Token usage tracking'],
    stack: ['Java 25 / Spring Boot', 'Anthropic SDK', 'PostgreSQL', 'React Native (Expo)'],
    shots: [
      { src: 'projects/dailyplate-lunch.jpg', alt: 'Daily Plate lunch suggestion: Amritsari Fish Fry with macros and diet tags' },
      { src: 'projects/dailyplate-dinner.jpg', alt: 'Daily Plate dinner suggestion: Tandoori Chicken Thighs' },
      { src: 'projects/dailyplate-recipe.jpg', alt: 'Daily Plate full recipe view for Kadai Chicken' },
      { src: 'projects/dailyplate-preferences.jpg', alt: 'Daily Plate preferences for diet, allergies and dislikes' },
    ],
  },
]

const learning = [
  'LLM engineering',
  'Agentic AI',
  'Video AI',
  'OpenAI Agents SDK',
  'CrewAI',
  'LangGraph',
  'AutoGen',
  'Model Context Protocol (MCP)',
  'Claude API',
]

export default function Projects() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = e => { if (e.key === 'Escape') setOpen(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section id="projects">
      <div className="container">
        <div className="section-label">Nights &amp; Weekends</div>
        <h2>Projects</h2>
        <div className="section-divider" />

        <div className="ai-intro fade-in">
          <p>
            I'm an <strong>AI enthusiast and a lifelong learner</strong>. The best way I know to
            understand a new technology is to ship something real with it, so I keep a few side
            projects going outside my day job. Lately that means building with LLMs and agents:
            what works, what breaks and where they actually help.
          </p>
        </div>

        <div className="project-grid">
          {projects.map(p => (
            <article className="project-card fade-in" key={p.name}>
              <div className="project-head">
                <div>
                  <h3 className="project-name">{p.name}</h3>
                  <div className="project-tagline">{p.tagline}</div>
                </div>
                {p.status && (
                  <span className={`project-status${p.status === 'Live' ? ' live' : ''}`}>
                    {p.status}
                  </span>
                )}
              </div>
              <p className="project-desc">{p.desc}</p>
              <ul className="project-highlights">
                {p.highlights.map(h => <li key={h}>{h}</li>)}
              </ul>
              {p.shots && (
                <div className="project-shots">
                  {p.shots.map(shot => (
                    <button
                      key={shot.src}
                      className="project-shot"
                      onClick={() => setOpen(shot)}
                      aria-label={`Enlarge: ${shot.alt}`}
                    >
                      <img src={shot.src} alt={shot.alt} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
              <div className="project-foot">
                <div className="skill-tags">
                  {p.stack.map(s => <span className="skill-tag" key={s}>{s}</span>)}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-link">
                    {p.linkLabel} ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="learning fade-in">
          <div className="learning-title">
            <span className="learning-icon">📚</span>
            <div>
              <strong>Always learning</strong>
              <span>What I've been studying and building with recently</span>
            </div>
          </div>
          <div className="skill-tags">
            {learning.map(l => <span className="skill-tag" key={l}>{l}</span>)}
          </div>
        </div>
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)}>
          <img src={open.src} alt={open.alt} />
          <button className="lightbox-close" aria-label="Close">×</button>
        </div>
      )}
    </section>
  )
}
