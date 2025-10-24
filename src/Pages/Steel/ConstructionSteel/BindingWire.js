import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./BindingWire.css";
import bindingWireImage from "../../../assets/binding-wire.jpg";

// Brand logos
import simhadriLogo from "../../../assets/simhadri.png";
import tataLogo from "../../../assets/tata.png";

const brands = [simhadriLogo, tataLogo];

const BindingWire = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: (
      <>
        <strong>Applications:</strong> <br />
        • Construction: Tying rebars to ensure structural stability. <br />
        • Fencing and Mesh Binding: Securing wire meshes and fences. <br />
        • Bundling and Packaging: Tying pipes, rods, and materials for transport. <br />
        • Agriculture: Supporting plants and structures. <br />
        <br />
        <strong>Specifications:</strong> <br />
        • Material: Mild Steel (MS) <br />
        • Gauge Sizes: 16 SWG to 20 SWG <br />
        • Packaging: 25kg or 50kg rolls
      </>
    ),
    features: (
      <>
        • High Flexibility – Bends and ties easily without breaking. <br />
        • Optimal Strength – Premium mild steel with uniform diameter. <br />
        • Corrosion Resistant – Durable in all weather conditions. <br />
        • Smooth Finish – Prevents material damage and ensures easy handling.
      </>
    ),
    faqs: (
      <>
        <strong>Q:</strong> What is the standard size of binding wire? <br />
        <strong>A:</strong> 0.90mm–1.24mm diameter, depending on use. <br /><br />
        <strong>Q:</strong> Is galvanized wire better for outdoor use? <br />
        <strong>A:</strong> Yes, it resists rust and weathering. <br /><br />
        <strong>Q:</strong> Can it be used for non-construction purposes? <br />
        <strong>A:</strong> Yes — for fencing, bundling, and agriculture. <br /><br />
        <strong>Q:</strong> How much wire is needed per ton of steel? <br />
        <strong>A:</strong> Typically 8–10 kg per ton of reinforcement.
      </>
    ),
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="tmt-header">
        <div className="tmt-header-content">
          <h1>Binding Wire</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Construction Steel</span> &gt; <span>Binding Wire</span>
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <section className="tmt-main-container">
        {/* Sidebar */}
        <aside className="tmt-sidebar tmt-box">
          <h3>Construction Steel</h3>
          <ul>
            <li><Link to="/steel/construction/tmt-bars">TMT Bars</Link></li>
            <li><Link to="/steel/construction/BindingWire">Binding Wire</Link></li>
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

        {/* Content */}
        <div className="tmt-content">
          <div className="tmt-box">
            {/* Hero Section */}
            <div className="tmt-hero">
              <div className="hero-image">
                <img src={bindingWireImage} alt="Binding Wire" />
              </div>
              <div className="hero-text">
                <h2>Premium Quality Binding Wire</h2>
                <p>
                  Binding wire is an essential component in the construction
                  industry, used for tying rebars to hold them in position
                  before concrete pouring. It’s known for strength, flexibility,
                  and corrosion resistance — ensuring reliability and durability.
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

              <div className="sections-content">{sectionsContent[activeTab]}</div>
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

export default BindingWire;
