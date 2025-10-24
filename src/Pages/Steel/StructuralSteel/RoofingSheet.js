import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./RoofingSheet.css";
import roofingImage from "../../../assets/roofing-sheets.jpg";

// Brand logos
import jswLogo from "../../../assets/jsw.png";
import tataLogo from "../../../assets/tata.png";
import apolloLogo from "../../../assets/apollo.png";

const brands = [apolloLogo, tataLogo, jswLogo];

const RoofingSheet = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `Roofing Sheets are available in a variety of types to suit different industrial, commercial, and residential needs. We supply high-quality sheets with excellent durability, corrosion resistance, and aesthetic appeal, designed to provide long-term protection and performance in various weather conditions.

Types of Roofing Sheets:
• Color Coated Roofing Sheets: Vibrant, corrosion-resistant, and available in multiple profiles and thicknesses.
• Galvanized Roofing Sheets: Enhanced with zinc coating for superior rust protection and longevity.
• PPGI Roofing Sheets: Pre-painted galvanized iron sheets for excellent finish and durability.
• Stainless Steel Roofing Sheets: Ideal for demanding environments needing extra strength and corrosion resistance.

Features & Benefits:
• All-Weather Protection: Withstands heavy rain, intense heat, humidity, and coastal conditions.
• High Strength & Lightweight: Made from pure, high-tensile steel to reduce structural load and ease transport.
• Superior Paint Technology: Advanced coatings ensure lasting color, shine, and resistance to cracking or peeling.
• ISI Certified & Quality Tested: Sourced from top brands and tested for consistency, safety, and performance.
• Custom Sizes & Profiles: Available in standard and custom lengths, widths, and thicknesses (0.3mm to 1.2mm).`,

    features: `Extensive Inventory: Immediate supply of popular sizes and profiles.
Best Roofing Sheet Price: Competitive price per kg or per sheet, with bulk order discounts.
Expert Guidance: Professional support to help you select the right roofing solution.
Prompt Delivery: Reliable logistics for on-time project completion.`,

    faqs: `Q: What types of roofing sheets do you supply?
We supply color coated, galvanized, PPGI, and stainless steel roofing sheets from top brands.

Q: What thicknesses and sizes are available?
Our roofing sheets are available from 0.3mm to 1.2mm thickness and can be cut to custom lengths.

Q: Are your roofing sheets suitable for coastal or industrial areas?
Yes, our sheets are designed for maximum corrosion resistance and durability in harsh environments.

Q: Can I order roofing sheets in bulk?
Absolutely! We specialize in bulk supply for contractors, builders, and industrial projects.

Q: How do I get the latest roofing sheet price per kg or per sheet?
Request a quote online or contact our sales team for competitive, up-to-date pricing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="roof-header">
        <div className="roof-header-content">
          <h1>Roofing Sheet</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Structural Steel</span> &gt; <span>Roofing Sheet</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="roof-main-container">
        {/* Sidebar */}
        <aside className="roof-sidebar roof-box">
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
        <div className="roof-content">
          <div className="roof-box">
            {/* Hero Section */}
            <div className="roof-hero hero-reversed">
              <div className="hero-image">
                <img src={roofingImage} alt="Roofing Sheet" />
              </div>
              <div className="hero-text">
                <p>
                  Are you searching for a reliable roofing sheets supplier for your next construction or renovation project? At HeyBuildEx, we offer a wide range of high-quality steel roofing sheets from leading brands like JSW, Jindal, and Bhushan, ensuring maximum durability, superior weather resistance, and aesthetic appeal for residential, commercial, and industrial roofing needs.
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

export default RoofingSheet;
