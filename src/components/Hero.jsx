export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-tag">Engineering Leader · AI Enthusiast · Golfer</div>
          <h1>
            Sunil <em>Ramaiah</em>
          </h1>
          <p className="hero-sub">
            20+ years building <strong>technology at scale</strong>, now leading
            engineering at <strong>PayPal</strong>. Off the clock, I'm chasing pins:
            2026 IAGA Hawk Golfer of the Year.
          </p>
          <div className="hero-cta">
            <a href="#experience" className="btn btn-primary">See my work</a>
            <a
              href="https://www.linkedin.com/in/sunilramaiah/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div className="hero-photo-wrap">
          <img src="main.jpg" alt="Sunil Ramaiah smiling outdoors in the mountains" className="hero-photo" />
          <a href="#golf" className="hero-badge">
            <span className="hero-badge-icon">🏆</span>
            <span>
              <strong>3 titles</strong>
              <small>2026 IAGA season</small>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
