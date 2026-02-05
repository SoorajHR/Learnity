import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";
import logo from "../../assets/logo.png";

import MenuOpenRoundedIcon from "@mui/icons-material/MenuOpenRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`container ${sticky ? "dark-nav" : ""}`}>
      <img src={logo} alt="logo" className="logo" />

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link
            to="hero"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="program"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
          >
            Program
          </Link>
        </li>
        <li>
          <Link
            to="about"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
          >
            About us
          </Link>
        </li>
        <li>
          <Link
            to="campus"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
          >
            Campus
          </Link>
        </li>
        <li>
          <Link
            to="testimonials"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
          >
            Testimonials
          </Link>
        </li>
        <li>
          <Link
            to="contact"
            smooth
            duration={500}
            offset={-80}
            className="btn"
            onClick={closeMenu}
          >
            Contact us
          </Link>
        </li>
      </ul>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen((p) => !p)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <CloseRoundedIcon /> : <MenuOpenRoundedIcon />}
      </button>
    </nav>
  );
};

export default Navbar;
