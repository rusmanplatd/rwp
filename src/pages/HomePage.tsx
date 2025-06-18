import React from "react";
import Portfolio from "../components/Portfolio";
import Services from "../components/Services";
import RecentPosts from "../components/blog/RecentPosts";
import { LanguageDemo } from "../components/ui/LanguageDemo";
import { useTranslation } from "react-i18next";

export function HomePage() {
  const { t } = useTranslation();
  
  return (
    <>
      <div className="container mx-auto py-8">
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">{t('portfolio.languageDemo')}</h2>
          <p className="text-center mb-6 text-gray-600 dark:text-gray-300">
            {t('portfolio.languageDemoDesc')}
          </p>
          <LanguageDemo />
        </div>
      </div>
      <Portfolio />
      <Services />
      <RecentPosts />
    </>
  );
}

export default HomePage; 