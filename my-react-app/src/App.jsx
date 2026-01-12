import React from "react";
import Header from "./Components/Header"; // ✅ Import Header component
import About from "./Components/About";
import Footer from "./Components/Footer";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";

const App = () => {
  return (
    <div className="w-full overflow-hidden">
      <Header /> {/* ✅ Added Header component */}
      <About />
      <Testimonials />
        <Contact />
      <Footer />
    
    </div>
  );
};

export default App;
