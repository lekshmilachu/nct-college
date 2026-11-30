
function Testimonials() {
  const testimonials = [
    {
      quote: "The learning environment encourages me to explore new technologies and develop practical skills.",
      name: "Aarav Menon",
      course: "Computer Science & Engineering",
      initials: "AM"
    },
    {
      quote: "The campus activities and collaborative projects have helped me become more confident.",
      name: "Ananya Nair",
      course: "Artificial Intelligence & Data Science",
      initials: "AN"
    },
    {
      quote: "The faculty support and hands-on learning approach make every day an opportunity to grow.",
      name: "Rohan Kumar",
      course: "Electronics & Communication",
      initials: "RK"
    }
  ]

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-heading">
        <p className="section-label">STUDENT EXPERIENCES</p>
        <h2>Stories That <span>Inspire.</span></h2>
        <p>Discover what students say about their learning journey.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-quote">"{item.quote}"</p>

            <div className="testimonial-person">
              <div className="testimonial-avatar">{item.initials}</div>
              <div>
                <h3>{item.name}</h3>
                <p>{item.course}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="testimonials-note">
        Fictional names and sample testimonials for demonstration purposes.
      </p>
    </section>
  )
}

export default Testimonials
