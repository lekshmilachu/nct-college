
function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=1000"
          alt="University students studying together"
        />
      </div>

      <div className="about-content">

        <p className="section-label">ABOUT OUR INSTITUTION</p>

        <h2>
          Empowering Minds.
          <br />
          <span>Creating Futures.</span>
        </h2>

        <p>
          Nexora College of Technology is a modern educational
          institution designed to inspire innovation, encourage
          creativity and prepare students for the opportunities
          of tomorrow.
        </p>

        <p>
          Through quality education, practical learning and
          industry-oriented programs, we aim to help every
          student discover their potential.
        </p>

        <a href="#programs" className="about-btn">
          Discover More →
        </a>

      </div>

    </section>
  )
}

export default About
