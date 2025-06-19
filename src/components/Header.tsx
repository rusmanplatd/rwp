import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./ui/LanguageSwitcher";
import { useTranslation } from "react-i18next";

export function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { t } = useTranslation();

  // Scroll to section when nav link is clicked
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="font-bold text-xl">
          <Link to="/" className="flex items-center">
            <span className="text-blue-600">{t('portfolio.fullstack')}</span>{t('portfolio.softwareEngineer')}
          </Link>
        </div>
        {isHomePage ? (
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="transition-colors hover:text-blue-600">{t('portfolio.aboutMe')}</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }} className="transition-colors hover:text-blue-600">{t('portfolio.skills')}</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} className="transition-colors hover:text-blue-600">{t('projects.title')}</a>
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="transition-colors hover:text-blue-600">{t('services.title')}</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }} className="transition-colors hover:text-blue-600">{t('portfolio.experience')}</a>
            <Link to="/blog" className="transition-colors hover:text-blue-600">{t('blog.title')}</Link>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="transition-colors hover:text-blue-600">{t('contact.title')}</a>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/" className="transition-colors hover:text-blue-600">{t('common.home')}</Link>
            <Link to="/#projects" className="transition-colors hover:text-blue-600">{t('projects.title')}</Link>
            <Link to="/services" className="transition-colors hover:text-blue-600">{t('services.title')}</Link>
            <Link to="/blog" className="transition-colors hover:text-blue-600">{t('blog.title')}</Link>
          </nav>
        )}
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
} 