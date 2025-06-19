import React from "react";
import Services from "../components/Services";
import { useTranslation } from "react-i18next";
import { SEO } from "../components/SEO";

export function ServicesPage() {
  const { t } = useTranslation();
  
  return (
    <>
      <SEO 
        title={t('services.pageTitle')}
        description={t('services.pageDescription', 'Explore the range of services I offer')}
        canonical="/services"
        keywords={['services', 'web development', 'consulting', 'design']}
      />
      <div className="container mx-auto py-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold mb-4 text-center">{t('services.pageTitle')}</h1>
          <p className="text-center mb-6 text-gray-600 dark:text-gray-300">
            {t('services.pageDescription')}
          </p>
        </div>
      </div>
      <Services />
    </>
  );
}

export default ServicesPage; 