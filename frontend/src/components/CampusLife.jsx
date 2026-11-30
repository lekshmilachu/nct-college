
function CampusLife() {
  const activities = [
    {
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800",
      title: "Student Community",
      category: "CAMPUS CULTURE"
    },
    {
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800",
      title: "Academic Events",
      category: "LEARNING & EVENTS"
    },
    {
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800",
      title: "Clubs & Activities",
      category: "STUDENT LIFE"
    }
  ]

  return (
    <section className="campus" id="campus">
      <div className="campus-heading">
        <p className="section-label">LIFE AT NCT</p>
        <h2>More Than a Classroom. <span>A Community.</span></h2>
        <p>Discover experiences, friendships and opportunities beyond academics.</p>
      </div>

      <div className="campus-grid">
        {activities.map((activity, index) => (
          <div className="campus-card" key={index}>
            <div className="campus-image">
              <img src={activity.image} alt={activity.title} />
            </div>
            <div className="campus-card-content">
              <p>{activity.category}</p>
              <h3>{activity.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CampusLife
