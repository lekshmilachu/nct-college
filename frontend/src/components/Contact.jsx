
import { useState } from 'react'

function Contact() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.target

    const enquiry = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      program: form.program.value,
      message: form.message.value
    }

    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('https://nct-college-backend.onrender.com/api/enquiries/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(enquiry)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setMessage('Thank you! Your enquiry was submitted successfully.')
      form.reset()

    } catch (error) {
      setMessage(error.message || 'Unable to submit your enquiry.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className="contact" id="contact">
        <div className="contact-info">
          <p className="section-label">GET IN TOUCH</p>
          <h2>Let's Start a <span>Conversation.</span></h2>
          <p>
            Have questions about admissions, academic programs
            or campus life? We'd love to hear from you.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <h4>Email</h4>
              <p>admissions@nct-demo.edu</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>☎</span>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>⌖</span>
            <div>
              <h4>Location</h4>
              <p>Nexora College of Technology, India</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h3>Send Us an Enquiry</h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
            />

            <select name="program" defaultValue="" required>
              <option value="" disabled>Select a Program</option>
              <option>Computer Science & Engineering</option>
              <option>Artificial Intelligence & Data Science</option>
              <option>Electronics & Communication</option>
              <option>Mechanical Engineering</option>
              <option>Information Technology</option>
              <option>Business Administration</option>
            </select>

            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Enquiry →'}
            </button>
          </form>

          {message && (
            <p className="contact-note" role="status">
              {message}
            </p>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>NCT<span>.</span></h2>
            <p>NEXORA COLLEGE OF TECHNOLOGY</p>
            <p>Inspiring minds. Building tomorrow.</p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#programs">Academics</a>
            <a href="#campus">Campus Life</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#facilities">Facilities</a>
            <a href="#placements">Placements</a>
            <a href="#news">News & Events</a>
            <a href="#admissions">Admissions</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Nexora College of Technology. Demo website.</p>
          <p>Designed with purpose. Built for the future.</p>
        </div>
      </footer>
    </>
  )
}

export default Contact
