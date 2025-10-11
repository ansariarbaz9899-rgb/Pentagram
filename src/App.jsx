import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import TopBar from "./components/TopBar";
import Footer from "./components/Footer";
import ServiceMain from "./components/Aboutus"
import InteriorLandingPage from "./components/service"
// Components
import Hero from "./components/Hero";
import CardsSection from "./components/CardsSection";
import Price_Calculators from "./components/Price_Calculators";
import Modular from "./components/Modular";
import Portfolio from "./components/Porfolio";
import ClientReviews from "./components/ClientReviews";
import InteriorSection from "./components/designIdeas";
// How It Works
import JourneyCarousel from "./components/JourneyCarousel";
import Projects from "./components/projects";
import MagazinePage from "./components/magazine"
import ModularJourney from "./components/modularjourney"
import HeaderOptions  from "./components/options"
import OfferingsPricing from "./components/plannings";
import "./App.css";
import BannerCarousel from "./components/banner";

function App() {
  return (
    <Router>
      <div className="font-poppins bg-white text-gray-800 m-0 p-0">
        <TopBar />
        <Navbar />

        <Routes>
          {/* Homepage */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <BannerCarousel/>
                <CardsSection />
                <Price_Calculators />
                <Modular />
                <Portfolio />
                <ClientReviews />
              
               
              </>
            }
          />

          {/* How It Works Page */}
          <Route path="/how-it-works" element={<JourneyCarousel />} />
           {/* About Us Page */}
  <Route path="/about" element={<ServiceMain />} />
  Service Page
<Route path="/service" element={<InteriorLandingPage />} />
{/* Projects Page */}
<Route path="/projects" element={<Projects />} />

            {/* Design Ideas Page */}
<Route path="/design-ideas" element={<InteriorSection />} />
{/* Magazine Page */}
<Route path="/magazine" element={<MagazinePage />} />

{/* Modular Journey Page */}
<Route path="/modular-journey" element={<ModularJourney />} />

<Route path="/options" element={<HeaderOptions />} />
<Route path="/offerings" element={<OfferingsPricing />} />        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
