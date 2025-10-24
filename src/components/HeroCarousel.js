import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
import "../styles/HeroCarousel.css";
import slide1 from "../assets/bnr-1.jpg";
import slide2 from "../assets/bnr-2.jpg";
import slide3 from "../assets/bnr-3.jpg";

const slides = [
  {
    image: slide1,
    title: "Your Trusted Building Material Partner",
    subtitle:
      "We deliver top-quality construction materials on time and at the best price.",
    buttonText: "Explore",
    link: "/products", 
  },
  {
    image: slide2,
    title: "ISO Certified Products",
    subtitle: "Quality and safety standards guaranteed for all your projects.",
    buttonText: "Explore",
    link: "/products",
  },
  {
    image: slide3,
    title: "Expert Support Team",
    subtitle: "We provide assistance at every step of your construction journey.",
    buttonText: "Explore",
    link: "/products",
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () =>
    setCurrentSlide((currentSlide - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setCurrentSlide((currentSlide + 1) % slides.length);

  return (
    <section className="hb-hero" aria-label="Hero Carousel">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hb-slide ${index === currentSlide ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hb-slide-overlay" />
          <div className="hb-slide-content">
            <h1>{slide.title}</h1>
            <p>{slide.subtitle}</p>
            
            <Link to={slide.link} className="hb-explore-btn">
              {slide.buttonText}
            </Link>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="hb-arrow hb-arrow-left"
        onClick={prevSlide}
        aria-label="Previous Slide"
      >
        &lt;
      </button>
      <button
        type="button"
        className="hb-arrow hb-arrow-right"
        onClick={nextSlide}
        aria-label="Next Slide"
      >
        &gt;
      </button>
    </section>
  );
}
