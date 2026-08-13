import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import MenuSection from "@/components/menu/MenuSection";
import Experience from "@/components/experience/Experience";
import Location from "@/components/location/Location";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MenuSection />
      <Experience />
      <Location />
      <Contact />
    </>
  );
}
