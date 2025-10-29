import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans bg-white text-gray-900 min-h-screen relative overflow-x-hidden">
      
      <div className="absolute top-0 -left-64 w-96 h-96 bg-purple-200 rounded-full opacity-30 filter blur-3xl -z-10"></div>
      <div className="absolute top-72 -right-64 w-96 h-96 bg-blue-200 rounded-full opacity-30 filter blur-3xl -z-10"></div>
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-pink-200 rounded-full opacity-20 filter blur-3xl -z-10"></div>

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero /> 
          <About />
          <Skills />
          <Portfolio />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
