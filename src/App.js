import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/navbar";
import Intro from "./components/intro/intro";
import Skills from "./components/skills/skills";
import Works from "./components/works/works";
import Contact from "./components/contact/contact";
import TechStack from "./components/tech stack/techstack";
import OpenSource from "./components/opensource/opensource";
import CustomCursor from "./components/cursor/CustomCursor";
import ScrollExperience from "./components/scrollExperience/ScrollExperience";

function Home() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [navbarReady, setNavbarReady] = useState(reducedMotion);
  const [introFinished, setIntroFinished] = useState(reducedMotion);

  return (
    <div className="main-container">
      <Navbar introReady={navbarReady} />
      <Intro
        onNavbarReveal={() => setNavbarReady(true)}
        onIntroFinish={() => setIntroFinished(true)}
      />
      <Skills />
      <TechStack />
      <OpenSource />
      <Works />
      <Contact />
      <ScrollExperience visible={introFinished} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
