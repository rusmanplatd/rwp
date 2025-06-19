import React from "react";
import Services from "../components/Services";
import { useTranslation } from "react-i18next";
import { SEO } from "../components/SEO";

export function ServicesPage() {
  const { t } = useTranslation(['services']);
  
  return (
    <>
      <SEO 
        title={t('pageTitle')}
        description={t('pageDescription', 'Explore the range of services I offer')}
        canonical="/services"
        keywords={['services', 'web development', 'consulting', 'design']}
      />
      <div className="container mx-auto py-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold mb-4 text-center">{t('pageTitle')}</h1>
          <p className="text-center mb-6 text-gray-600 dark:text-gray-300">
            {t('pageDescription')}
          </p>
        </div>
      </div>
      <Services />
    </>
  );
}

export default ServicesPage; 