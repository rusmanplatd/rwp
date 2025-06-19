# Internationalization (i18n) Structure

This directory contains all translation files for the application. The translations are organized by language and namespace to make them more maintainable.

## Directory Structure

```
locales/
├── en/                 # English translations
│   ├── blog.json       # Blog-related translations
│   ├── common.json     # Common UI elements and shared translations
│   ├── home.json       # Home page translations
│   ├── projects.json   # Project-related translations
│   ├── services.json   # Service-related translations
│   ├── skills.json     # Skills-related translations
│   └── ui.json         # UI component translations
├── id/                 # Indonesian translations (same structure as 'en')
│   ├── ...
├── index.ts            # Exports all translations
└── types.ts            # TypeScript types for translations
```

## Usage

### Loading Translations

Translations are loaded in `src/lib/i18n.ts` using the i18next library. The `index.ts` file in the locales directory exports all translations organized by language and namespace.

### Using Translations in Components

To use translations in a component, import the `useTranslation` hook from `react-i18next`:

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  // Load translations from specific namespaces
  const { t } = useTranslation(['common', 'home']);
  
  return (
    <div>
      <h1>{t('common:title')}</h1>
      <p>{t('home:intro')}</p>
    </div>
  );
}
```

### Namespaces

Translations are organized into the following namespaces:

- **common**: Shared translations used across multiple pages (buttons, navigation, etc.)
- **home**: Home page specific translations
- **blog**: Blog-related translations
- **projects**: Project-related translations
- **services**: Service-related translations
- **skills**: Skills-related translations
- **ui**: UI component translations

### Adding New Translations

1. Add the translation key and value to the appropriate namespace file
2. If adding a new namespace:
   - Create the JSON file in both language directories
   - Add the namespace to the resources in `src/lib/i18n.ts`
   - Update the types in `src/locales/types.ts`

### Dynamic Translation Keys

For dynamic translation keys (where the key is constructed at runtime), use the following pattern:

```tsx
// Suppress TypeScript errors with dynamic translation keys
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const tDynamic = t as any;

// Use the dynamic translation function
const translatedValue = tDynamic(`namespace:${dynamicKey}`);
```

## Fallback Behavior

If a translation is missing in the current language, the system will fall back to the default language (English). If the translation is still missing, it will display the key itself or a provided fallback value. 