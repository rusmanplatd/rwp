import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';

export function LanguageDemo() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>{t('home.greeting')}</CardTitle>
        <CardDescription>{t('home.title')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>{t('home.intro')}</p>
        <div className="flex flex-col gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
            {t('home.viewProjects')}
          </button>
          <button className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            {t('home.readBlog')}
          </button>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 pt-4 border-t">
          {t('footer.copyright', { year: currentYear })}
        </p>
      </CardContent>
    </Card>
  );
} 