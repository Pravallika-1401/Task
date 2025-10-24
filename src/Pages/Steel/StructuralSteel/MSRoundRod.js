import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MSRoundRod.css";
import msRoundRodImage from "../../../assets/msroundrod.png"; 

// Brand logos
import vizagLogo from "../../../assets/vizag_steel.png";
import rollingLogo from "../../../assets/rolling.png";

const brands = [vizagLogo, rollingLogo];

const MSRoundRod = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `MS Round Rods, also known as MS Round Bars, are cylindrical steel bars made from low-carbon mild steel. They are widely used in construction, engineering, manufacturing, and fabrication due to their excellent weldability, machinability, and tensile strength. MS round rods are essential for reinforcing concrete, making fasteners, shafts, supports, and various machine components.

Applications:
• Construction of buildings, bridges, and infrastructure
• Fabrication of machinery parts, shafts, and fasteners
• Manufacturing of grills, gates, and railings
• Engineering and automotive components

Specifications:
• Available Diameters: 10 mm to 125 mm
• Length: Custom lengths available as per project requirements
• Grades: IS 2062 Grade A, EN8, EN8D, EN9, EN16 (on request)
• Tolerances: Strict rolling and ovality tolerances for dimensional accuracy`,

    features: `Wide Range: Extensive inventory of sizes and grades for immediate supply.
Competitive MS Round Rod Price: Best price per kg with transparent quotes and bulk order discounts.
Quality Assurance: Sourced from reputed mills, meeting IS 2062 and international standards.
Prompt Delivery: Reliable logistics for on-time project completion.
Expert Guidance: Professional support to help you select the right MS round rod.`,

    faqs: `Q: What sizes of MS Round Rods do you supply?
We supply MS round rods from 10 mm to 125 mm in diameter, with custom lengths available.

Q: Are your MS Round Rods suitable for heavy-duty applications?
Yes, our rods conform to IS 2062 and are ideal for demanding structural and engineering uses.

Q: Can I order MS Round Rods in bulk for my project?
Absolutely! We specialize in bulk supply for contractors, builders, and fabricators.

Q: Do you provide test certificates with your MS Round Rods?
Yes, all our products come with mill test certificates for quality assurance.

Q: How do I get the latest MS Round Rod price per kg?
Request a quote online or contact our sales team for the most competitive and up-to-date pricing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="msroundrod-header">
        <div className="msroundrod-header-content">
          <h1>MS Round Rod</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS Round Rod</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="msroundrod-main-container">
        {/* Sidebar */}
        <aside className="msroundrod-sidebar msroundrod-box">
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
        <div className="msroundrod-content">
          <div className="msroundrod-box">
            {/* Hero */}
            <div className="msroundrod-hero hero-reversed">
              <div className="hero-image">
                <img src={msRoundRodImage} alt="MS Round Rod" />
              </div>
              <div className="hero-text">
                <p>
                  Are you searching for a trusted MS Round Rod supplier for your construction, fabrication, or industrial needs? At HeyBuildEx, we supply premium Mild Steel (MS) Round Rods in a wide range of sizes and grades, ensuring you get the right product for every application. Our MS round rods are sourced from top manufacturers and conform to IS 2062 standards, guaranteeing strength, versatility, and durability for your projects.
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

export default MSRoundRod;
