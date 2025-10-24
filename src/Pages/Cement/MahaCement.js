import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./MahaCement.css";
import mahaMain from "../../assets/maha-main.png";
import mahaPPC from "../../assets/maha-ppc.png";
import mahaOPC from "../../assets/maha-opc.png";
import mahaPSC from "../../assets/maha-psc.png";

const MahaCement = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `Maha Cement, a premium product from My Home Industries, is a trusted name in the construction industry known for its superior quality, consistent performance, and long-term durability. Whether you’re constructing homes, commercial spaces, or infrastructure projects, Maha Cement offers the right variant for every stage of construction.

At HeyBuildex, we offer all three major variants of Maha Cement—PPC (Portland Pozzolana Cement), OPC 53 Grade (Ordinary Portland Cement), and PSC (Portland Slag Cement)—delivered fresh to your site, straight from authorized dealers.`,

    features: `Maha Cement Variants Available at HeyBuildex:

1. Maha PPC (Portland Pozzolana Cement)
• Excellent workability for plastering, masonry, and general construction.
• High durability and low heat of hydration for long-term strength.
• Enhanced resistance to chemical attacks and moisture—ideal for coastal or damp areas.
• Eco-friendly composition with fly ash for greener buildings.

2. Maha OPC 53 Grade (Ordinary Portland Cement)
• Rapid strength gain for RCC structures, slabs, columns, and beams.
• Suitable for time-sensitive construction projects.
• Superior bond strength and performance in heavy-load applications.
• IS 269 certified, machine-packed, and quality-tested.

3. Maha PSC (Portland Slag Cement)
• Made using granulated slag from steel plants—highly resistant to sulphates, chlorides, and other aggressive agents.
• Ideal for marine structures, water tanks, basements, and sewage works.
• Ensures dense, impermeable concrete with long life.
• Excellent durability in harsh environmental conditions.`,

    faqs: `Q: Which Maha Cement variant should I choose for my project?
• PPC: Best for residential buildings, plastering, and brickwork.
• OPC 53: Ideal for slabs, columns, and beams needing early strength.
• PSC: Best for foundations, marine structures, or high-moisture zones.

Q: Is Maha PSC good for coastal or water-retaining structures?
Yes, PSC cement has excellent resistance to corrosion and sulphate attacks—ideal for basements and marine environments.

Q: Can I use Maha PPC for RCC work?
Yes, but for faster strength gain, OPC 53 is preferred.

Q: How much cement is required for a 1000 sq ft house?
Typically, 300–400 bags depending on RCC and plastering requirements.

Q: Is Maha Cement certified?
Yes, all variants are ISI certified and conform to:
• OPC: IS 269
• PPC: IS 1489
• PSC: IS 455

Q: What is the shelf life?
Use within 3 months from the manufacture date. Store in a dry space.

Q: How do I ensure genuine Maha Cement?
Buy from trusted sellers like HeyBuildex. Check for machine stitching, batch number, and IS code.

Q: Does HeyBuildex deliver everywhere?
Yes, we deliver across major cities with bulk order options.

Q: Can I get GST invoices?
Absolutely. All purchases from HeyBuildex come with valid GST billing.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="maha-header">
        <div className="maha-header-content">
          <h1>Maha Cement</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Cement</span> &gt;{" "}
            <span>Maha Cement</span>
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <section className="maha-main-container">
        {/* Sidebar */}
       <aside className="msangle-sidebar msangle-box">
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
        <div className="maha-content">
          <div className="maha-box">
            {/* Hero Section */}
            <div className="maha-hero">
              <div className="hero-image">
                <img src={mahaMain} alt="Maha Cement" />
              </div>
              <div className="hero-text">
                <p>
                  When it comes to building strong, durable, and long-lasting
                  structures, Maha Cement is the ideal choice. At HeyBuildex, we
                  offer Maha Cement PPC, OPC, and PSC at competitive prices,
                  ensuring that you get the best quality cement delivered right
                  to your site.
                </p>
              </div>
            </div>

            {/* Cement Types */}
            <h2>Cement Types Available</h2>
            <div className="cement-types">
              <div className="cement-type-box">
                <img src={mahaPPC} alt="Maha PPC" />
                <h3>PPC - Portland Pozzolana Cement</h3>
                <p>
                  Better workability, reduced heat of hydration, and long-term
                  strength – perfect for brickwork and plastering.
                </p>
              </div>

              <div className="cement-type-box">
                <img src={mahaOPC} alt="Maha OPC" />
                <h3>OPC - Ordinary Portland Cement</h3>
                <p>
                  Ideal for beams, slabs, and columns with high early strength
                  and consistent performance.
                </p>
              </div>

              <div className="cement-type-box">
                <img src={mahaPSC} alt="Maha PSC" />
                <h3>PSC - Portland Slag Cement</h3>
                <p>
                  Enhances corrosion resistance; best for coastal or
                  chemical-exposed environments.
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

export default MahaCement;
