import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Common Components
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Home Page Sections
import HeroCarousel from "./components/HeroCarousel";
import WelcomeSection from "./components/WelcomeSection";
import OurProducts from "./components/OurProducts";
import HomeSections from "./components/HomeSections";
import ClientSays from "./components/ClientSays";
import OurReach from "./components/OurReach";

// Pages
import AboutUs from "./Pages/AboutUs";
import Contact from "./Pages/Contact";
import Blog from "./Pages/Blog";
import RMC from "./Pages/RMC";
import InfraRentals from "./Pages/InfraRentals";
import Safety from "./Pages/Safety";

// Steel Pages
import TmtBars from "./Pages/Steel/ConstructionSteel/TmtBars";
import BindingWire from "./Pages/Steel/ConstructionSteel/BindingWire";
import MSChannel from "./Pages/Steel/StructuralSteel/MsChannel";
import MSPlate from "./Pages/Steel/StructuralSteel/MsPlate";
import MSAngle from "./Pages/Steel/StructuralSteel/MsAngle";
import MSFlat from "./Pages/Steel/StructuralSteel/MsFlat";
import MSIBeam from "./Pages/Steel/StructuralSteel/MSIBeam";
import MSRoundRod from "./Pages/Steel/StructuralSteel/MSRoundRod";
import MSRoundPipe from "./Pages/Steel/StructuralSteel/MSRoundPipe";
import MSSquarePipe from "./Pages/Steel/StructuralSteel/MSSquarePipe";
import MSRectangularPipe from "./Pages/Steel/StructuralSteel/MSRectangularPipe";
import MSChequeredPlate from "./Pages/Steel/StructuralSteel/MSChequeredPlate";
import RoofingSheet from "./Pages/Steel/StructuralSteel/RoofingSheet";

// Cement Pages
import UltratechCement from "./Pages/Cement/UltratechCement";
import MahaCement from "./Pages/Cement/MahaCement";
import RamcoCement from "./Pages/Cement/RamcoCement";
import SagarCement from "./Pages/Cement/SagarCement";

import "./App.css";

// Page wrapper
const PageWrapper = ({ children }) => (
  <>
    <Header />
    <Navbar />
    {children}
    <Footer />
  </>
);

// Home Page
function HomePage() {
  return (
    <>
      <Header />
      <Navbar />
      <HeroCarousel />
      <WelcomeSection />
      <OurProducts />
      <HomeSections />
      <ClientSays />
      <OurReach />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* About */}
        <Route path="/about-us" element={<PageWrapper><AboutUs /></PageWrapper>} />
     

        

        {/* Steel Pages */}
        <Route path="/steel/construction/tmt-bars" element={<PageWrapper><TmtBars /></PageWrapper>} />
        <Route path="/steel/construction/BindingWire" element={<PageWrapper><BindingWire /></PageWrapper>} />
        <Route path="/steel/structural/ms-channel" element={<PageWrapper><MSChannel /></PageWrapper>} />
        <Route path="/steel/structural/ms-plate" element={<PageWrapper><MSPlate /></PageWrapper>} />
        <Route path="/steel/structural/ms-angle" element={<PageWrapper><MSAngle /></PageWrapper>} />
        <Route path="/steel/structural/ms-flat" element={<PageWrapper><MSFlat /></PageWrapper>} />
        <Route path="/steel/structural/ms-i-beam" element={<PageWrapper><MSIBeam /></PageWrapper>} />
        <Route path="/steel/structural/ms-round-rod" element={<PageWrapper><MSRoundRod /></PageWrapper>} />
        <Route path="/steel/structural/ms-round-pipe" element={<PageWrapper><MSRoundPipe /></PageWrapper>} />
        <Route path="/steel/structural/ms-square-pipe" element={<PageWrapper><MSSquarePipe /></PageWrapper>} />
        <Route path="/steel/structural/ms-rectangular-pipe" element={<PageWrapper><MSRectangularPipe /></PageWrapper>} />
        <Route path="/steel/structural/ms-chequered-plate" element={<PageWrapper><MSChequeredPlate /></PageWrapper>} />
        <Route path="/steel/structural/roofing-sheet" element={<PageWrapper><RoofingSheet /></PageWrapper>} />

        {/* Cement Pages */}
        <Route path="/cement/ultratech" element={<PageWrapper><UltratechCement /></PageWrapper>} />
        <Route path="/cement/maha" element={<PageWrapper><MahaCement /></PageWrapper>} />
        <Route path="/cement/ramco" element={<PageWrapper><RamcoCement /></PageWrapper>} />
        <Route path="/cement/sagar" element={<PageWrapper><SagarCement /></PageWrapper>} />

        {/* Other Pages */}
        <Route path="/rmc" element={<PageWrapper><RMC /></PageWrapper>} />
        <Route path="/infra-rentals" element={<PageWrapper><InfraRentals /></PageWrapper>} />
        <Route path="/safety" element={<PageWrapper><Safety /></PageWrapper>} />
        <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
       
      </Routes>
    </Router>
  );
}

export default App;
