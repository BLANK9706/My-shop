import Home from "./components/pages/Home";
import Navbar from "./components/Navbar";
import About from "./components/pages/About";
import Services from "./components/pages/Service";
import Contact from "./components/pages/Contact";
import Footer from "./components/pages/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <div className="relative my-12 flex items-center justify-center">
        <div className="w-full border-t border-gray-300"></div>
        <span className="absolute bg-white px-4 text-sm text-gray-500"></span>
      </div>

      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
export default App;
