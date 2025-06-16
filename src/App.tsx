import React from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

const Navbar: React.FC = () => (
  <nav className="fixed w-full z-10 bg-white/80 backdrop-blur border-b border-blue-100 shadow-sm">
    <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
      <span className="text-xl font-bold text-blue-900">Your Name</span>
      <ul className="flex space-x-6 text-blue-800 font-semibold">
        <li>
          <a href="#about" className="hover:text-teal-500 transition">About</a>
        </li>
        <li>
          <a href="#skills" className="hover:text-teal-500 transition">Skills</a>
        </li>
        <li>
          <a href="#projects" className="hover:text-teal-500 transition">Projects</a>
        </li>
        <li>
          <a href="#experience" className="hover:text-teal-500 transition">Experience</a>
        </li>
        <li>
          <a href="#contact" className="hover:text-teal-500 transition">Contact</a>
        </li>
      </ul>
    </div>
  </nav>
);

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

export default App;
