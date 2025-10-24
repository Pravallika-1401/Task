import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MSRoundPipe.css";
import msRoundPipeImage from "../../../assets/bnr-1.jpg";

// Brand logos
import vizagLogo from "../../../assets/vizag_steel.png";
import tataLogo from "../../../assets/tata.png";
import apolloLogo from "../../../assets/apollo.png";
import suryaLogo from "../../../assets/surya.png";
import jindalLogo from "../../../assets/jindal.png";

const brands = [vizagLogo, tataLogo, apolloLogo, suryaLogo, jindalLogo];

const MSRoundPipe = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `MS Round Pipes are cylindrical pipes made from low-carbon mild steel. Available in seamless and welded variants, these pipes are easy to fabricate, weld, and install. With excellent tensile strength and corrosion resistance, MS round pipes are widely used in plumbing, water supply, fire fighting systems, scaffolding, fencing, and general engineering.

Applications:
• Construction and infrastructure projects
• Plumbing and water supply lines
• Fire fighting and HVAC systems
• Structural frameworks and handrails
• Industrial machinery and fabrication

Specifications:
• Outer Diameter: 10 mm to 610 mm
• Thickness: 1.5 mm to 17.5 mm
• Length: Standard and custom lengths available
• Grades: IS 1239, IS 3589, ASTM A53, A106
• Finishes: Black, galvanized, seamless, and welded`,

    features: `Extensive Inventory: Wide range of sizes and grades in stock for immediate dispatch.
Competitive MS Round Pipe Price: Transparent price per kg with bulk order discounts.
Quality Assurance: Sourced from reputed mills, meeting IS and ASTM standards.
Prompt Delivery: Fast and reliable logistics for on-time project completion.
Expert Support: Professional guidance to help you select the right pipe for your needs.`,

    faqs: `Q: What sizes and thicknesses of MS Round Pipes do you supply?
We supply MS round pipes from 10 mm to 610 mm in diameter and 1.5 mm to 17.5 mm in thickness.

Q: Are your MS Round Pipes suitable for plumbing and structural applications?
Yes, our pipes meet IS and ASTM standards, making them ideal for both plumbing and structural uses.

Q: Can I order MS Round Pipes in bulk for my project?
Absolutely! We specialize in bulk supply for contractors, builders, and industrial buyers.

Q: Do you provide test certificates with your MS Round Pipes?
Yes, all our pipes come with mill test certificates for quality assurance.

Q: How do I get the latest MS Round Pipe price per kg?
Request a quote online or contact our sales team for the most competitive and up-to-date pricing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="msroundpipe-header">
        <div className="msroundpipe-header-content">
          <h1>MS Round Pipe</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS Round Pipe</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="msroundpipe-main-container">
        {/* Sidebar */}
        <aside className="msroundpipe-sidebar msroundpipe-box">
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
        <div className="msroundpipe-content">
          <div className="msroundpipe-box">
            {/* Hero */}
            <div className="msroundpipe-hero hero-reversed">
              <div className="hero-image">
                <img src={msRoundPipeImage} alt="MS Round Pipe" />
              </div>
              <div className="hero-text">
                <p>
                  Looking for a reliable MS Round Pipe supplier for your construction, plumbing, or industrial project? HeyBuildEx delivers a comprehensive range of Mild Steel (MS) Round Pipes in various sizes, thicknesses, and grades, all sourced from top manufacturers. Our MS round pipes are known for their strength, durability, and versatility, making them ideal for a wide range of structural and engineering applications.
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

export default MSRoundPipe;
