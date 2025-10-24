import React from "react";
import "./AboutUs.css";
import aboutBg from "../assets/Aboutus-bg.png"; 
import heroImg from "../assets/Aboutus-hero.png"; 
import ceoImg from "../assets/chaitanya.jpg";
import cooImg from "../assets/srinivas.png";
import { FaBuilding, FaBolt, FaRupeeSign, FaClock } from "react-icons/fa";

const AboutUs = () => {
  return (
    <div className="aboutus-container">
      {/* ---------- TOP BANNER ---------- */}
      <section
        className="aboutus-banner"
        style={{ backgroundImage: `url(${aboutBg})` }}
      >
        <h1>About Us</h1>
      </section>

      {/* ---------- HERO SECTION ---------- */}
      <section className="aboutus-hero">
        <div className="hero-content">
          <div className="hero-left">
            <img src={heroImg} alt="Construction" />
          </div>
          <div className="hero-right">
            <h3>WELCOME TO</h3>
            <h1>
              HeyBuild<span>EX</span>
            </h1>
            <p>
              Your trusted partner for all things construction. Whether you're
              building a dream home, commercial complex, or major infrastructure,
              we make your journey efficient and cost-effective.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- WHAT IS HEYBUILDEX ---------- */}
      <section className="aboutus-section">
        <h2>
          What is <span>HeyBuildEX</span>
        </h2>
        <p>
          HeyBuildEX is your one-stop online platform connecting builders,
          contractors, and developers with high-quality construction materials
          and rental equipment.
        </p>
        <p>
          From cement, steel, and infra equipment to heavy machinery rentals, we’ve
          got everything you need to build smarter and faster.
        </p>
      </section>

      {/* ---------- WHY CHOOSE US ---------- */}
      <section className="aboutus-why">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          <div className="why-card">
            <FaBuilding className="why-icon" />
            <h3>Variety & Quality</h3>
            <p>Best brands & materials in one place.</p>
          </div>
          <div className="why-card">
            <FaBolt className="why-icon" />
            <h3>Convenience</h3>
            <p>Compare, order & manage online easily.</p>
          </div>
          <div className="why-card">
            <FaRupeeSign className="why-icon" />
            <h3>Competitive Prices</h3>
            <p>Unbeatable rates for maximum value.</p>
          </div>
          <div className="why-card">
            <FaClock className="why-icon" />
            <h3>Timely Delivery</h3>
            <p>Stay on schedule & on budget.</p>
          </div>
        </div>
      </section>

      {/* ---------- TEAM SECTION ---------- */}
      <section className="aboutus-team">
        <h2>Who is Behind HeyBuildEX</h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-card-inner">
              <img src={ceoImg} alt="Chaitanya Varma" />
              <h3>Chaitanya Varma</h3>
              <p>Co-Founder & CEO</p>
            </div>
          </div>
          <div className="team-card">
            <div className="team-card-inner">
              <img src={cooImg} alt="Srinivas Satapathi" />
              <h3>Srinivas Satapathi</h3>
              <p>Co-Founder & COO</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MISSION SECTION ---------- */}
      <section className="aboutus-mission">
        <h2>Our Mission</h2>
        <p>
          To simplify construction by providing a transparent, efficient, and
          cost-effective platform for materials and machinery—helping you save
          time, reduce costs, and build successfully.
        </p>
      </section>
    </div>
  );
};

export default AboutUs;
