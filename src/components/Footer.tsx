import React from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter, Youtube, Instagram, Send } from "lucide-react";
import { useTranslation } from "react-i18next";

// Social media links
export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  youtube: "https://youtube.com",
  instagram: "https://instagram.com",
  telegram: "https://t.me/username",
  email: "mailto:contact@example.com"
};

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-center text-gray-500 dark:text-gray-400 py-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-left">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              <span className="text-blue-600">Dev</span>Portfolio
            </h3>
            <p className="text-sm">
              {t('portfolio.buildingRobust')}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-blue-600 transition-colors">{t('common.home')}</Link></li>
              <li><Link to="/#about" className="hover:text-blue-600 transition-colors">{t('portfolio.aboutMe')}</Link></li>
              <li><Link to="/#projects" className="hover:text-blue-600 transition-colors">{t('projects.title')}</Link></li>
              <li><Link to="/blog" className="hover:text-blue-600 transition-colors">{t('blog.title')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('contact.title')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href={socialLinks.email} className="hover:text-blue-600 transition-colors">{t('contact.email')}</a></li>
              <li><a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">{t('contact.linkedin')}</a></li>
              <li><a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">{t('contact.telegram')}</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.follow')}</h3>
            <div className="flex gap-4">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
              </a>
              <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
              </a>
              <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
              </a>
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
              </a>
              <a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                <Send className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
          <p>{t('footer.copyright', { year: currentYear })}</p>
        </div>
      </div>
    </footer>
  );
} 