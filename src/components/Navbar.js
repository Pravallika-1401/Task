// Navbar.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSteelOpen, setIsSteelOpen] = useState(false);
  const [isCementOpen, setIsCementOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false); 

  return (
    <nav className="hb-navbar">
      <div className="hb-navbar-container">
        <div className="hb-menu-icon" onClick={toggleMenu}>
          <div className={menuOpen ? "bar bar1 open" : "bar bar1"}></div>
          <div className={menuOpen ? "bar bar2 open" : "bar bar2"}></div>
          <div className={menuOpen ? "bar bar3 open" : "bar bar3"}></div>
        </div>

        <ul className={`hb-nav-links ${menuOpen ? "active" : ""}`}>
          {/*Close Button*/}
          <span className="hb-close-btn" onClick={closeMenu}>&times;</span>

          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about-us" onClick={closeMenu}>About Us</Link></li>

          {/* Steel Dropdown */}
          <li
            className={`dropdown ${isSteelOpen ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 992 && setIsSteelOpen(true)}
            onMouseLeave={() => window.innerWidth > 992 && setIsSteelOpen(false)}
          >
            <span
              className="menu-steel"
              onClick={(e) => {
                if (window.innerWidth <= 992) {
                  e.preventDefault();
                  setIsSteelOpen(!isSteelOpen);
                }
              }}
            >
              Steel ▾
            </span>
            {isSteelOpen && (
              <div className="dropdown-content">
                <div className="dropdown-column">
                  <h4>Construction Steel</h4>
                  <Link to="/steel/construction/Tmt-bars" onClick={closeMenu}>TMT Bars</Link>
                  <Link to="/steel/construction/BindingWire" onClick={closeMenu}>Binding Wire</Link>
                </div>
                <div className="dropdown-column">
                  <h4>Structural Steel</h4>
                  <Link to="/steel/structural/ms-channel" onClick={closeMenu}>MS Channel</Link>
                  <Link to="/steel/structural/ms-plate" onClick={closeMenu}>MS Plate</Link>
                  <Link to="/steel/structural/ms-angle" onClick={closeMenu}>MS Angle</Link>
                  <Link to="/steel/structural/ms-flat" onClick={closeMenu}>MS Flat</Link>
                  <Link to="/steel/structural/ms-i-beam" onClick={closeMenu}>MS I Beam</Link>
                  <Link to="/steel/structural/ms-round-rod" onClick={closeMenu}>MS Round Rod</Link>
                  <Link to="/steel/structural/ms-round-pipe" onClick={closeMenu}>MS Round Pipe</Link>
                  <Link to="/steel/structural/ms-square-pipe" onClick={closeMenu}>MS Square Pipe</Link>
                  <Link to="/steel/structural/ms-rectangular-pipe" onClick={closeMenu}>MS Rectangular Pipe</Link>
                  <Link to="/steel/structural/ms-chequered-plate" onClick={closeMenu}>MS Chequered Plate</Link>
                  <Link to="/steel/structural/roofing-sheet" onClick={closeMenu}>Roofing Sheet</Link>
                </div>
              </div>
            )}
          </li>

          {/* Cement Dropdown */}
          <li
            className={`dropdown ${isCementOpen ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 992 && setIsCementOpen(true)}
            onMouseLeave={() => window.innerWidth > 992 && setIsCementOpen(false)}
          >
            <span
              className="menu-cement"
              onClick={(e) => {
                if (window.innerWidth <= 992) {
                  e.preventDefault();
                  setIsCementOpen(!isCementOpen);
                }
              }}
            >
              Cement ▾
            </span>
            {isCementOpen && (
              <div className="dropdown-content">
                <div className="dropdown-column">
                  <h4>Cement Brands</h4>
                  <Link to="/cement/ultratech" onClick={closeMenu}>Ultratech Cement</Link>
                  <Link to="/cement/maha" onClick={closeMenu}>Maha Cement</Link>
                  <Link to="/cement/ramco" onClick={closeMenu}>Ramco Cement</Link>
                  <Link to="/cement/sagar" onClick={closeMenu}>Sagar Cement</Link>
                </div>
              </div>
            )}
          </li>

          <li><Link to="/rmc" onClick={closeMenu}>RMC</Link></li>
          <li><Link to="/infra-rentals" onClick={closeMenu}>Infra Rentals</Link></li>
          <li><Link to="/safety" onClick={closeMenu}>Safety</Link></li>
          <li><Link to="/blog" onClick={closeMenu}>Blog</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
