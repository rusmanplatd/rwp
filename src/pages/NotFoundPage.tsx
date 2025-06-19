import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { Button } from "../components/ui/button";

export function NotFoundPage() {
  const { t } = useTranslation(['common']);
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <SEO 
        title={t('notFound')}
        description={t('notFoundDescription')}
        canonical="/404"
      />
      
      <h1 className="text-4xl font-bold mb-4">{t('notFound')}</h1>
      <p className="text-lg mb-8 max-w-md text-muted-foreground">
        {t('notFoundDescription')}
      </p>
      
      <Button asChild>
        <Link to="/">{t('backToHome')}</Link>
      </Button>
    </div>
  );
}

export default NotFoundPage; 