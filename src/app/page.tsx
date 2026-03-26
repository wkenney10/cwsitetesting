import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Impact from "@/components/Impact";
import Partners from "@/components/Partners";
import DirectorMessage from "@/components/DirectorMessage";
import Donate from "@/components/Donate";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Programs />
        <Impact />
        <Partners />
        <DirectorMessage />
        <Donate />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
