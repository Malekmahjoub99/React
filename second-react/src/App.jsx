import Cards from "./components/Cards";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";

const App = () => {
  return (
    <div className="bg-light">
      <Navigation />
      <Hero />
      <Features />
      <Cards />
      <Footer />
    </div>
  );
};

export default App;
