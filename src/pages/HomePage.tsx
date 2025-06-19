import React from "react";
import Portfolio from "../components/Portfolio";
import Services from "../components/Services";
import RecentPosts from "../components/blog/RecentPosts";
import { useTranslation } from "react-i18next";

export function HomePage() {
  const { t } = useTranslation();
  
  return (
    <>
      <title>{t('home.pageTitle')}</title>
      <Portfolio />
      <Services />
      <RecentPosts />
    </>
  );
}

export default HomePage; 