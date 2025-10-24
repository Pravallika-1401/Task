import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MsPlate.css";
import msPlateImage from "../../../assets/ms-plate.jpg";

// Brand logos
import sailLogo from "../../../assets/sail.png";
import jindalLogo from "../../../assets/jindal.png";
import tataLogo from "../../../assets/tata.png";

const brands = [sailLogo, jindalLogo, tataLogo];

const MSPlate = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `MS Plates, or Mild Steel Plates, are flat-rolled steel sheets known for their excellent weldability, machinability, and strength. With low carbon content (0.05–0.30%), these plates offer superior ductility, malleability, and resistance to stress, making them ideal for a wide range of industrial and construction applications. Available in hot-rolled, cold-rolled, and polished finishes, MS plates are versatile and easy to fabricate.

Applications:
• Construction: Used in buildings, bridges, and warehouses
• Manufacturing: Ideal for machine parts and fabrication work
• Shipbuilding: Structural components and hull plating
• Automotive: Body and chassis components
• Oil & Gas: Platforms, pipelines, and storage tanks
• Power Generation: Used in power plant structures and components

Specifications:
• Grades Available: IS 2062 GR A & GR B, ASTM A36, SS 400, A283 GR.C, A285 GR.C, DSQ Plates
• Carbon Content: 0.05–0.30%
• Finishes: Hot-rolled, Cold-rolled, and Polished
• Features: High ductility, malleability, and stress resistance`,

    features: `Wide Range of Sizes & Grades: From 5mm to 100mm thickness, cut to your specifications.
Assured Quality: Sourced from trusted mills, meeting IS and ASTM standards.
Competitive MS Plate Price: Transparent pricing and bulk order discounts.
Prompt Delivery: Fast shipping to keep your project on schedule.
Expert Support: Guidance to select the right plate for your application.`,

    faqs: `Q: What thicknesses and sizes of MS Plates do you supply?
We offer MS plates from 5mm to 100mm thickness, in standard and custom sizes.

Q: Can I order MS Plates in bulk for my project?
Yes! We specialize in bulk supply for construction, fabrication, and industrial needs.

Q: Do you provide test certificates with your MS Plates?
Absolutely. All plates come with mill test certificates ensuring quality and compliance.

Q: How do I get the best MS Plate price per kg?
Request a quote online or call our sales team for the most competitive, up-to-date pricing.

Q: Are your MS Plates suitable for heavy structural applications?
Yes, our plates meet IS 2062 and ASTM standards, perfect for demanding structural uses.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="msplate-header">
        <div className="msplate-header-content">
          <h1>MS Plate</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS Plate</span>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <section className="msplate-main-container">
        {/* Sidebar */}
        <aside className="msplate-sidebar msplate-box">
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
        <div className="msplate-content">
          <div className="msplate-box">
            {/* Hero Section */}
            <div className="msplate-hero hero-reversed">
              <div className="hero-image">
                <img src={msPlateImage} alt="MS Plate" />
              </div>
              <div className="hero-text">
                <p>
                  Searching for reliable MS Plate suppliers for your next construction or industrial project? At HeyBuildEx, we specialize in supplying a comprehensive range of Mild Steel (MS) Plates that meet the highest standards for quality, durability, and performance. Our extensive inventory ensures you get the right MS plate — in the grade, thickness, and dimensions you need — for any structural or fabrication requirement.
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
                {activeTab === "description" && (
                  <p>{sectionsContent.description}</p>
                )}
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

export default MSPlate;
