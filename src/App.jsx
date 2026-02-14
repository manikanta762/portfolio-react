import React, { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import "./index.css";
import Home from "./components/sections/Home";
import MobileMenu from "./components/MobileMenu";
import Navbar from "./components/Navbar";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
const App = () => {
  const [isloaded, setIsloaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div>
      {!isloaded && <LoadingScreen onComplete={() => setIsloaded(true)} />}
      {""}
      <div
        className={`min-h-screen transition-opacity duration-700 ${isloaded ? "opacity-100" : "opacity-0"} bg-black text-gray-100`} >

          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <Home />
          <About />
          <Projects/>
          <Contact />
        </div>
    </div>
  );
};

export default App;
