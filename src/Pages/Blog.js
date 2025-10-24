import React from "react";
import "./Blog.css";

import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.png";
import blog3 from "../assets/blog3.png";
import blog4 from "../assets/blog4.png";
import blog5 from "../assets/blog5.png";
import blog6 from "../assets/blog6.png";
import blog7 from "../assets/blog7.png";
import blog8 from "../assets/blog8.png";
import blog9 from "../assets/blog9.png";
import blog10 from "../assets/blog10.png";
import blog11 from "../assets/blog11.png";
import blog12 from "../assets/blog12.png";
import blog13 from "../assets/blog13.png";
import blog14 from "../assets/blog14.png";
import blog15 from "../assets/blog15.png";
import blog16 from "../assets/blog16.png";
import blog17 from "../assets/blog17.png";
import blog18 from "../assets/blog18.png";
import blog19 from "../assets/blog19.png";
import blog20 from "../assets/blog20.png";
import blog21 from "../assets/blog21.png";

const blogData = [
  { title: "MS Beam Suppliers Near You | Buy Mild Steel Beams Online at Best Price", img: blog1 },
  { title: "MS Chequered Plates Supplier Hyderabad – Quality, Reliability & Trusted Service with HeyBuildex", img: blog2 },
  { title: "MS Square Pipe Dealer Visakhapatnam – Your Trusted Source for Quality Steel at Heybuildex", img: blog3 },
  { title: "MS Beams Suppliers in Vijayawada – Trusted Source for Quality Structural Steel", img: blog4 },
  { title: "MS Plates Dealer in Visakhapatnam – Your Trusted Partner for Quality Steel", img: blog5 },
  { title: "Structural Steel Supplier in Hyderabad – Building Strong Foundations with Heybuildex", img: blog6 },
  { title: "MS Rectangular Pipe – Strength, Versatility, and Applications in Modern Construction", img: blog7 },
  { title: "MS Chequered Plates: Strength, Safety, and Versatility in Structural Applications", img: blog8 },
  { title: "MS Round Pipe: Strength, Versatility, and Reliability in Structural Steel", img: blog9 },
  { title: "MS Angles in Structural Steel: A Complete Guide", img: blog10 },
  { title: "MS Round Bars: Strength, Versatility, and Value for Every Construction Project", img: blog11 },
  { title: "MS Square Pipe: A Reliable Choice for Modern Construction & Fabrication", img: blog12 },
  { title: "Complete Guide to MS Beams: Types, Uses & Benefits", img: blog13 },
  { title: "MS Flats in Structural Steel: The Versatile Solution for Strong and Cost-Effective Construction", img: blog14 },
  { title: "MS Plates in Structural Steel: Properties, Uses, Prices & Smart Buying Guide", img: blog15 },
  { title: "Structural Steel in Construction: The Ultimate Guide for Builders, Contractors, and Smart Buyers (2025)", img: blog16 },
  { title: "Steel Prices Are Rising – Buy TMT Bars at the Best Rates Online with Heybuildex", img: blog17 },
  { title: "Build Smarter with Cement and RMC from Heybuildex: A Complete Guide", img: blog18 },
  { title: "Construction Steel vs Structural Steel: What’s the Difference and Which One Do You Need?", img: blog19 },
  { title: "Steel Structures: The Power of Structural Steel in Modern Construction", img: blog20 },
  { title: "HeyBuildex: Your One-Stop Online Shop for Construction Materials and Equipment Rentals", img: blog21 },
];

const Blogs = () => {
  return (
    <div className="blogs-section">
      <div className="blogs-header">
        <h1>Blogs</h1>
      </div>
      <div className="blogs-grid">
        {blogData.map((blog, index) => (
          <div key={index} className="blog-card">
            <div className="blog-image-container">
              <img src={blog.img} alt={blog.title} className="blog-image" />
            </div>
            <h3 className="blog-title">{blog.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
