import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./ui/LanguageSwitcher";
import { useTranslation } from "react-i18next";

// Prefetch routes on hover
const usePrefetchOnHover = () => {
  const prefetchRoute = (path: string) => {
    switch (path) {
      case '/blog':
        import('../pages/blog/BlogPage').catch(() => {});
        break;
      case '/services':
        import('../pages/ServicesPage').catch(() => {});
        break;
      case '/skills':
        import('../pages/SkillsPage').catch(() => {});
        break;
      case '/mermaid-test':
        import('./blog/MermaidTest').catch(() => {});
        break;
      case '/night-sky':
        import('../pages/night-sky').catch(() => {});
        break;
      default:
        // Do nothing for other routes
        break;
    }
  };

  return prefetchRoute;
};

// Enhanced Link component with prefetching
const PrefetchLink = ({ to, children, onClick, className }: { to: string; children: React.ReactNode; onClick?: () => void; className?: string }) => {
  const prefetchRoute = usePrefetchOnHover();
  
  const handleMouseEnter = () => {
    prefetchRoute(to);
  };
  
  return (
    <Link 
      to={to} 
      className={className}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </Link>
  );
};

export function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { t } = useTranslation(['common', 'projects', 'blog', 'services', 'skills']);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll to section when nav link is clicked
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="font-bold text-xl">
            <Link to="/" className="flex items-center">
              <span className="text-blue-600">{t('common:portfolio.fullstack')}</span>{t('common:portfolio.softwareEngineer')}
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          {isHomePage ? (
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="transition-colors hover:text-blue-600">{t('common:portfolio.aboutMe')}</a>
              <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }} className="transition-colors hover:text-blue-600">{t('common:portfolio.skills')}</a>
              <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} className="transition-colors hover:text-blue-600">{t('projects:title')}</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="transition-colors hover:text-blue-600">{t('services:title')}</a>
              <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }} className="transition-colors hover:text-blue-600">{t('common:portfolio.experience')}</a>
              <PrefetchLink to="/blog" className="transition-colors hover:text-blue-600">{t('blog:title')}</PrefetchLink>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="transition-colors hover:text-blue-600">Contact</a>
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <PrefetchLink to="/" className="transition-colors hover:text-blue-600">{t('common:home')}</PrefetchLink>
              <PrefetchLink to="/#projects" className="transition-colors hover:text-blue-600">{t('projects:title')}</PrefetchLink>
              <PrefetchLink to="/skills" className="transition-colors hover:text-blue-600">{t('skills:pageTitle')}</PrefetchLink>
              <PrefetchLink to="/services" className="transition-colors hover:text-blue-600">{t('services:title')}</PrefetchLink>
              <PrefetchLink to="/blog" className="transition-colors hover:text-blue-600">{t('blog:title')}</PrefetchLink>
              <PrefetchLink to="/night-sky" className="transition-colors hover:text-blue-600">Night Sky</PrefetchLink>
              <PrefetchLink to="/mermaid-test" className="transition-colors hover:text-blue-600">Mermaid</PrefetchLink>
            </nav>
          )}

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            
            {/* Mobile menu button */}
            <button 
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                className="w-6 h-6"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 py-3">
            {isHomePage ? (
              <nav className="flex flex-col space-y-3">
                <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="py-2 transition-colors hover:text-blue-600">{t('common:portfolio.aboutMe')}</a>
                <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }} className="py-2 transition-colors hover:text-blue-600">{t('common:portfolio.skills')}</a>
                <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} className="py-2 transition-colors hover:text-blue-600">{t('projects:title')}</a>
                <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="py-2 transition-colors hover:text-blue-600">{t('services:title')}</a>
                <a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }} className="py-2 transition-colors hover:text-blue-600">{t('common:portfolio.experience')}</a>
                <PrefetchLink to="/blog" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">{t('blog:title')}</PrefetchLink>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="py-2 transition-colors hover:text-blue-600">Contact</a>
              </nav>
            ) : (
              <nav className="flex flex-col space-y-3">
                <PrefetchLink to="/" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">{t('common:home')}</PrefetchLink>
                <PrefetchLink to="/#projects" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">{t('projects:title')}</PrefetchLink>
                <PrefetchLink to="/skills" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">{t('skills:pageTitle')}</PrefetchLink>
                <PrefetchLink to="/services" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">{t('services:title')}</PrefetchLink>
                <PrefetchLink to="/blog" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">{t('blog:title')}</PrefetchLink>
                <PrefetchLink to="/night-sky" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">Night Sky</PrefetchLink>
                <PrefetchLink to="/mermaid-test" onClick={() => setMobileMenuOpen(false)} className="py-2 transition-colors hover:text-blue-600">Mermaid</PrefetchLink>
              </nav>
            )}
            <div className="flex items-center gap-2 py-3 border-t border-gray-200 dark:border-gray-800 mt-3">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
} 