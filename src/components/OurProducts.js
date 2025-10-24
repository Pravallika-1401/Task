import React from 'react';
import '../styles/OurProducts.css';


// Import images first
import tmtBars from '../assets/tmt-bars.jpg';
import bindingWire from '../assets/binding-wire.jpg';
import msChannel from '../assets/ms-channel.jpg';
import msPlate from '../assets/ms-plate.jpg';
import msAngle from '../assets/ms-angles.jpg';
import iBeam from '../assets/i-beam.jpg';
import msSquarePipe from '../assets/ms-square-pipe.jpg';
import roofingSheets from '../assets/roofing-sheets.jpg';
import cement from '../assets/cement.png';
import rmc from '../assets/rmc.jpg';
import infraRental from '../assets/infra-rental.jpg';
import safetyGear from '../assets/safety.jpg';


const products = [
  { name: 'TMT Bars', image: tmtBars, link: '/steel/tmt-bars' },
  { name: 'Binding Wire', image: bindingWire, link: '/steel/binding-wire' },
  { name: 'MS Channel', image: msChannel, link: '/steel/ms-channel' },
  { name: 'MS Plate', image: msPlate, link: '/steel/ms-plate' },
  { name: 'MS Angle', image: msAngle, link: '/steel/ms-angle' },
  { name: 'I Beam', image: iBeam, link: '/steel/i-beam' },
  { name: 'MS Square Pipe', image: msSquarePipe, link: '/steel/ms-square-pipe' },
  { name: 'Roofing Sheets', image: roofingSheets, link: '/steel/roofing-sheets' },
  { name: 'Cement', image: cement, link: '/cement' },
  { name: 'RMC', image: rmc, link: '/rmc' },
  { name: 'Infra Rentals', image: infraRental, link: '/infra-rentals' },
  { name: 'Safety Gear', image: safetyGear, link: '/safety' },
];

export default function OurProducts() {
  return (
    <section className="hb-products">
      <h2>Our Products</h2>
      <div className="hb-product-grid">
        {products.map((product, index) => (
          <div key={index} className="hb-product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>

          </div>
        ))}
      </div>
    </section>
  );
}
