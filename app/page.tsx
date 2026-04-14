import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import BentoGrid from "@/components/BentoGrid";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import DarkModeToggle from "@/components/DarkModeToggle";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <About />
        <BentoGrid />
        <Timeline />
      </main>
      <Contact />
      <DarkModeToggle />
    </>
  );
}
