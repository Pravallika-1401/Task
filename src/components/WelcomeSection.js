import React from "react";
import "../styles/WelcomeSection.css";

export default function WelcomeSection() {
  return (
    <section className="hb-welcome" id="about">
      <div className="hb-welcome-container">
        <div className="hb-welcome-text">
          <h2>Welcome to <br /><span className="text1">HeyBuild</span>EX</h2>
          <p>
            HeyBuildEX is your trusted partner for construction materials and 
            equipment. We provide top-quality products with timely delivery,
            ensuring reliability for all your projects. Our expert team
            supports you throughout the construction process, making your
            experience seamless and efficient.
          </p>
          {/* Explore Button */}
          <a href="#products" className="hb-explore-btn">
            Explore Products
          </a>
        </div>
        <div className="hb-welcome-image">
          <img
            src={require("../assets/welcome.jpg")}
            alt="Welcome to HeyBuildEX"
          />
        </div>
      </div>
    </section>
  );
}
