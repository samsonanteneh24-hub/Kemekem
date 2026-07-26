import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Team from "./components/Team";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileBookingBar from "./components/MobileBookingBar";

export default function App() {
  return (
    <div className="relative min-h-screen bg-matte-black text-soft-white overflow-x-hidden">
      <Navbar />
      <main className="pb-24 lg:pb-0">
        <Hero />
        <About />
        <Services />
        <Team />
        <Gallery />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <MobileBookingBar />
    </div>
  );
}
