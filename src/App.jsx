import React, {useRef} from "react";
import "./App.css"; // global CSS
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CardsSection from "./components/CardsSection";
import Footer from "./components/Footer";
import TopBar from "./components/TopBar";
import Price_Calculators from "./components/Price_Calculators.jsx";
import Modular from "./components/Modular.jsx";
import Portfolio from "./components/Porfolio.jsx";
import ClientReviews from "./components/ClientReviews.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import ThreeCardsHero from "./components/What_to_expect.jsx";
import Step2Concept from "./components/Step2.jsx";
import Step3Schedule from "./components/step3.jsx";
function App() {
  const howItWorksRef = useRef(null);

   const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-poppins bg-white text-gray-800 m-0 p-0">
      <TopBar />
      <Navbar scrollToHowItWorks={scrollToHowItWorks}/>
      <Hero />
      <CardsSection />
      <Price_Calculators />
      <Modular/>
      <Portfolio/>
      <ClientReviews/>
      <HowItWorks/>
      <ThreeCardsHero ref={howItWorksRef}/>
      <Step2Concept/>
      <Step3Schedule/>
      <Footer />
    </div>
  );
}

export default App;
