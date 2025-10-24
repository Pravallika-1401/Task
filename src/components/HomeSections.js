import React from "react";
import "../styles/HomeSections.css";

// === Brands ===
import vizag from "../assets/vizag_steel.png";
import sail from "../assets/sail.png";
import tata from "../assets/tata.png";
import jsw from "../assets/jsw.png";
import jindal from "../assets/jindal.png";
import radha from "../assets/radha.png";
import mangal from "../assets/mangal.png";
import simhadri from "../assets/simhadri.png";
import ultratech from "../assets/ultratech.png";
import maha from "../assets/maha.png";
import ramco from "../assets/ramco.jpeg";
import sagar from "../assets/sagar.svg";

// === Trusted By Projects ===
import indianNavy from "../assets/indian-navy.png";
import vizagPort from "../assets/vizag-port.png";
import voPort from "../assets/vo-port.png";
import ksPort from "../assets/ks-port.png";
import jswPort from "../assets/jsw-port.png";
import bhogapuram from "../assets/bhogapuram.jpg";
import gopalpurPorts from "../assets/gopalpur-ports.jpg";
import nhai from "../assets/nhai.png";
import inorbit from "../assets/inorbit-vsp.png";
import nptc from "../assets/nptc.jpeg";
import scr from "../assets/scr.jpeg";

// === Sectors We Serve ===
import roads from "../assets/roads.png";
import railways from "../assets/railways.png";
import airports from "../assets/airports.png";
import realestate from "../assets/real-estate.png";
import industries from "../assets/industries.jpg";
import ports from "../assets/ports.png";
import powerplant from "../assets/power.jpeg";

// === Our Clients ===
import kims from '../assets/kims.png';
import aurobindo from '../assets/aurobindo.png';
import pavilion from '../assets/pavilion.png';
import vpr from '../assets/vpr.png';
import mamaHome from '../assets/mama-home.png';
import kargwal from '../assets/kargwal.jpg';
import sriChakra from '../assets/sri-chakra.png';
import pv from '../assets/pv.png';
import vaishno from '../assets/vaishno.png';
import ashoka from '../assets/ashoka.jpg';
import mip from '../assets/mip.jpg';

export default function HomeSections() {
  const brands = [
    vizag, sail, tata, jsw, jindal, radha, mangal, simhadri, ultratech, maha, ramco, sagar
  ];

  const projects = [
    indianNavy, vizagPort, voPort, ksPort, jswPort, bhogapuram, gopalpurPorts, nhai, inorbit, nptc, scr
  ];

  const sectors = [
    { title: "Roads", image: roads },
    { title: "Railways", image: railways },
    { title: "Airports", image: airports },
    { title: "Real Estate", image: realestate },
    { title: "Industries", image: industries },
    { title: "Ports", image: ports },
    { title: "Power Plant", image: powerplant },
  ];

  const clients = [
    kims, aurobindo, pavilion, vpr, mamaHome, kargwal, sriChakra, pv, vaishno, ashoka, mip
  ];

  return (
    <div>
      {/* Brands Section */}
      <section className="section brands">
        <h2>Brands We Supply</h2>
        <div className="marquee">
          <div className="marquee-track">
            {brands.concat(brands).map((logo, idx) => (
              <div key={idx} className="card"><img src={logo} alt="Brand" /></div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Projects */}
      <section className="section projects">
        <h2>Trusted by Leading Projects</h2>
        <div className="grid">
          {projects.map((proj, idx) => (
            <div key={idx} className="card"><img src={proj} alt="Project" /></div>
          ))}
        </div>
      </section>

      {/* Sectors We Serve */}
      <section className="section sectors">
        <h2>Sectors We Serve</h2>
        <div className="grid sectors-grid">
          {sectors.map((sector, idx) => (
            <div key={idx} className="sector-card">
              <img src={sector.image} alt={sector.title} />
              <h3>{sector.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Our Clients */}
      <section className="section clients">
        <h2>Our Clients</h2>
        <div className="marquee">
          <div className="marquee-track">
            {clients.concat(clients).map((logo, idx) => (
              <div key={idx} className="card"><img src={logo} alt="Client" /></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
