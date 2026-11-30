
function Facilities() {
  const facilities = [
    {
      icon: "📚",
      title: "Modern Library",
      description: "A learning space with academic resources, digital collections and study areas."
    },
    {
      icon: "💻",
      title: "Advanced Computer Labs",
      description: "Technology-enabled labs for programming, research and practical learning."
    },
    {
      icon: "🔬",
      title: "Innovation Centre",
      description: "A collaborative environment for experimentation, creativity and new ideas."
    },
    {
      icon: "⚽",
      title: "Sports & Recreation",
      description: "Spaces that encourage fitness, teamwork and an active campus experience."
    }
  ]

  return (
    <section className="facilities" id="facilities">
      <div className="facilities-heading">
        <p className="section-label">CAMPUS INFRASTRUCTURE</p>
        <h2>Facilities That Inspire <span>Excellence.</span></h2>
        <p>Explore spaces designed to support learning, creativity and growth.</p>
      </div>

      <div className="facilities-grid">
        {facilities.map((facility, index) => (
          <div className="facility-card" key={index}>
            <div className="facility-icon">{facility.icon}</div>
            <h3>{facility.title}</h3>
            <p>{facility.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Facilities
