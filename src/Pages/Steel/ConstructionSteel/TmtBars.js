import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import "./TmtBars.css";
import tmtImage from "../../../assets/tmt-bars.jpg";

// Brand logos
import vizagLogo from "../../../assets/vizag_steel.png";
import sailLogo from "../../../assets/sail.png";
import tataLogo from "../../../assets/tata.png";
import jswLogo from "../../../assets/jsw.png";
import jindalLogo from "../../../assets/jindal.png";
import radhaLogo from "../../../assets/radha.png";
import mangalLogo from "../../../assets/mangal.png";
import simhadriLogo from "../../../assets/simhadri.png";

const brands = [
  vizagLogo,
  sailLogo,
  tataLogo,
  jswLogo,
  jindalLogo,
  radhaLogo,
  mangalLogo,
  simhadriLogo,
];

const TMTBars = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `TMT Bars (Thermo-Mechanically Treated Bars) are high-strength steel rods with a tough outer core and a ductile inner core. Manufactured through advanced quenching and tempering, they offer superior strength, flexibility, and corrosion resistance—ideal for all types of construction.
Key Features:
• High tensile strength and ductility
• Corrosion and earthquake resistant
• Excellent thermal stability
Available Grades:
• Fe 500
• Fe 500D
• Fe 550D
Variants:
• Straight bars
• Bent bars
• Corrosion-resistant bars
TMT bars ensure safety, durability, and long-lasting performance in every build.`,
    features: `Multiple Brands
Competitive Pricing
High-quality certified steel
Project-specific supply solutions
Customized Solutions
100% weighment transparency
On-time, reliable delivery
Budget-friendly pricing
Expert support from order to site
Direct-from-Manufacturer
Delivered in 48 hours
Lowest Market Price Guaranteed`,
    faqs: `Q: What brands of TMT bars are available at HeyBuildex?
We supply premium brands like Vizag Steel, SAIL, Jindal Panther, JSW, Tata Tiscon, as well as secondary brands such as Simhadri, Kamdhenu, Mangal, Beekay, Radha, Jindal, Shree TMT, Sangam TMT, and many more.
Q: Can I compare different TMT bar brands before buying?
Yes, our platform allows you to compare various brands, grades, and prices so you can make an informed decision.
Q: Do you supply TMT bars for both small and large projects?
Absolutely! We cater to both small-scale residential projects and large infrastructure developments.
Q: Are your TMT bars compliant with industry standards?
Yes, all our TMT bars meet IS 1786:2008 standards, ensuring top-grade strength and reliability.
Q: Can I place a bulk order for TMT bars?
Yes, HeyBuildex supports bulk ordering for large projects at competitive rates.
Q: Do you deliver TMT bars to multiple locations?
Yes, we provide pan-India delivery, ensuring timely and safe transportation to your construction site.
Q: What grades of TMT bars do you supply?
We offer standard grades including Fe 500, Fe 500D, Fe 550, and Fe 550D.
Q: Are your TMT bars suitable for earthquake-prone areas?
Yes, we provide high ductility grades like Fe 500D and Fe 550D, ideal for seismic zones.
Q: How do I place an order for TMT bars?
You can easily place an order online through our website or request a quote for bulk purchases.
Q: Can I get customized quantities of TMT bars?
Yes, we fulfill custom quantity requests based on your specific project needs.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="tmt-header">
        <div className="tmt-header-content">
          <h1>TMT Bars</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Steel</span> &gt;{" "}
            <span>Construction Steel</span> &gt; <span>TMT Bars</span>
          </nav>
        </div>
      </header>

      {/* Main Container */}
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

        {/* Main Content */}
        <div className="tmt-content">
          <div className="tmt-box">
            {/* Hero Section */}
            <div className="tmt-hero hero-reversed">
  <div className="hero-image">
    <img src={tmtImage} alt="TMT Bars" />
  </div>
  <div className="hero-text">
    <p>
      TMT Bars are essential for construction projects, offering superior
      strength, ductility, and corrosion resistance. They are designed to
      provide high load-bearing capacity and enhanced earthquake resistance.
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

            {/* Variants */}
            <h2>Product Variants</h2>
            <div className="variants">
              {["8mm", "10mm", "12mm", "16mm", "20mm", "25mm", "32mm"].map((v) => (
                <div className="variant" key={v}>
                  {v}
                </div>
              ))}
            </div>

            {/* Tabs (Description / Features / FAQs) */}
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

  <div className="tab-underline"></div>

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

export default TMTBars;
