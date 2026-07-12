import Navbar from "./components/Navbar.jsx";
import BlendProgress from "./components/BlendProgress.jsx";
import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Menu from "./components/Menu.jsx";
import About from "./components/About.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

function App() {
  return (
    <>
      <Navbar />
      <BlendProgress />
      <CartDrawer />
      <main>
        <Hero />
        <HowItWorks />
        <Menu />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
