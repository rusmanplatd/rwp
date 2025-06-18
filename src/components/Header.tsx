import React from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="font-bold text-xl">
          <span className="text-blue-600">Dev</span>Portfolio
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#about" className="transition-colors hover:text-blue-600">About</a>
          <a href="#skills" className="transition-colors hover:text-blue-600">Skills</a>
          <a href="#projects" className="transition-colors hover:text-blue-600">Projects</a>
          <a href="#experience" className="transition-colors hover:text-blue-600">Experience</a>
          <a href="#contact" className="transition-colors hover:text-blue-600">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
} 