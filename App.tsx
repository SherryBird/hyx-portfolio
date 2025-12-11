import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Experience />
        <Education />
        <Skills />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;