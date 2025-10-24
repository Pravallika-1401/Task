import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Safety.css";
import safetyImage from "../assets/safety.jpg"; 

const SafetyEquipment = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `At HeyBuildex, we understand that safety is not optional—it’s essential. Our comprehensive range of construction safety equipment is designed to protect workers, prevent accidents, and ensure compliance with industry safety standards.

From helmets, gloves, and safety shoes to high-visibility jackets, harnesses, barricades, and fire protection gear, we provide IS-certified, durable, and field-tested products suitable for small residential jobs to large-scale infrastructure projects.

Whether you’re a site engineer, contractor, or infrastructure company, trust HeyBuildex for affordable, high-quality safety solutions delivered right to your site.`,

    features: `1. Complete Range of Site Safety Gear
• Personal Protective Equipment (PPE): Helmets, gloves, face shields, safety goggles, ear protection, masks
• Foot Protection: Anti-slip, steel-toe safety shoes in various sizes
• Fall Protection: Safety harnesses, lifelines, fall arresters
• Visibility Gear: Reflective jackets, armbands, site vests
• Site Safety Tools: Barricades, cones, warning tapes, fire extinguishers

2. Certified & Compliant Products
• Conforms to ISI, BIS, and OSHA safety standards
• High-grade material tested for strength, comfort, and weather resistance
• Suitable for high-risk work environments and regulatory inspections

3. Comfort-Focused Design
• Ergonomically designed for long hours of use
• Breathable fabrics, adjustable straps, and padded interiors for worker comfort
• Lightweight yet impact-resistant materials

4. Bulk Supply for Projects
• Ideal for contractors, infrastructure companies, and government tenders
• Custom procurement for projects of all sizes
• GST invoicing and brand flexibility available

5. Fast Delivery & Expert Support
• Site-level delivery across cities and project zones
• Assistance in selecting the right safety kit for your team
• Option to bundle safety gear with equipment rentals and construction materials`,

    faqs: `Q: What types of safety equipment does HeyBuildex offer?
HeyBuildex provides a comprehensive range of safety gear including hand gloves, helmets, face shields, safety masks, ear protection, reflective jackets, industrial safety shoes, and more.

Q: Are your safety products compliant with international safety standards?
Yes, all our safety equipment meets or exceeds industry safety standards to ensure maximum protection.

Q: Do you offer bulk purchasing options for safety equipment?
Absolutely! HeyBuildex provides bulk order options at competitive prices for large-scale projects.

Q: Can I get customized safety solutions based on specific project requirements?
Yes, we can assist you in selecting the right safety equipment tailored to your project needs.

Q: How fast is the delivery for bulk safety equipment orders?
We ensure prompt delivery for all bulk orders to keep your project timelines on track.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="safety-header">
        <div className="safety-header-content">
          <h1>Safety Equipment</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Safety Equipment</span>
          </nav>
        </div>
      </header>

      {/* Layout */}
      <section className="safety-main-container">
        {/* Sidebar */}
        <aside className="safety-sidebar">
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
                    
                              <h3>Cement & Concrete</h3>
                              <ul>
                                <li><Link to="/cement/ultratechcement">Ultratech Cement</Link></li>
                                <li><Link to="/cement/maha">Maha Cement</Link></li>
                                <li><Link to="/cement/ramco">Ramco Cement</Link></li>
                                <li><Link to="/cement/sagar">Sagar Cement</Link></li>
                              </ul>
        </aside>

        {/* Main Content */}
        <div className="safety-content">
          <div className="safety-box">

            {/* Hero Section */}
            <div className="safety-hero">
              <img src={safetyImage} alt="Safety Equipment" />
              <div className="hero-text">
                <p>
                  At HeyBuildex, we bring you a diverse range of high-quality safety equipment to ensure
                  complete protection for your construction projects. Our catalog includes premium-grade
                  safety gear like Hand Gloves, Safety Helmets, Face Shields, Safety Masks, Ear Protection,
                  Reflective Jackets, Safety Belts, Industrial Fall Arresters, Safety Aprons, Hand Sleeves,
                  PVC Chemical Suits, Boiler Suits, Industrial Safety Shoes, and Fire Extinguishers.
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="sections-tabs-container">
              <div className="sections-tabs">
                {["description", "features", "faqs"].map((tab) => (
                  <div
                    key={tab}
                    className={`tab ${activeTab === tab ? "active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </div>
                ))}
              </div>

              <div className="sections-content">
                {sectionsContent[activeTab]
                  .split("\n")
                  .map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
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
                  <option value="">Select Safety Equipment</option>
                  <option value="helmets">Safety Helmets</option>
                  <option value="gloves">Safety Gloves</option>
                  <option value="shoes">Safety Shoes</option>
                  <option value="fire-extinguishers">Fire Extinguishers</option>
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

export default SafetyEquipment;
