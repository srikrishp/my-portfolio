import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo">
        Sruthi Puppala<span>.</span>
      </a>

      <div className="navbar-links">
        <a href="/">Home</a>
        <a href="/#about">About</a>
        <a href="/#experience">Experience</a>
        <a href="/projects">Projects</a>
        <a href="/research">Research</a>
        <a href="/#contact" className="contact-link">
          Let's Connect
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
