import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./MSRectangularPipe.css";
import msRectangularPipeImage from "../../../assets/msrectangularpipe.png";

// Brand logos
import vizagLogo from "../../../assets/vizag_steel.png";
import tataLogo from "../../../assets/tata.png";
import apolloLogo from "../../../assets/apollo.png";
import suryaLogo from "../../../assets/surya.png";
import jindalLogo from "../../../assets/jindal.png";

const brands = [vizagLogo, tataLogo, apolloLogo, suryaLogo, jindalLogo];

const MSRectangularPipe = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `MS Rectangular Pipes are hollow steel sections with a rectangular cross-section, manufactured from high-quality mild steel. These pipes offer excellent load-bearing capacity, high tensile strength, and resistance to corrosion. Their smooth surface finish and precise dimensions make them ideal for architectural, structural, and general engineering projects.

Applications:
• Building frameworks and columns
• Industrial sheds and warehouses
• Solar panel structures and glazing
• Conveyor galleries and foot over bridges
• Fencing, gates, and fabrication work

Specifications:
• Width: 20 mm to 300 mm
• Height: 10 mm to 200 mm
• Thickness: 1.2 mm to 12 mm
• Length: Standard 6 meters, custom lengths available
• Grades: IS 4923, IS 1161, ASTM A500
• Surface Finish: Black, galvanized, polished`,

    features: `Extensive Inventory: Wide range of sizes and grades for immediate supply.
Best MS Rectangle Pipe Price: Competitive price per kg with transparent quotes and bulk order discounts.
Quality Assurance: Pipes sourced from reputed mills, meeting IS and ASTM standards.
Prompt Delivery: Reliable logistics for on-time project completion.
Expert Support: Professional guidance to help you select the right pipe for your application.`,

    faqs: `Q: What sizes and thicknesses of MS Rectangle Pipes do you supply?
We offer rectangle pipes from 20x10 mm up to 300x200 mm, with thicknesses from 1.2 mm to 12 mm and custom lengths available.

Q: Are your MS Rectangle Pipes suitable for heavy-duty structural applications?
Yes, our pipes meet IS and ASTM standards, making them ideal for demanding structural and industrial uses.

Q: Can I order MS Rectangle Pipes in bulk for my project?
Absolutely! We specialize in bulk supply for contractors, builders, and fabricators.

Q: Do you provide test certificates with your MS Rectangle Pipes?
Yes, all our pipes come with mill test certificates for quality assurance.

Q: How do I get the latest MS Rectangle Pipe price per kg?
Request a quote online or contact our sales team for the most competitive and up-to-date pricing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="msrectpipe-header">
        <div className="msrectpipe-header-content">
          <h1>MS Rectangular Pipe</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>MS Rectangular Pipe</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="msrectpipe-main-container">
        {/* Sidebar */}
        <aside className="msrectpipe-sidebar msrectpipe-box">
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
        <div className="msrectpipe-content">
          <div className="msrectpipe-box">
            {/* Hero Section */}
            <div className="msrectpipe-hero hero-reversed">
              <div className="hero-image">
                <img src={msRectangularPipeImage} alt="MS Rectangular Pipe" />
              </div>
              <div className="hero-text">
                <p>
                  Are you looking for a trusted MS Rectangle Pipe supplier for your construction, fabrication, or industrial project? At HeyBuildEx, we supply a comprehensive range of Mild Steel (MS) Rectangular Pipes in various sizes, thicknesses, and grades, all sourced from top manufacturers and mills. Our MS rectangle pipes are renowned for their strength, dimensional accuracy, and versatility, making them the preferred choice for a wide array of structural and engineering applications.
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

export default MSRectangularPipe;
