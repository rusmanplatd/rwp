import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function useLanguage() {
  const { i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);

  // Set language and save to localStorage
  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
    localStorage.setItem('user-language', language);
    setCurrentLanguage(language);
  };

  // Initialize language from localStorage or browser settings
  useEffect(() => {
    const savedLanguage = localStorage.getItem('user-language');
    if (savedLanguage) {
      i18n.changeLanguage(savedLanguage);
      setCurrentLanguage(savedLanguage);
    } else {
      // If no saved language, detect from browser
      const browserLanguage = navigator.language.split('-')[0];
      const supportedLanguages = ['en', 'es'];
      
      if (supportedLanguages.includes(browserLanguage)) {
        i18n.changeLanguage(browserLanguage);
        setCurrentLanguage(browserLanguage);
      }
    }
  }, [i18n]);

  return { currentLanguage, changeLanguage };
} 