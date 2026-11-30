
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        NCT<span>.</span>
        <small>NEXORA COLLEGE OF TECHNOLOGY</small>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#programs">Academics</a>
        <a href="#campus">Campus Life</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#admissions" className="apply-btn">
        Apply Now <span>→</span>
      </a>
    </nav>
  )
}

export default Navbar
