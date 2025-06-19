import React from "react";
import Portfolio from "../components/Portfolio";
import Services from "../components/Services";
import RecentPosts from "../components/blog/RecentPosts";
import { useTranslation } from "react-i18next";
import { SEO } from "../components/SEO";

export function HomePage() {
  const { t } = useTranslation();
  
  return (
    <>
      <SEO 
        title={t('home.title')}
        description={t('home.intro', 'Welcome to my portfolio website showcasing my projects and services')}
        canonical="/"
        keywords={['portfolio', 'services', 'projects', 'developer']}
      />
      <Portfolio />
      <Services />
      <RecentPosts />
    </>
  );
}

export default HomePage; 