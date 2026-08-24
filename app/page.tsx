import Nav from "@/components/Nav";
import About from "@/components/About";
import BentoGrid from "@/components/BentoGrid";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <About />
        <BentoGrid />
        <Timeline />
      </main>
      <Contact />
    </>
  );
}
