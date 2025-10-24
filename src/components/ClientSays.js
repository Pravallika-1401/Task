import React, { useState, useEffect } from "react";
import "../styles/ClientSays.css";

const clients = [
  {
    quote:
      "A great company to work with. They deliver quality TMT bars on the exact date and time we request. Pricing is competitive and budget-friendly. I highly recommend them to others in the infrastructure and real estate sectors.",
    author: "— Mr. Sarath Kumar, PRECA Solutions India Pvt. Ltd.",
  },
  {
    quote:
      "HeyBuildEX has played a key role in the success of our construction projects. Their steel quality is top-notch — unmatched in strength, durability, and precision.",
    author: "— Mr. Anil Reddy, Chief Engineer, Green Engineering Solutions",
  },
  {
    quote:
      "We’ve partnered with many steel suppliers, but HeyBuildEX truly stands out for their consistency and dependability. Their customer service is exceptional.",
    author: "— Kiran Kumar, CEO, Skyline Construction",
  },
  {
    quote:
      "We appreciate HeyBuildEX for their focus on innovation and sustainable steel solutions. Their eco-friendly approach aligns seamlessly with our company’s values.",
    author: "— P. Chowdary, Operations Director, Heavy Industries Inc",
  },
  {
    quote:
      "HeyBuildEX provided outstanding service that helped me complete my project ahead of schedule. Truly impressive support!",
    author: "— Mr. Acharya (Justdial Client)",
  },
];

export default function ClientSays() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % clients.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? clients.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex((currentIndex + 1) % clients.length);
  };

  return (
    <section className="client-section">
      <div className="client-overlay">
        <h2>What Our Clients Say?</h2>

        <div className="client-content fade">
          <span className="arrow arrow-left" onClick={prevSlide}>
            &#10094;
          </span>

          <p className="client-quote">“{clients[currentIndex].quote}”</p>

          <span className="arrow arrow-right" onClick={nextSlide}>
            &#10095;
          </span>
        </div>

        <p className="client-author">{clients[currentIndex].author}</p>

        <div className="client-dots">
          {clients.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}
