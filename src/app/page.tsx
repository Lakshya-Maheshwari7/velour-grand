import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function Divider() {
  return (
    <div className="w-full flex justify-center py-8 bg-[#070b24]">
      <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden w-full relative">
      <Navbar />
      <Hero />
      <About />
      <Divider />
      <Rooms />
      <Divider />
      <Amenities />
      <Divider />
      <Gallery />
      <Divider />
      <Testimonials />
      <Divider />
      <Awards />
      <Divider />
      <Contact />
      <Footer />
    </main>
  );
}
