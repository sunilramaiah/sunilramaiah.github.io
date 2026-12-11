// Add a new entry at the top each year. `photo` is optional (served from /public);
// `featured` gives the year the large dark card.
const achievements = [
  {
    year: '2026',
    featured: true,
    headline: 'A season to remember',
    photo: 'championship_2026.jpeg',
    photoAlt: 'Sunil holding the 2026 IAGA Club Champion, Golfer of the Year and Match Play trophies',
    titles: [
      {
        icon: '🏆',
        title: 'IAGA Indi Match Play Championship',
        sub: 'Champion',
      },
      {
        icon: '🥇',
        title: 'IAGA Hawk Club Championship',
        sub: 'Club Champion',
      },
      {
        icon: '🦅',
        title: 'IAGA Hawk Golfer of the Year',
        sub: 'Awarded for the 2026 season',
      },
    ],
  },
  {
    year: '2024',
    photo: 'ruby_hills.jpg',
    photoAlt: 'Sunil holding the Ruby Hill Amateur Hogan Flight champion trophy',
    titles: [
      {
        icon: '🥇',
        title: 'Ruby Hill Amateur',
        sub: 'Champion · US AM Tour · Hogan Flight · January 8, 2024',
      },
    ],
  },
  {
    year: '2021',
    photo: 'yocha.jpg',
    photoAlt: 'Sunil holding the Cache Creek Classic Hogan Flight champion trophy at Yocha Dehe Golf Club',
    titles: [
      {
        icon: '🥇',
        title: 'Cache Creek Classic at Yocha Dehe',
        sub: 'Champion · US AM Tour · Hogan Flight · November 19, 2021',
      },
    ],
  },
]

const values = [
  { icon: '🎯', title: 'Precision under pressure', sub: 'Every round is a lesson in focus and decision-making' },
  { icon: '📚', title: 'Teaching the game', sub: 'Sharing fundamentals and a love for golf with others' },
  { icon: '🌿', title: 'Continuous improvement', sub: 'Always working on the next part of the game' },
]

export default function Golf() {
  return (
    <section id="golf">
      <div className="container">
        <div className="section-label">On the Course</div>
        <h2>Golf</h2>
        <div className="section-divider" />

        <div className="golf-layout fade-in">
          <div>
            <p className="golf-intro">
              Golf is more than a hobby for me. It's a pursuit of mastery that mirrors everything
              I love about engineering: both reward patience, deliberate practice, and the humility
              to keep learning.
            </p>
            <p className="golf-intro">
              I compete in amateur events with the IAGA and the US AM Tour. Teaching golf gives me
              the same joy as mentoring engineers: watching someone click with a concept and
              improve is deeply rewarding.
            </p>
            <a
              href="https://usamtour.bluegolf.com/bluegolf/usamtour22/profile/sramaiah1/tresults.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              View US AM Tour results →
            </a>
          </div>
          <div className="golf-values">
            {values.map(v => (
              <div className="golf-value" key={v.title}>
                <div className="golf-value-icon">{v.icon}</div>
                <div>
                  <strong>{v.title}</strong>
                  <span>{v.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="subhead fade-in">Year by Year</h3>
        <div className="season-list">
          {achievements.map(a => (
            <article
              key={a.year}
              className={`season fade-in${a.photo ? ' season-has-photo' : ''}${a.featured ? ' season-featured' : ''}`}
            >
              {a.photo && (
                <div className="season-photo">
                  <img src={a.photo} alt={a.photoAlt} loading="lazy" />
                </div>
              )}
              <div className="season-body">
                <div className="season-year">{a.year}</div>
                {a.headline && <div className="season-headline">{a.headline}</div>}
                <ul className="season-titles">
                  {a.titles.map(t => (
                    <li key={t.title}>
                      <span className="season-icon">{t.icon}</span>
                      <div>
                        <strong>{t.title}</strong>
                        <span>{t.sub}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
