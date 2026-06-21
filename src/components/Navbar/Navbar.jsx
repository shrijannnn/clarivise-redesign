import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Clarivise</h2>

      <div className="nav-links">
      <a href="#services">Services</a>
    <a href="#about">About</a>
    <a href="#testimonials">Testimonials</a>
    <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-btn">
  Consult Now
</a>
    </nav>
  );
}

export default Navbar;