import HeroSection from "./components/HeroSection";
import Stagger from "./components/Stagger";
import ParallaxSection from "./components/ParallaxSection";
import MutedBronze from "./components/MutedBronze";
import Tecnocafe from "./components/Tecnocafe";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Stagger />
      <ParallaxSection />
      <MutedBronze />
      <Tecnocafe />
      <Footer />
    </>
  );
}
