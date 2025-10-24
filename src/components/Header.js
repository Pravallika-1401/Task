import React from "react";
import "../styles/Header.css";
import logo from "../assets/logo.png"; 
import emailIcon from "../assets/email.png"; 
import phoneIcon from "../assets/phone.png"; 

export default function Header() {
  return (
    <header className="hb-header" role="banner">
      <div className="hb-topbar">
        {/* === LOGO LEFT === */}
        <div className="hb-left">
          <img src={logo} alt="HeyBuildEX Logo" className="hb-logo" />
        </div>

        {/* === CONTACT INFO RIGHT === */}
        <div className="hb-right">
          <div className="hb-contact-item">
            <img src={emailIcon} alt="Email Icon" className="hb-icon" />
            <div className="hb-contact-text">
              <span className="hb-contact-label">Email us now:</span>
              <a href="mailto:support@heybuildex.com" className="hb-contact-link">
                support@heybuildex.com
              </a>
            </div>
          </div>

          <div className="hb-contact-item">
            <img src={phoneIcon} alt="Phone Icon" className="hb-icon" />
            <div className="hb-contact-text">
              <span className="hb-contact-label">Call us now:</span>
              <a href="tel:+919885533221" className="hb-contact-link">
                +91 98855 33221
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
