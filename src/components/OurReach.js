import React from "react";
import "../styles/OurReach.css";


// icon images
import Icon1 from "../assets/ClientIcon.png";
import Icon2 from "../assets/PincodeIcon.png";
import Icon3 from "../assets/StateIcon.png";

const OurReach = () => {
  return (
    <div>
      {/* Our Reach Section */}
      <section className="our-reach">
        <h2>Our Reach Across India</h2>
        <div className="reach-boxes">
          <div className="reach-box">
            <img src={Icon1} alt="Locations" className="reach-icon" />
            <h3>65+</h3>
            <p>No. of Clients Served</p>
          </div>
          <div className="reach-box">
            <img src={Icon2} alt="Projects" className="reach-icon" />
            <h3>128+</h3>
            <p>No. of Pincodes Delivered</p>
          </div>
          <div className="reach-box">
            <img src={Icon3} alt="Delivery" className="reach-icon" />
            <h3>06</h3>
            <p>No. of States</p>
          </div>
        </div>
      </section>

      {/* Request a Free Quotation Form */}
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

          <textarea placeholder="Message" rows="5"></textarea>

          <button type="submit">Submit Request</button>
        </form>
      </section>
    </div>
  );
};

export default OurReach;
