import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Sruthi Puppala<span>.</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/#about">About</Link>
        <Link to="/#experience">Experience</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/research">Research</Link>
        <Link to="/#contact" className="contact-link">
          Let's Connect
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
