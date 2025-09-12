import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyLandingPage from "./components/WhyLandingPage";
import Benefits from "./components/Benefits";
import Examples from "./components/Examples";
import CTA from "./components/CTA";

function App() {
  return (
    <div>
      <Navbar />
      <section id="hero">
        <Hero />
      </section>
      <section id="why">
        <WhyLandingPage />
      </section>
      <section id="benefits">
        <Benefits />
      </section>
      <section id="examples">
        <Examples />
      </section>
      <section id="cta">
        <CTA />
      </section>
    </div>
  );
}

export default App;
 