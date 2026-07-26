import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import {
  FaPlaneDeparture,
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { useState, useEffect } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className={scrolled ? "navbar active" : "navbar"}>
      <Link to="/" className="logo">
        <FaPlaneDeparture className="logo-icon" />
        Travel<span>Verse</span>
      </Link>

      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/destinations" onClick={() => setMenuOpen(false)}>
            Destinations
          </NavLink>
        </li>

        <li>
          <NavLink to="/packages" onClick={() => setMenuOpen(false)}>
            Packages
          </NavLink>
        </li>

        <li>
          <NavLink to="/gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </li>
      </ul>

      <div className="navbar-right">
       <div
  className="theme-toggle"
  onClick={() => {
    console.log("Clicked");
    alert("Clicked");
    setDarkMode(!darkMode);
  }}
>
  {darkMode ? <FaSun /> : <FaMoon />}
</div>
<input
  type="text"
  placeholder="Search Destination..."
  className="search-box"
/>
        <Link to="/booking">
          <button className="book-btn">
            Book Now
          </button>
        </Link>

        <div
          className="menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;