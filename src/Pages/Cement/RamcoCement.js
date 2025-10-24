import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./RamcoCement.css";
import ramcoMain from "../../assets/ramco-main.png";
import ramcoPPC from "../../assets/ramco-ppc.png";
import ramcoSlag from "../../assets/ramco-psc.png";

const RamcoCement = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `Ramco Cement is a flagship brand from Ramco Cements Limited, known for its high-quality blended cements, especially PPC and PSC grades. Trusted by engineers and builders across India, Ramco Cement ensures exceptional strength, smooth workability, and enhanced durability—making it ideal for a wide range of construction applications from homes to industrial projects.

At HeyBuildex, we deliver fresh stock of Ramco PPC and PSC directly to your site with guaranteed quality, timely delivery, and competitive pricing.`,

    features: `1. Ramco PPC (Portland Pozzolana Cement)
• Made by blending high-quality fly ash with clinker.
• Delivers superior long-term strength and durability.
• Reduces heat of hydration, making it ideal for mass concrete work.
• Excellent workability and smoother surface finish—perfect for plastering, masonry, and residential RCC works.

2. Ramco PSC (Portland Slag Cement)
• Composed of clinker, gypsum, and high-grade granulated slag.
• Offers outstanding resistance to chemical attacks, chlorides, and sulphates.
• Best suited for structures exposed to water—basements, tanks, marine works, and foundations.
• Eco-friendly composition supports sustainable construction practices.

Common Benefits of Both Grades:
• Ideal for all types of residential and commercial projects.
• Excellent crack resistance and impermeability—suitable for damp-prone areas.
• Higher final strength and longer life span than OPC.
• Environmentally conscious—reduces carbon footprint by utilizing industrial byproducts (fly ash and slag).
• Machine-packed, ISI-marked bags ensure quality and authenticity.`,

    faqs: `Q: Which grade of Ramco Cement should I choose—PPC or PSC?
• Choose PPC for general construction, plastering, brickwork, and RCC in homes.
• Choose PSC for foundations, basements, coastal areas, and projects exposed to moisture or chemicals.

Q: Is Ramco PSC suitable for marine or water-retaining structures?
Yes. PSC is highly resistant to sulphate and chloride attacks, making it ideal for marine structures, water tanks, and sewage treatment plants.

Q: Can Ramco PPC be used for RCC applications?
Absolutely. Ramco PPC is well-suited for RCC in homes and commercial buildings. It offers improved bonding, workability, and long-term strength.

Q: How is Ramco Cement environmentally friendly?
Both PPC and PSC are blended cements that use fly ash or slag—industrial byproducts that reduce cement's carbon footprint and promote green building.

Q: Is there any difference in curing time between PPC and PSC?
Both have slightly longer setting times than OPC, which actually benefits curing by reducing the risk of cracks. Ensure proper curing for 7–14 days for best results.

Q: What is the shelf life of Ramco Cement?
For best results, use cement within 3 months of manufacture. Always store in a dry place on raised platforms, away from moisture.

Q: Is Ramco Cement ISI certified?
Yes.
• Ramco PPC: IS 1489
• Ramco PSC: IS 455
All bags are machine-stitched, batch-coded, and quality-verified.

Q: Where can I buy Ramco Cement at the best price?
You can buy Ramco Cement online at HeyBuildex with confidence. We provide:
• Fresh stock
• Direct-to-site delivery
• GST billing
• Support for bulk orders.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="ramco-header">
        <div className="ramco-header-content">
          <h1>Ramco Cement</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Cement</span> &gt;{" "}
            <span>Ramco Cement</span>
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <section className="ramco-main-container">
        {/* Sidebar */}
        <aside className="ramco-sidebar">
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
        <div className="ramco-content">
          <div className="ramco-box">
            {/* Hero Section */}
            <div className="ramco-hero">
              <div className="hero-image">
                <img src={ramcoMain} alt="Ramco Cement" />
              </div>
              <div className="hero-text">
                <p>
                  Are you searching for a trusted Ramco Cement supplier for your
                  residential, commercial, or industrial project? At HeyBuildEx, we
                  supply the complete range of Ramco Cement products, including Ramco
                  Supercrete and Ramco OPC 53 Grade, sourced directly from authorized
                  distributors. Our focus is on delivering quality, reliability, and
                  competitive pricing to ensure your construction stands the test of time.
                </p>
              </div>
            </div>

            {/* Cement Types */}
            <h2>Cement Types Available</h2>
            <div className="cement-types">
              <div className="cement-type-box">
                <img src={ramcoPPC} alt="Ramco PPC" />
                <h3>PPC - Portland Pozzolana Cement</h3>
                <p>
                  Ramco PPC is perfect for general construction, offering improved
                  durability and low permeability in harsh weather conditions.
                </p>
              </div>

              <div className="cement-type-box">
                <img src={ramcoSlag} alt="Ramco Slag" />
                <h3>Slag - Portland Slag Cement</h3>
                <p>
                  Ramco Slag Cement is ideal for coastal and marine structures, offering
                  high resistance to sulfate and chloride attacks for long-term durability.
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

export default RamcoCement;
