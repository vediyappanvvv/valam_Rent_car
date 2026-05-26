import CarListings from "./components/CarListings";
import Destinations from "./components/Destinations";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MiddleCTA from "./components/MiddleCTA";
import PopularBrands from "./components/PopularBrands";
import PromoOffers from "./components/PromoOffers";
import StatsBar from "./components/StatsBar";
import Testimonials from "./components/Testimonials";
import WhyValam from "./components/WhyValam";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <main>        
        <CarListings />
        <StatsBar />
        <WhyValam />
        <MiddleCTA />
        <Testimonials />
        <PopularBrands />
        <FAQ />
        <Destinations />
      </main>
      <Footer />
    </div>
  );
}

export default App;
