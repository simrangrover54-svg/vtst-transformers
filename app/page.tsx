import Hero from "../components/Hero";
import Navbar from "../sections/Navbar";
import About from "../sections/About";
import Products from "../sections/Products";
import WhyChooseUs from "../sections/WhyChooseUs";
import Gallery from "../sections/Gallery";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden">

      <Navbar />

      <Hero />

      <About />

      <Products />

      <WhyChooseUs />

      <Gallery />

      <Footer />

    </main>
  );
}