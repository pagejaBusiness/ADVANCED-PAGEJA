import { useState } from "react";
import "./App.css";
import Hero from "./components/Hero";
import WhyLandingPage from "./components/WhyLandingPage";
import Benefits from "./components/Benefits";
import Examples from "./components/Examples";
import CTA from "./components/CTA";
function App() {
  return (
    <div>
      <Hero />
      <WhyLandingPage />
      <Benefits />
      <Examples />
      <CTA />
    </div>
  );
}

export default App;
