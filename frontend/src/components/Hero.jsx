
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-label">
          WELCOME TO NEXORA COLLEGE OF TECHNOLOGY
        </p>

        <h1>
          Shape Your Future.
          <br />
          Build Your <span>Legacy.</span>
        </h1>

        <p className="hero-description">
          Discover your potential, develop future-ready skills
          and become a leader in tomorrow's world.
        </p>

        <div className="hero-buttons">
          <a href="#programs" className="primary-btn">
            Explore Programs →
          </a>

          <a href="#about" className="secondary-btn">
            Discover NCT
          </a>
        </div>

      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200"
          alt="Modern college campus building"
        />
      </div>

    </section>
  )
}

export default Hero
