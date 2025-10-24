import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MsFlat.css";
import msFlatImage from "../../../assets/MsFlat.png"; 

// Brand logos
import rollingLogo from "../../../assets/rolling.png";

const brands = [rollingLogo];

const MSFlat = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `MS Flats are rectangular-shaped steel bars known for their robust construction and excellent load-bearing capacity. Available in a variety of sizes and thicknesses, MS flats are widely used in construction, engineering, manufacturing, and infrastructure projects. Their flat, smooth surface makes them ideal for fabrication, frames, supports, grills, gates, and base plates.

Applications:
• Construction of buildings, bridges, and industrial sheds
• Fabrication of frames, racks, and structural supports
• Manufacturing of gates, grills, and railings
• Heavy machinery and equipment base plates

Specifications:
• Width: 25 mm to 300 mm
• Thickness: 4 mm to 16 mm
• Length: Custom lengths available as per project requirements
• Finish: Smooth surface for easy fabrication and assembly`,

    features: `Extensive Inventory: Wide range of sizes and thicknesses in stock for immediate supply.
Quality Assurance: Sourced from reputed mills, conforming to IS 2062 Grade A standards.
Best MS Flat Price: Competitive MS flat price per kg with transparent quotes and bulk order discounts.
Prompt Delivery: Fast and reliable logistics to keep your project on schedule.
Expert Guidance: Professional support to help you choose the right MS flat for your needs.`,

    faqs: `Q: What sizes and thicknesses of MS Flats do you supply?
We offer MS flats from 25 mm x 4 mm up to 300 mm x 16 mm, with custom lengths available.

Q: Are your MS Flats suitable for heavy-duty structural applications?
Yes, our MS flats conform to IS 2062 standards and are ideal for demanding structural and fabrication uses.

Q: Can I order MS Flats in bulk for my project?
Absolutely! We specialize in bulk supply for construction, fabrication, and industrial buyers.

Q: Do you provide test certificates with your MS Flats?
Yes, all our MS flats come with mill test certificates ensuring quality and compliance.

Q: How do I get the latest MS Flat price per kg?
Request a quote online or contact our sales team for the most competitive and up-to-date pricing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="msflat-header">
        <div className="msflat-header-content">
          <h1>MS Flat</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS Flat</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="msflat-main-container">
        {/* Sidebar */}
        <aside className="msflat-sidebar msflat-box">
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
        <div className="msflat-content">
          <div className="msflat-box">
            {/* Hero */}
            <div className="msflat-hero hero-reversed">
              <div className="hero-image">
                <img src={msFlatImage} alt="MS Flat" />
              </div>
              <div className="hero-text">
                <p>
                  Looking for a reliable MS Flat supplier for your next construction, fabrication, or industrial project? At HeyBuildEx, we supply a comprehensive range of Mild Steel Flats (MS Flats), ensuring quality, precision, and timely delivery for all your structural steel requirements. Our MS flats are sourced from leading steel mills and conform to IS 2062 standards, guaranteeing strength, durability, and versatility for every application.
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

export default MSFlat;
