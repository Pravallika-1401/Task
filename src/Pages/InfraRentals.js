import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./InfraRentals.css";
import infraImage from "../assets/infra-rental.jpg"; 

const InfraEquipment = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `HeyBuildex Infra Rentals offers a reliable and cost-effective solution for all your construction equipment needs. Whether you're managing a residential build, a commercial project, or an infrastructure development, we provide access to a wide range of modern, well-maintained construction machines and tools on rent—delivered directly to your project site.

From excavators, concrete mixers, scaffolding, vibrators, and bar bending machines to safety equipment and earth-moving tools, we ensure hassle-free rentals backed by timely service, flexible durations, and affordable pricing. Say goodbye to high equipment ownership costs and maintenance issues—rent with HeyBuildex and focus on what matters: building better, faster.`,

    features: `1. Wide Range of Construction Equipment
• Earthmovers: Excavators, backhoe loaders, JCBs
• Concrete machinery: Mixers, pumps, vibrators, batching plants
• Material handling: Cranes, scaffolding, hoists
• Bar processing: Bar cutting and bending machines
• Road equipment: Rollers, compactors, plate tampers
• Safety gear: Helmets, harnesses, barricades

2. Flexible Rental Durations
• Hourly, daily, weekly, or monthly rental options
• Long-term rental contracts for large-scale infrastructure projects
• One-time use or recurring hire—tailored to your project timelines

3. Affordable Pricing & No Hidden Costs
• Transparent pricing with no surprise charges
• Competitive rates across regions
• Cost-effective compared to ownership and depreciation

4. Well-Maintained & Quality-Assured Equipment
• All machines are regularly serviced and safety-checked
• Delivered in ready-to-use condition with on-site support on request
• Branded equipment from trusted manufacturers

5. On-Time Site Delivery
• Fast turnaround and doorstep delivery
• Hassle-free pickup and return logistics coordinated by our team
• 24/7 service support for active rentals

6. One-Stop Rental Partner
• Serves builders, contractors, developers, and infrastructure companies
• Available in Tier 1, Tier 2, and emerging construction hubs
• Dedicated account managers for B2B clients`,

    faqs: `Q: What types of infra equipment do you offer for rent?
At HeyBuildex, we offer a wide range of infra equipment for rent, including piling rigs, transit mixers, and concrete batching plants. We provide both mobile and stationary options based on your project needs.

Q: How do I rent piling rigs for my construction project?
You can easily rent piling rigs through HeyBuildex by visiting our website, selecting the equipment, and requesting a quote or placing an order directly online. We ensure timely delivery to your construction site.

Q: What are the benefits of renting transit mixers?
Renting transit mixers from HeyBuildex provides flexibility, cost savings, and access to high-performance machines. You avoid maintenance costs and can scale equipment according to project demands.

Q: What is the difference between mobile and inline concrete batching plants?
Mobile concrete batching plants are compact, easy to relocate, and suitable for projects requiring on-site concrete production. Inline batching plants, on the other hand, offer high capacity and consistency, ideal for large-scale projects.

Q: How is the pricing structured for infra equipment rentals?
The pricing for infra equipment rentals depends on factors like equipment type, rental duration, and project requirements. HeyBuildex offers competitive rates and customized quotes for bulk or long-term rentals.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="infra-header">
        <div className="infra-header-content">
          <h1>Infra Equipment Rentals</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Infra Equipment Rentals</span>
          </nav>
        </div>
      </header>

      {/* Layout */}
      <section className="infra-main-container">
        {/* Sidebar */}
        <aside className="infra-sidebar">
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
        <div className="infra-content">
          <div className="infra-box">

            {/* Hero Section */}
            <div className="infra-hero">
              <img src={infraImage} alt="Infra Equipment" />
              <div className="hero-text">
                <p>
                  At HeyBuildex, we provide a comprehensive range of infra equipment for rental,
                  including state-of-the-art piling rigs, transit mixers, and concrete batching plants.
                  Whether you're working on residential, commercial, or infrastructure projects,
                  we offer the heavy machinery you need to ensure efficient, cost-effective, and timely
                  project execution.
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
                  <option value="">Select Equipment or Service</option>
                  <option value="piling-rig">Piling Rig</option>
                  <option value="transit-mixer">Transit Mixer</option>
                  <option value="batching-plant">Batching Plant</option>
                  <option value="crane">Crane</option>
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

export default InfraEquipment;
