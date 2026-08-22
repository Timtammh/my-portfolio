import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import WebsiteReference from "@/components/WebsiteReference";
import ImageGallery from "@/components/ImageGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <WebsiteReference />
      <ImageGallery />
      <Contact />
      <Footer />
    </main>
  );
}
