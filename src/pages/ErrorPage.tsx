import React from "react";
import { useTranslation } from "react-i18next";
import { SEO } from "../components/SEO";
import { Button } from "../components/ui/button";

interface ErrorPageProps {
  error?: Error;
  resetErrorBoundary?: () => void;
}

export function ErrorPage({ error, resetErrorBoundary }: ErrorPageProps) {
  const { t } = useTranslation(['common']);
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <SEO 
        title={t('error')}
        description={t('errorDescription')}
        canonical="/error"
      />
      
      <h1 className="text-4xl font-bold mb-4">{t('error')}</h1>
      <p className="text-lg mb-8 max-w-md text-muted-foreground">
        {t('errorDescription')}
      </p>
      
      {error && (
        <div className="bg-muted p-4 rounded-md mb-6 max-w-md overflow-auto">
          <p className="text-sm font-mono">{error.message}</p>
        </div>
      )}
      
      <Button onClick={resetErrorBoundary || (() => window.location.reload())}>
        {t('refresh')}
      </Button>
    </div>
  );
}

export default ErrorPage; 