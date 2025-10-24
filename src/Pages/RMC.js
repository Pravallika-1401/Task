import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./RMC.css";

import rmcTruck from "../assets/rmc.jpg";

const RMC = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `Ready Mix Concrete (RMC) is a tailor-made, factory-produced concrete blend delivered directly to your construction site in a ready-to-use state. Manufactured under controlled conditions in batching plants, RMC ensures consistent quality, precise mix proportions, and faster execution, eliminating the hassles of on-site mixing and material storage.

At HeyBuildex, we supply high-grade Ready Mix Concrete for all types of construction—from residential foundations to large-scale infrastructure projects. With a network of trusted RMC plants and logistics partners, we ensure on-time delivery, quality assurance, and site-specific customization.`,

    features: `1. Consistent Quality
• Produced in fully automated batching plants with precise water-cement ratios.
• Adheres to IS 4926 standards and quality checks for slump, strength, and setting time.

2. Time-Saving & Efficient
• Delivered ready for placement—no need for on-site mixing or curing delays.
• Accelerates project timelines and optimizes labor usage.

3. Custom Mix Designs Available
• Available in various grades: M5 to M50, tailored for residential, commercial, and industrial use.
• Custom mixes available for waterproofing, self-compacting, and high-strength concrete.

4. Reduced Wastage & Inventory Management
• No excess cement, aggregates, or sand at the site—ensures clean and organized construction zones.

5. Eco-Friendly
• Minimizes dust, noise, and material wastage.
• Lower carbon footprint due to optimized batching and minimal transportation waste.

6. Versatile Applications
• Suitable for slabs, columns, foundations, retaining walls, pavements, beams, industrial flooring, etc.`,

    faqs: `Q: What is Ready Mix Concrete (RMC)?
RMC is pre-mixed concrete made in batching plants using controlled proportions of cement, aggregates, water, and additives. It is transported to the site via transit mixers and poured directly without on-site mixing.

Q: What are the available grades of RMC?
• M5, M10, M15 – Non-structural use
• M20, M25, M30 – General RCC works
• M35 and above – Heavy-duty and high-rise construction
Custom mix designs are also available on request.

Q: What are the advantages of using RMC over traditional concrete?
• Faster project execution
• Higher consistency and quality
• Lower material wastage
• Cleaner site and less labor
• Certified strength and slump compliance

Q: Can I customize the RMC mix as per site needs?
Yes. Based on your structural engineer’s specifications, we can provide custom mixes with desired slump values, setting times, additives (like retarders or accelerators), and strength levels.

Q: How is RMC delivered to my site?
RMC is transported in transit mixers equipped with rotating drums. These keep the concrete in motion and prevent early setting during transit.

Q: What is the ideal time to use RMC after delivery?
RMC should ideally be poured within 90 minutes of batching to ensure optimal workability and strength.

Q: Is RMC more expensive than site-mixed concrete?
While the upfront cost per cubic meter may be higher, RMC offers better value through reduced labor, material waste, faster completion, and better structural integrity.

Q: Can I place small quantity orders of RMC?
Yes. We support both bulk and small-scale RMC orders based on your project requirement.

Q: How do I know what grade of concrete to use?
Grades are selected based on the type of structure:
• M20–M25: Residential slabs, beams, and columns
• M30–M35: Commercial and load-bearing structures
• M40 and above: High-rise, industrial floors, bridges.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="rmc-header">
        <div className="rmc-header-content">
          <h1>Ready Mix Concrete (RMC)</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Ready Mix Concrete (RMC)</span>
          </nav>
        </div>
      </header>

      {/* Layout */}
      <section className="rmc-main-container">
        {/* Sidebar */}
        <aside className="rmc-sidebar">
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
        <div className="rmc-content">
          <div className="rmc-box">

            {/* Hero Section */}
            <div className="rmc-hero">
              <img src={rmcTruck} alt="RMC Truck" className="rmc-hero-img" />
              <div className="rmc-hero-text">
                <p>
                  Ready Mix Concrete (RMC) is a pre-mixed concrete delivered to construction sites
                  in a ready-to-use form. It is produced in a batching plant, where cement,
                  aggregates, water, and admixtures are combined to create a high-quality mix tailored
                  to specific project requirements. RMC ensures consistent quality and minimizes
                  construction delays, offering a cost-effective and reliable solution for all types
                  of construction projects.
                </p>
              </div>
            </div>

            {/* Tabs Section */}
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

export default RMC;
