import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./UltratechCement.css";
import ultratechImg from "../../assets/Ultratech-ppc.png";
import ultratechPPC from "../../assets/Ultratech-ppc.png";
import ultratechSuper from "../../assets/Ultratech-super.png";

const UltratechCement = () => {
  const [activeTab, setActiveTab] = useState("description");

  const sectionsContent = {
    description: `Ultratech Cement (PPC and Super Grade) is engineered to deliver superior durability, workability, and long-term strength, making it the ideal choice for residential homes, commercial buildings, and infrastructure projects. At HeyBuildex, we supply fresh stock directly from Ultratech-authorized channels, ensuring top-quality cement for your every need—be it slab casting, plastering, masonry, or water-retaining structures.

Whether you're a builder, contractor, or homeowner, choose Ultratech PPC or Ultratech Super for crack-resistant, moisture-resistant, eco-friendly construction that stands the test of time.`,

    features: `Key Features of Ultratech PPC & Super Cement
Superior Long-Term Strength: Ultratech PPC and Super are blended cements made with fly ash, ensuring enhanced durability over time and reduced heat of hydration—ideal for mass concreting and hot weather concreting.
Improved Workability: Smooth mix and easy application allow for better plastering and masonry work. Fewer voids mean denser concrete with a sleek finish.
Moisture & Crack Resistance: Low permeability and shrinkage reduce the chances of surface cracks, making them perfect for coastal and high-humidity regions.
Eco-Friendly Composition: Fly ash utilization reduces environmental impact and contributes to greener construction practices.
Ideal for All Residential Applications: Perfect for slabs, beams, columns, brickwork, and internal/external plaster.
Extended Setting Time: Offers adequate time for mixing and placing, reducing construction errors and increasing quality control on-site.
Assured Quality with ISI Certification: Conforms to IS 1489 (Part 1) for Portland Pozzolana Cement. Uniform packaging with clear branding and batch details ensures trust and traceability.`,

    faqs: `Q: What is the difference between Ultratech PPC and Ultratech Super?
Both are blended cements. Ultratech PPC contains fly ash and is ideal for general construction, while Ultratech Super is specially formulated for durability and crack resistance in high-moisture areas.

Q: Which one is better for house construction – PPC or OPC?
For residential and general construction, PPC (like Ultratech PPC and Super) is better due to:
• Higher long-term strength
• Improved resistance to chemicals and weather
• Smooth plaster finish

Q: Where can I use Ultratech PPC or Super?
• RCC work (beams, slabs, columns)
• Brick/block masonry
• Wall plastering
• Foundations and footing
• Roofs and terraces
• Water tanks and basements

Q: Is Ultratech PPC suitable for water-logged or coastal areas?
Yes. The dense matrix and blended fly ash reduce permeability and protect against sulphate and chloride attacks—ideal for coastal or humid zones.

Q: How much cement is needed for a 1000 sq ft house?
Typically 300–400 bags depending on design and efficiency. Consult your contractor for an exact estimate.

Q: How can I be sure I’m buying genuine Ultratech Cement?
At HeyBuildEx, we ensure direct sourcing, sealed packaging, and ISI-certified bags with batch codes.

Q: What are the packaging options available?
Available in 50 Kg HDPE tamper-proof bags.

Q: Can I place bulk orders on HeyBuildEx?
Yes, we cater to individuals, contractors, and companies with bulk discounts.

Q: How is cement delivered from HeyBuildEx?
We offer on-time delivery, loading assistance, and GST billing.

Q: Is Ultratech PPC cost-effective?
Yes. It offers long-term durability and savings on finishing and maintenance.`,
  };

  return (
    <div>
      <Navbar />

      {/* Header */}
      <header className="ultra-header">
        <div className="ultra-header-content">
          <h1>Ultratech Cement</h1>
          <nav className="breadcrumb">
            <span>Home</span> &gt; <span>Cement</span> &gt;{" "}
            <span>Ultratech Cement</span>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <section className="ultra-main-container">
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

        {/* Content */}
        <div className="ultra-content">
          <div className="ultra-box">
            {/* Hero */}
            <div className="ultra-hero">
              <div className="hero-image">
                <img src={ultratechImg} alt="Ultratech Cement" />
              </div>
              <div className="hero-text">
                <p>
                  When it comes to building strong and sustainable structures,
                  Ultratech Cement remains the top choice for homeowners,
                  builders, and contractors. At HeyBuildEx, you can easily and
                  affordably buy Ultratech Cement online, with prompt delivery
                  and expert support to ensure smooth project execution.
                </p>
              </div>
            </div>

            {/* Cement Types */}
            <h2>Cement Types Available</h2>
            <div className="cement-types">
              <div className="cement-type-box">
                <img src={ultratechPPC} alt="Ultratech PPC" />
                <h3>Portland Pozzolana Cement</h3>
                <p>
                  Ultratech PPC (Portland Pozzolana Cement) offers better
                  workability and resistance to chemicals, making it ideal for
                  plastering, masonry, and environmental exposure.
                </p>
              </div>

              <div className="cement-type-box">
                <img src={ultratechSuper} alt="Ultratech Super" />
                <h3>Super Cement</h3>
                <p>
                  Ultratech Super Cement is designed for superior strength and
                  durability, making it perfect for high-performance structures
                  and long-lasting constructions.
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

export default UltratechCement;
