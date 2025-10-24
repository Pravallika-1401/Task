import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MSChequeredPlate.css";
import msChequeredPlateImage from "../../../assets/MSchequeredplate.png";

// Brand logos
import sailLogo from "../../../assets/sail.png";
import jswLogo from "../../../assets/jsw.png";

const brands = [sailLogo, jswLogo];

const MSChequeredPlate = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `MS Chequered Plates are mild steel sheets featuring a raised diamond or tear-drop pattern, providing excellent anti-slip properties. These plates are widely used for flooring in factories, walkways, staircases, ramps, and vehicle bodies due to their sturdy construction, rust resistance, and high tensile strength. Manufactured as per IS 3502 standards, our chequered plates guarantee safety, durability, and superior finish.

Applications:
• Industrial flooring
• Mezzanine structures
• PEB sheds
• Truck and bus flooring
• Railway platforms
• Walkways and stair treads

Specifications:
• Available Thickness: 2.5 mm – 10 mm
• Standard Sizes: 1250 mm & 1500 mm width, length as per requirement
• Material Grade: IS 3502
• Pattern: Diamond shape for enhanced grip and safety`,

    features: `Wide Range: All popular sizes and thicknesses available for immediate supply.
Quality Assurance: Plates sourced from reputed mills, ensuring consistent quality.
Competitive Pricing: Get the best MS Chequered Plate price per kg with transparent quotes.
Bulk Supply: Ideal for contractors, builders, and industrial buyers.
Expert Support: Assistance in selecting the right plate for your application.`,

    faqs: `Q: What thicknesses of MS Chequered Plates do you supply?
We supply chequered plates from 2.5 mm up to 10 mm thickness.

Q: Are your MS Chequered Plates suitable for heavy-duty flooring?
Yes, our plates are designed for high load-bearing and anti-slip applications.

Q: Can I order custom sizes for my project?
Absolutely. We offer plates in standard widths and custom lengths as per your requirement.

Q: Do you provide test certificates with your plates?
Yes, all our plates come with mill test certificates for quality assurance.

Q: How do I get the latest MS Chequered Plate price per kg?
Simply request a quote online or contact our sales team for the best, up-to-date pricing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="mscheq-header">
        <div className="mscheq-header-content">
          <h1>MS Chequered Plate</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS Chequered Plate</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="mscheq-main-container">
        {/* Sidebar */}
        <aside className="mscheq-sidebar mscheq-box">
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

        {/* Content */}
        <div className="mscheq-content">
          <div className="mscheq-box">
            {/* Hero */}
            <div className="mscheq-hero hero-reversed">
              <div className="hero-image">
                <img src={msChequeredPlateImage} alt="MS Chequered Plate" />
              </div>
              <div className="hero-text">
                <p>
                  Looking for a reliable MS Chequered Plate supplier for your construction, industrial, or flooring needs? At HeyBuildEx, we supply high-quality Mild Steel Chequered Plates sourced from leading brands like SAIL, JSW, ESSAR, and Bhushan. Our extensive inventory ensures you get the right chequered plate in the thickness, size, and grade you need, delivered promptly and at competitive prices.
                </p>
              </div>
            </div>

            {/* Brands */}
            <h2>Brands Available</h2>
            <div className="brands">
              {brands.map((logo, i) => (
                <div className="brand" key={i}>
                  <img src={logo} alt={`Brand ${i + 1}`} />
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

            {/* Quote */}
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

export default MSChequeredPlate;
