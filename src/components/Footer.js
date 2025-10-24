import React from "react";
import "../styles/Footer.css";

// Social icon images
import FacebookIcon from "../assets/facebook.png";
import InstagramIcon from "../assets/instagram.png";
import TwitterIcon from "../assets/twitter.png";
import LinkedinIcon from "../assets/linkedin.png";
import YoutubeIcon from "../assets/youtube.png";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Row: Name, Quick Links, Contact */}
      <div className="footer-top-row">
        <div className="footer-brand">
          <h2>HeyBuildEX</h2>
          <p>Simplifying Construction with End-to-End Material & Equipment Solutions.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/aboutus">About Us</a></li>
            <li><a href="/ourproducts">Products</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>#31-27-65, 2nd Floor, Vijaya Complex,<br/>
             Opposite Annapurna Theatre Kurmannapalem,<br/>
             Visakhapatnam, Andhra Pradesh, Pin - 530046
          </p>
          <p>+91 92814 46109</p>
          <p>support@heybuildex.com</p>
        </div>
      </div>

      {/* Second Row: Social Icons */}
      <div className="footer-social-row">
        <h3>Follow Us</h3>
        <div className="social-icons">
          <a href="https://www.facebook.com/heybuildex/"><img src={FacebookIcon} alt="Facebook" /></a>
          <a href="https://www.instagram.com/heybuildex/"><img src={InstagramIcon} alt="Instagram" /></a>
          <a href="https://x.com/heybuildex"><img src={TwitterIcon} alt="Twitter" /></a>
          <a href="https://www.linkedin.com/company/heybuildex/"><img src={LinkedinIcon} alt="LinkedIn" /></a>
          <a href="https://www.youtube.com/@Heybuildex "><img src={YoutubeIcon} alt="YouTube" /></a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© 2025 Kalight Global Pvt. Ltd. All rights reserved.</p>
        <a href="/privacy-policy">Privacy Policy</a>
      </div>
    </footer>
  );
};

export default Footer;
