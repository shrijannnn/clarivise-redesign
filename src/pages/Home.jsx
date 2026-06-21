import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import Features from "../components/Features/Features";
import Testimonials from "../components/Testimonials/Testimonials";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";

function Home() {
    return (
        <>
          <Navbar />
          <Hero />
          <About />
          <Services />
          <Features />
          <Testimonials />
          <Contact />
          <Footer />
        </>
      );
}

export default Home;