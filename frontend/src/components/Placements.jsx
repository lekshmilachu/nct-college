
function Placements() {
  const highlights = [
    {
      number: "150+",
      title: "Recruiting Partners",
      description: "Illustrative industry partner count"
    },
    {
      number: "₹8 LPA",
      title: "Highest Package",
      description: "Illustrative placement figure"
    },
    {
      number: "90%",
      title: "Placement Rate",
      description: "Illustrative placement figure"
    }
  ]

  return (
    <section className="placements" id="placements">
      <div className="placements-content">
        <p className="section-label">CAREER & OPPORTUNITIES</p>

        <h2>
          Your Future.
          <br />
          <span>Our Commitment.</span>
        </h2>

        <p className="placements-description">
          Build career-ready skills through practical learning,
          career guidance and opportunities to connect with industry.
        </p>

        <a href="#admissions" className="placements-btn">
          Start Your Journey →
        </a>
      </div>

      <div className="placements-highlights">
        {highlights.map((item, index) => (
          <div className="placement-card" key={index}>
            <h3>{item.number}</h3>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Placements

