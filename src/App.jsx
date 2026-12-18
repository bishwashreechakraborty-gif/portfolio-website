import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialBar from './components/SocialBar';
import SignatureMotif from './components/motion/SignatureMotif';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#FAF9F5] min-h-screen text-[#1E1E1E] selection:bg-[#EAE4FA] selection:text-[#1E1E1E] relative">
        <Navbar />
        <SocialBar />
        <SignatureMotif />

        <main>
          <Hero />
          <About />
          <TechStack />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
