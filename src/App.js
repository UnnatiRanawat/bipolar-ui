import bg from "./assets/bg.png";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Features from "./components/Features";
import Contact from "./components/Contact";

function App() {
  return (
    <div style={{
      backgroundImage: `url(${bg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh"
    }}>
      <Navbar />
      <Hero />
      <Services />
      <Features />
      <Contact />
    </div>
  );
}

export default App;
