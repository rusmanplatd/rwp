import React from "react";

const Hero: React.FC = () => (
  <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-900 to-blue-600 text-white text-center px-4">
    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg">
      Hi, I'm <span className="text-teal-300">Your Name</span>
    </h1>
    <h2 className="text-2xl md:text-3xl font-medium mb-6">
      Full Stack Software Engineer
    </h2>
    <p className="max-w-xl text-lg md:text-xl mb-8 opacity-90">
      I build scalable web applications and deliver robust solutions using modern technologies across the stack.
    </p>
    <a
      href="#contact"
      className="inline-block bg-teal-400 hover:bg-teal-300 text-blue-900 font-bold py-3 px-8 rounded-full shadow-lg transition"
    >
      Contact Me
    </a>
  </section>
);

export default Hero;
