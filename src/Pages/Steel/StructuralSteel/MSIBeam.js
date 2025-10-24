import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MSIBeam.css";
import msIbeamImage from "../../../assets/i-beam.jpg"; 

// Brand logos
import vizagLogo from "../../../assets/vizag_steel.png";
import sailLogo from "../../../assets/sail.png";
import rollingLogo from "../../../assets/rolling.png";

const brands = [vizagLogo, sailLogo, rollingLogo];

const MSIBeam = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `I Beams are steel sections with an “I” or “H” shaped cross-section, featuring wide flanges and a central web. This design provides excellent load-bearing capacity and resistance to bending, making I Beams essential for supporting floors, roofs, bridges, columns, and other structural frameworks. Manufactured to IS 2062, ASTM A36, A992, and A572 standards, our I Beams deliver consistent performance and reliability.

Applications:
• Building construction (residential, commercial, industrial)
• Bridge and flyover structures
• Warehouse and factory frameworks
• Heavy equipment and machinery supports

Specifications:
• Depth: 100 mm to 600 mm
• Flange Width: 50 mm to 250 mm
• Grades: IS 2062, ASTM A36, A572, A992
• Length: Custom lengths and sizes available on request`,

    features: `Extensive Inventory: Wide range of sizes and grades for immediate supply.
Competitive I Beam Price: Transparent MS I Beam price per kg or ton, with bulk order discounts.
Quality Assurance: Sourced from leading mills, meeting national and international standards.
Prompt Delivery: Reliable logistics for on-time project completion.
Expert Support: Professional guidance to select the right I Beam for your application.`,

    faqs: `Q: What sizes and grades of I Beams do you supply?
We offer I Beams from 100 mm to 600 mm depth, in IS 2062, ASTM A36, A572, and A992 grades.

Q: Are your I Beams suitable for heavy-duty structural applications?
Yes, our I Beams meet stringent standards and are ideal for demanding construction and industrial uses.

Q: Can I order I Beams in bulk for my project?
Absolutely! We specialize in bulk supply for contractors, builders, and fabricators.

Q: Do you provide test certificates with your I Beams?
Yes, all I Beams are supplied with mill test certificates for quality assurance.

Q: How do I get the latest I Beam price per kg or ton?
Request a quote online or contact our sales team for the most competitive and up-to-date pricing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="msibeam-header">
        <div className="msibeam-header-content">
          <h1>MS I Beam</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS I Beam</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="msibeam-main-container">
        {/* Sidebar */}
        <aside className="msibeam-sidebar msibeam-box">
          <h3>Construction Steel</h3>
          <ul>
            <li><Link to="/steel/construction/tmt-bars">TMT Bars</Link></li>
            <li><Link to="/steel/construction/binding-wire">Binding Wire</Link></li>
          </ul>

          <h3>Structural Steel</h3>
          <ul>
            <li><Link to="/steel/structural/ms-angle">MS Angle</Link></li>
            <li><Link to="/steel/structural/ms-channel">MS Channel</Link></li>
            <li><Link to="/steel/structural/ms-plate">MS Plate</Link></li>
            <li><Link to="/steel/structural/ms-flat">MS Flat</Link></li>
            <li><Link to="/steel/structural/ms-i-beam">MS I Beam</Link></li>
            <li><Link to="/steel/structural/ms-round-rod">MS Round Rod</Link></li>
            <li><Link to="/steel/structural/ms-round-pipe">MS Round Pipe</Link></li>
            <li><Link to="/steel/structural/ms-square-pipe">MS Square Pipe</Link></li>
            <li><Link to="/steel/structural/ms-rectangular-pipe">MS Rectangular Pipe</Link></li>
            <li><Link to="/steel/structural/ms-chequered-plate">MS Chequered Plate</Link></li>
            <li><Link to="/steel/structural/roofing-sheet">Roofing Sheet</Link></li>
          </ul>

          <h3>Cement Brands</h3>
          <ul>
            <li><Link to="/cement/ultratech">Ultratech Cement</Link></li>
            <li><Link to="/cement/maha">Maha Cement</Link></li>
            <li><Link to="/cement/ramco">Ramco Cement</Link></li>
            <li><Link to="/cement/sagar">Sagar Cement</Link></li>
          </ul>
        </aside>

        {/* Main Content */}
        <div className="msibeam-content">
          <div className="msibeam-box">
            {/* Hero Section */}
            <div className="msibeam-hero hero-reversed">
              <div className="hero-image">
                <img src={msIbeamImage} alt="MS I Beam" />
              </div>
              <div className="hero-text">
                <p>
                  Looking for a trusted I Beam supplier for your construction or industrial project? At HeyBuildEx, we supply a comprehensive range of structural steel I Beams (also known as MS Beams or Universal Beams), sourced from the most reputable mills in India. Our I Beams are engineered for superior strength, stability, and durability, making them ideal for a wide variety of structural applications.
                </p>
              </div>
            </div>

            {/* Brands */}
            <h2>Brands Available</h2>
            <div className="brands">
              {brands.map((logo, index) => (
                <div className="brand" key={index}>
                  <img src={logo} alt={`Brand ${index + 1}`} />
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="sections-tabs-container">
              <div className="sections-tabs">
                <div
                  className={`tab ${activeTab === "description" ? "active" : ""}`}
                  onClick={() => setActiveTab("description")}
                >
                  Description
                </div>
                <div
                  className={`tab ${activeTab === "features" ? "active" : ""}`}
                  onClick={() => setActiveTab("features")}
                >
                  Features
                </div>
                <div
                  className={`tab ${activeTab === "faqs" ? "active" : ""}`}
                  onClick={() => setActiveTab("faqs")}
                >
                  FAQs
                </div>
              </div>

              <div className="sections-content">
                {activeTab === "description" && <p>{sectionsContent.description}</p>}
                {activeTab === "features" && (
                  <p>
                    {sectionsContent.features.split("\n").map((line, idx) => (
                      <span key={idx}>• {line}<br /></span>
                    ))}
                  </p>
                )}
                {activeTab === "faqs" && (
                  <p>
                    {sectionsContent.faqs.split("\n").map((line, idx) => (
                      <span key={idx}>{line}<br /></span>
                    ))}
                  </p>
                )}
              </div>
            </div>

            {/* Quote Form */}
            <section className="request-quote">
              <h2>Request a Free Quotation</h2>
              <form className="quote-form">
                <div className="form-row">
                  <input type="text" placeholder="Name" required />
                  <input type="tel" placeholder="Phone" required />
                </div>

                <select required>
                  <option value="">Select Material or Service</option>
                  <option value="construction-steel">Construction Steel</option>
                  <option value="structural-steel">Structural Steel</option>
                  <option value="rmc">RMC</option>
                  <option value="cement">Cement</option>
                  <option value="infra-equipment">Infra Equipment</option>
                  <option value="safety">Safety</option>
                </select>

                <textarea placeholder="Message" rows="5" required></textarea>

                <button type="submit">Submit Request</button>
              </form>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MSIBeam;
