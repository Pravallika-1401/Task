import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./SagarCement.css";
import sagarMain from "../../assets/sagar-main.png";
import sagarSlag from "../../assets/sagar-slag.png";

const SagarCement = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `Sagar Cement (PSC) is a high-performance Portland Slag Cement designed to deliver exceptional durability, corrosion resistance, and long-term strength. Manufactured using a blend of high-quality clinker, gypsum, and granulated blast furnace slag, Sagar PSC is perfect for use in foundations, basements, water-retaining structures, and coastal constructions.

At HeyBuildex, we ensure fresh, ISI-certified Sagar Cement delivered directly to your construction site, with a focus on quality, affordability, and timely logistics.`,

    features: `1. Superior Durability
• High resistance to chemical attacks (chlorides, sulphates, alkalis), making it ideal for marine and water-prone environments.
• Long-term strength development ensures extended lifespan of structures.

2. Eco-Friendly Composition
• Made with granulated blast furnace slag—an industrial byproduct—resulting in lower carbon emissions and energy consumption.
• Supports green and sustainable building practices.

3. Crack & Moisture Resistance
• Low heat of hydration minimizes thermal cracks during curing.
• Offers excellent impermeability, reducing the ingress of moisture and corrosive agents.

4. Smooth Workability
• Consistent fineness allows for easier mixing and application.
• Provides superior finish in plastering and concrete surfaces.

5. Ideal for Harsh Conditions
• Perfect for basements, water tanks, retaining walls, dams, bridges, and constructions in coastal/humid regions.`,

    faqs: `Q: What is PSC Cement and why choose Sagar PSC?
PSC (Portland Slag Cement) is a blended cement made using slag. Sagar PSC is known for its excellent durability, corrosion resistance, and sustainability, making it a preferred choice for high-performance construction.

Q: Where can I use Sagar PSC Cement?
• Foundations and footings
• Water-retaining structures like tanks and pools
• Marine and coastal constructions
• Basements and damp areas
• RCC and mass concrete works

Q: Is Sagar PSC suitable for residential construction?
Yes. While particularly strong in aggressive environments, Sagar PSC is also great for general residential construction, offering a longer service life with minimal maintenance.

Q: How does PSC compare to OPC and PPC?
• Better resistance to chemicals and moisture than OPC
• Lower heat generation than OPC and PPC, reducing crack formation
• Slower setting but higher long-term strength
• More eco-friendly composition

Q: Is Sagar PSC ISI certified?
Yes. Sagar PSC conforms to IS 455, ensuring high-quality standards and performance consistency.

Q: What is the shelf life of Sagar Cement?
It’s best to use Sagar PSC within 90 days from the manufacturing date. Store in a dry, ventilated area, elevated off the ground.

Q: How can I buy Sagar Cement from HeyBuildex?
Simply place your order online at HeyBuildex. We offer:
• Fresh stock directly from the manufacturer
• Timely site delivery
• GST billing and bulk purchase support
• Expert assistance for quantity estimation and usage guidance.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="sagar-header">
        <div className="sagar-header-content">
          <h1>Sagar Cement</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Cement</span> &gt;{" "}
            <span>Sagar Cement</span>
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <section className="sagar-main-container">
        {/* Sidebar */}
        <aside className="sagar-sidebar">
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
        <div className="sagar-content">
          <div className="sagar-box">
            {/* Hero Section */}
            <div className="sagar-hero">
              <div className="hero-image">
                <img src={sagarMain} alt="Sagar Cement" />
              </div>
              <div className="hero-text">
                <p>
                  When it comes to choosing high-quality cement for your
                  construction needs, Sagar Cement stands out as a reliable and
                  durable option. At HeyBuildex, we are proud to offer a wide
                  variety of Sagar Cement products, designed to meet the needs
                  of both small and large-scale projects. Whether you are
                  building a home, commercial space, or infrastructure, Sagar
                  Cement provides the strength and longevity you require for
                  every project.
                </p>
              </div>
            </div>

            {/* Cement Types */}
            <h2>Cement Types Available</h2>
            <div className="cement-types">
              <div className="cement-type-box">
                <img src={sagarSlag} alt="Sagar Slag Cement" />
                <h3>Slag - Portland Slag Cement</h3>
                <p>
                  Sagar Slag Cement enhances durability, reduces thermal
                  cracking, and performs well in marine and industrial
                  construction projects.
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

export default SagarCement;
