import { useEffect } from "react";
import Hero from "../components/Hero";
import About from "../sections/About";
import ServicesSection from "../sections/ServicesSection";
import HowWeWorkSection from "../sections/HowWeWorkSection";
import Products from "../sections/Beverages";
import Machines from "../sections/Machines";
import IndustriesSection from "../sections/IndustriesSection";
import WhyChooseUs from "../sections/WhyChooseUs";
import FounderSection from "../sections/FounderSection";
import Events from "../sections/Events";
import Contact from "../sections/Contact";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { scrollToId } from "../utils/scroll";

export default function Home() {
  useDocumentTitle(
    "SSN Café Enterprises | South Indian Coffee & Beverage Solutions",
  );

  useEffect(() => {
    const goToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      window.setTimeout(() => scrollToId(id), 120);
    };

    goToHash();
    window.addEventListener("hashchange", goToHash);
    return () => window.removeEventListener("hashchange", goToHash);
  }, []);

  return (
    <>
      <Hero />
      <About />
      <ServicesSection />
      <HowWeWorkSection />
      <Products />
      <Machines />
      <IndustriesSection />
      <WhyChooseUs />
      <FounderSection />
      <Events />
      <Contact />
    </>
  );
}
