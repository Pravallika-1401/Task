import React from "react";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact-page">
      {/* ---------- Hero Section ---------- */}
      <div className="contact-hero">
        <div className="overlay">
          <h1>Contact Us</h1>
        </div>
      </div>

      {/* ---------- Contact Info Cards ---------- */}
      <div className="contact-cards">
        <div className="contact-card">
          <FaPhoneAlt className="contact-icon" />
          <h3>Call Us</h3>
          <p>+91 92814 46109</p>
        </div>

        <div className="contact-card">
          <FaEnvelope className="contact-icon" />
          <h3>Email</h3>
          <p>support@heybuildex.com</p>
        </div>

        <div className="contact-card">
          <FaMapMarkerAlt className="contact-icon" />
          <h3>Our Location</h3>
          <p>
            #31-27-65, 2nd Floor, Vijaya Complex, Opposite Annapurna Theatre,
            Kurmannapalem, Visakhapatnam, Andhra Pradesh, Pin-530046
          </p>
        </div>
      </div>

      {/* ---------- Quotation Form ---------- */}
      <div className="quotation-section">
        <h2>Request a Free Quotation</h2>
        <form className="quotation-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input type="text" placeholder="Enter your phone number" required />
          </div>

          <div className="form-group">
            <label>Material or Service</label>
            <input type="text" placeholder="Enter material or service" />
          </div>

          <div className="form-group full">
            <label>Message</label>
            <textarea rows="4" placeholder="Enter your message"></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
