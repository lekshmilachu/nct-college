
function Programs() {
  const programs = [
    {
      number: "01",
      title: "Computer Science & Engineering",
      description: "Explore software development, algorithms, computing and modern technologies.",
      category: "ENGINEERING"
    },
    {
      number: "02",
      title: "Artificial Intelligence & Data Science",
      description: "Learn intelligent systems, machine learning, data analytics and AI.",
      category: "EMERGING TECHNOLOGY"
    },
    {
      number: "03",
      title: "Electronics & Communication",
      description: "Discover electronics, communication systems and embedded technologies.",
      category: "ENGINEERING"
    },
    {
      number: "04",
      title: "Mechanical Engineering",
      description: "Understand design, manufacturing, automation and mechanical systems.",
      category: "ENGINEERING"
    },
    {
      number: "05",
      title: "Information Technology",
      description: "Build skills in information systems, networks and software technologies.",
      category: "TECHNOLOGY"
    },
    {
      number: "06",
      title: "Business Administration",
      description: "Develop leadership, business management and entrepreneurial skills.",
      category: "MANAGEMENT"
    }
  ]

  return (
    <section className="programs" id="programs">

      <div className="programs-heading">
        <div>
          <p className="section-label">ACADEMIC EXCELLENCE</p>
          <h2>Explore Our <span>Programs</span></h2>
          <p>Discover academic pathways designed for your future.</p>
        </div>

        <a href="#admissions" className="programs-link">
          Explore Admissions →
        </a>
      </div>

      <div className="programs-grid">

        {programs.map((program) => (
          <div className="program-card" key={program.number}>

            <span className="program-number">{program.number}</span>

            <p className="program-category">{program.category}</p>

            <h3>{program.title}</h3>

            <p className="program-description">
              {program.description}
            </p>

            <a href="#admissions" className="program-arrow">
              Explore Program →
            </a>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Programs
