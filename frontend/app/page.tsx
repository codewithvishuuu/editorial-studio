import AboutStrip from "@/components/AboutStrip";
import FeaturedWork from "@/components/FeaturedWork";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Showreel from "@/components/Showreel";
import SocialLinks from "@/components/SocialLinks";
import Statement from "@/components/Statement";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Showreel />
        <FeaturedWork />
        <Statement />
        <Services />
        <AboutStrip />
        <SocialLinks />
      </main>
      <Footer />
    </>
  );
}
