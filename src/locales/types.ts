import 'i18next';
import enTranslation from './en.json';

// Define the shape of our translation resources
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: typeof enTranslation;
    };
  }
}

// Export the translation type for use in other components
export type TranslationType = typeof enTranslation; 