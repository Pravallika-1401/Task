import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MsAngle.css";
import msAngleImage from "../../../assets/ms-angles.jpg";

// Brand logos
import vizagLogo from "../../../assets/vizag_steel.png";
import sailLogo from "../../../assets/sail.png";
import rollingLogo from "../../../assets/rolling.png";

const brands = [vizagLogo, sailLogo, rollingLogo];

const MSAngle = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `MS Angles are L-shaped structural steel sections known for their versatility and strength. Manufactured as per IS 2062 standards, MS angles are widely used in the construction of buildings, bridges, towers, frames, supports, and brackets. Their robust design and excellent mechanical properties make them ideal for both heavy-duty and general fabrication needs.

Applications:
• Construction: Used in buildings, bridges, and tower frameworks
• Fabrication: Ideal for general and heavy-duty structural fabrication
• Support Structures: Commonly used for frames, supports, and brackets
• Infrastructure: Utilized in warehouses, factories, and utility towers

Specifications:
• Available Sizes: From 19x19x3mm to 150x150x20mm
• Thickness Range: 3mm to 20mm
• Standard Lengths: 5.5 to 13 meters (custom lengths available)
• Standards: IS 2062 compliant with ISI and mill test certificates upon request`,

    features: `Extensive Inventory: All popular sizes and thicknesses available for immediate supply.
Competitive MS Angle Price: Get the best MS angle price per kg or ton, with transparent quotes and bulk discounts.
Quality Assurance: Sourced from reputed mills, ensuring compliance with IS 2062 and consistent mechanical properties.
Prompt Delivery: Fast, reliable supply chain to keep your project on track.
Expert Support: Our team helps you select the right angle for your application.`,

    faqs: `Q: What sizes and thicknesses of MS Angles do you supply?
We supply MS angles from 19x19x3mm to 150x150x20mm, with custom lengths available.

Q: Can I order MS Angles in bulk for my project?
Yes, we specialise in bulk supply for construction, fabrication, and industrial use.

Q: Do you provide test certificates with your MS Angles?
Absolutely. All our angles come with ISI and mill test certificates for quality assurance.

Q: How do I get the latest MS Angle price per kg or ton?
Request a quote online or contact our sales team for the most competitive, up-to-date pricing.

Q: Are HeyBuildEx MS Angles suitable for heavy-duty structural applications?
Yes, our MS angles meet IS 2062 standards and are ideal for demanding structural projects.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="msangle-header">
        <div className="msangle-header-content">
          <h1>MS Angle</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt; <span>Structural Steel</span> &gt; <span>MS Angle</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="msangle-main-container">
        {/* Sidebar */}
        <aside className="msangle-sidebar msangle-box">
          <h3>Construction Steel</h3>
          <ul>
            <li><Link to="/steel/construction/tmt-bars">TMT Bars</Link></li>
            <li><Link to="/steel/construction/binding-wire">Binding Wire</Link></li>
          </ul>

          <h3>Structural Steel</h3>
          <ul>
            <li><Link to="/steel/structural/ms-channel">MS Channel</Link></li>
            <li><Link to="/steel/structural/ms-plate">MS Plate</Link></li>
            <li><Link to="/steel/structural/ms-angle">MS Angle</Link></li>
            <li><Link to="/steel/structural/ms-flat">MS Flat</Link></li>
            <li><Link to="/steel/structural/ms-i-beam">MS I-Beam</Link></li>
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
        <div className="msangle-content">
          <div className="msangle-box">
            {/* Hero */}
            <div className="msangle-hero hero-reversed">
              <div className="hero-image">
                <img src={msAngleImage} alt="MS Angle" />
              </div>
              <div className="hero-text">
                <p>
                  Are you searching for a trusted MS Angle supplier for your construction or fabrication project? At HeyBuildEx, we supply a wide range of Mild Steel Angles (MS Angles), perfect for structural, engineering, and industrial applications. Our MS angles are sourced from leading steel mills, ensuring you receive only the best in terms of quality, durability, and performance.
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

export default MSAngle;
