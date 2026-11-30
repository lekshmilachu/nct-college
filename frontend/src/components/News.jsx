
function News() {
  const newsItems = [
    {
      date: "15 NOV 2026",
      category: "CAMPUS EVENT",
      title: "Annual Technology & Innovation Fest",
      description: "A celebration of creativity, technology and student innovation."
    },
    {
      date: "08 NOV 2026",
      category: "WORKSHOP",
      title: "Emerging Technologies Workshop",
      description: "An opportunity to explore new ideas and practical technology skills."
    },
    {
      date: "01 NOV 2026",
      category: "STUDENT LIFE",
      title: "Inter-College Cultural Celebration",
      description: "Celebrating student talent, teamwork and campus culture."
    }
  ]

  return (
    <section className="news" id="news">
      <div className="news-heading">
        <div>
          <p className="section-label">WHAT'S HAPPENING AT NCT</p>
          <h2>News & <span>Events</span></h2>
          <p>Stay connected with the latest campus activities and updates.</p>
        </div>
        <a href="#contact" className="news-link">Get in Touch →</a>
      </div>

      <div className="news-grid">
        {newsItems.map((item, index) => (
          <article className="news-card" key={index}>
            <p className="news-date">{item.date}</p>
            <p className="news-category">{item.category}</p>
            <h3>{item.title}</h3>
            <p className="news-description">{item.description}</p>
            <a href="#contact">Learn More →</a>
          </article>
        ))}
      </div>

      <p className="news-note">
        Sample events and dates for demonstration purposes.
      </p>
    </section>
  )
}

export default News
