import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MsChannel.css";
import msChannelImage from "../../../assets/ms-channel.jpg";

// Brand logos
import vizagLogo from "../../../assets/vizag_steel.png";
import sailLogo from "../../../assets/sail.png";
import rollingLogo from "../../../assets/rolling.png"; 

const brands = [vizagLogo, sailLogo, rollingLogo];

const MSChannel = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `Mild Steel Channels (MS Channels), also known as C Channels or ISMC, are essential structural steel components recognized for their C-shaped cross-section. They provide robust support in frameworks, beams, columns, and bracing systems across residential, commercial, and industrial projects. Their versatility makes them ideal for use in construction, fabrication, machinery, and infrastructure development.

Applications:
• Structural Support: Used in frameworks, columns, and beams
• Construction: Integral in building bracing systems and infrastructure
• Fabrication: Ideal for machinery frames and equipment bases
• Industrial Projects: Used in warehouses, factories, and sheds

Specifications:
• Available Sizes: ISMC 75, 100, 125, 150, 200, 250, 300, 400
• Web Heights: 75mm to 400mm
• Standards: Conforms to ISI specifications for quality and durability
• Material: High-quality Mild Steel (MS)`,

    features: `Wide Inventory: All popular ISMC sizes and weights available for immediate dispatch.
Quality Assurance: Sourced from reputed mills for consistent quality and performance.
Competitive Pricing: Get the best MS Channel price per kg, with transparent quotes.
Timely Delivery: Fast, reliable supply chain for on-time project completion.
Expert Support: Our team helps you select the right MS Channel for your needs.`,

    faqs: `Q: What is the standard length of an MS Channel?
Most MS Channels are supplied in standard lengths of 6 or 12 meters, but custom lengths are available on request.

Q: Can I order MS Channels in bulk for my project?
Yes! HeyBuildEx specializes in bulk supply for contractors, builders, and fabricators.

Q: Do you provide test certificates for the supplied MS Channels?
Absolutely. All our MS Channels come with mill test certificates ensuring quality and compliance.

Q: How do I get the latest MS Channel price per kg?
Simply request a quote online or contact our sales team for the most competitive and updated pricing.

Q: Are HeyBuildEx MS Channels suitable for heavy-duty applications?
Yes, our channels meet IS:2062 standards and are ideal for heavy structural and industrial uses.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="tmt-header">
        <div className="tmt-header-content">
          <h1>MS Channel</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS Channel</span>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <section className="tmt-main-container">
        {/* Content */}
        <div className="tmt-content order-1">
          <div className="tmt-box">
            {/* Hero Section */}
            <div className="tmt-hero">
              <div className="hero-image">
                <img src={msChannelImage} alt="MS Channel" />
              </div>
              <div className="hero-text">
                <p>
                  MS Channel, also known as C-Channel or ISMC (Indian Standard Medium Channel), is widely used in construction and structural applications.
                  It provides excellent load-bearing support and is commonly used in building frames, machinery, and heavy equipment.
                  MS Channels have a C-shaped cross-section with two parallel flanges connected by a web.
                  They are ideal for frames requiring rigidity and durability.
                  Available in various sizes and thicknesses for different structural requirements.
                </p>
              </div>
            </div>

            {/* Brands Available */}
            <h2>Brands Available</h2>
            <div className="brands">
              {brands.map((logo, index) => (
                <div className="brand" key={index}>
                  <img src={logo} alt={`Brand ${index + 1}`} />
                </div>
              ))}
            </div>

            {/* Tabs Section */}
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
                      <span key={idx}>
                        • {line}
                        <br />
                      </span>
                    ))}
                  </p>
                )}
                {activeTab === "faqs" && (
                  <p>
                    {sectionsContent.faqs.split("\n").map((line, idx) => (
                      <span key={idx}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </div>

            {/* Request Quote Form */}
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

        {/* Sidebar */}
        <aside className="tmt-sidebar order-2">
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
      </section>
    </div>
  );
};

export default MSChannel;
