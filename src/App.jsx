import React from "react";
import NavigationBar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductSection from "./components/ProductSection";
import MarketplaceSection from "./components/MarketplaceSection";
import SocialMediaSection from "./components/SocialMediaSection";
import TestimonialSection from "./components/TestimonialSection";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <div>
      <NavigationBar />
      <HeroSection />
      <ProductSection />
      <MarketplaceSection />
      <SocialMediaSection />
      <TestimonialSection />
      <FooterSection />
    </div>
  );
}

export default App;
